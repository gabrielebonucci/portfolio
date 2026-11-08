import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { POST } from "@/app/api/demo/route"
import { MAX_REPLY_CHARS } from "@/lib/demo/limits"

const groqReply = (content: string, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status }))

function post(body: unknown, ip?: string) {
  return POST(
    new Request("http://localhost/api/demo", {
      method: "POST",
      headers: { "content-type": "application/json", ...(ip ? { "x-nf-client-connection-ip": ip } : {}) },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  )
}
const one = { messages: [{ role: "user", content: "Vorrei un tavolo" }] }

beforeEach(() => {
  process.env.GROQ_API_KEY = "test-key"
})
afterEach(() => {
  vi.unstubAllGlobals()
  delete process.env.GROQ_API_KEY
})

test("returns the reply and the booking card", async () => {
  vi.stubGlobal("fetch", groqReply("Ciao [[PRENOTAZIONE|Anna|2|sabato|20:30]]"))
  const res = await post(one)
  expect(res.status).toBe(200)
  expect(await res.json()).toEqual({ reply: "Ciao", booking: { nome: "Anna", persone: "2", giorno: "sabato", ora: "20:30" } })
})

test("trims a very long Groq reply so it fits the next request", async () => {
  vi.stubGlobal("fetch", groqReply("Menu. ".repeat(400)))
  const res = await post(one)
  const body = (await res.json()) as { reply: string }
  expect(body.reply.length).toBeLessThanOrEqual(MAX_REPLY_CHARS)
  const next = await post({ messages: [...one.messages, { role: "assistant", content: body.reply }, { role: "user", content: "ok" }] })
  expect(next.status).toBe(200)
})

test("refuses a 7th visitor message without calling Groq", async () => {
  const fetchSpy = groqReply("x")
  vi.stubGlobal("fetch", fetchSpy)
  const turns = Array.from({ length: 13 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "ciao" }))
  const res = await post({ messages: turns })
  expect(res.status).toBe(400)
  expect(await res.json()).toEqual({ error: "too-many" })
  expect(fetchSpy).not.toHaveBeenCalled()
})

test("refuses a body that is not JSON", async () => {
  vi.stubGlobal("fetch", groqReply("x"))
  const res = await post("{not json")
  expect(res.status).toBe(400)
  expect(await res.json()).toEqual({ error: "invalid" })
})

test("Groq quota over → exhausted", async () => {
  vi.stubGlobal("fetch", groqReply("", 429))
  const res = await post(one)
  expect(res.status).toBe(429)
  expect(await res.json()).toEqual({ exhausted: true })
})

test("Groq failure → exhausted", async () => {
  vi.stubGlobal("fetch", groqReply("", 500))
  const res = await post(one)
  expect(res.status).toBe(503)
  expect(await res.json()).toEqual({ exhausted: true })
})

test("no API key → exhausted without calling Groq", async () => {
  delete process.env.GROQ_API_KEY
  const fetchSpy = groqReply("x")
  vi.stubGlobal("fetch", fetchSpy)
  const res = await post(one)
  expect(res.status).toBe(503)
  expect(await res.json()).toEqual({ exhausted: true })
  expect(fetchSpy).not.toHaveBeenCalled()
})

test("the 21st request from one IP in an hour is refused", async () => {
  vi.stubGlobal("fetch", groqReply("Ok"))
  for (let i = 0; i < 20; i++) expect((await post(one, "1.2.3.4")).status).toBe(200)
  const res = await post(one, "1.2.3.4")
  expect(res.status).toBe(429)
  expect(await res.json()).toEqual({ exhausted: true })
  expect((await post(one, "5.6.7.8")).status).toBe(200)
})
