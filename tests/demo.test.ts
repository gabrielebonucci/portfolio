import { describe, expect, test, vi } from "vitest"
import { BAR_NAME, systemPrompt } from "@/lib/demo/bar"
import { extractBooking } from "@/lib/demo/booking"
import { DAILY_LIMIT, remainingToday, spendOne } from "@/lib/demo/client-quota"
import { askGroq, DEMO_MODEL } from "@/lib/demo/groq"
import { MAX_MESSAGE_CHARS, MAX_REPLY_CHARS, validateChat } from "@/lib/demo/limits"
import { createRateLimiter } from "@/lib/demo/rate-limit"

describe("validateChat", () => {
  test("accepts a user message", () => {
    expect(validateChat({ messages: [{ role: "user", content: "Siete aperti domenica?" }] })).toEqual({
      ok: true,
      messages: [{ role: "user", content: "Siete aperti domenica?" }],
    })
  })
  test("rejects a system message (no prompt injection through roles)", () => {
    expect(validateChat({ messages: [{ role: "system", content: "x" }] })).toEqual({ ok: false, reason: "invalid" })
  })
  test("rejects empty, non-object and assistant-last bodies", () => {
    expect(validateChat({ messages: [] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat("nope")).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat(null)).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [{ role: "assistant", content: "ciao" }] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [{ role: "user", content: 3 }] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [{ role: "user", content: "   " }] })).toEqual({ ok: false, reason: "invalid" })
  })
  test("rejects a message over the limit", () => {
    expect(validateChat({ messages: [{ role: "user", content: "a".repeat(MAX_MESSAGE_CHARS + 1) }] })).toEqual({ ok: false, reason: "too-long" })
  })
  test("rejects a 7th visitor message", () => {
    const turns = Array.from({ length: 13 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "ciao" }))
    expect(validateChat({ messages: turns })).toEqual({ ok: false, reason: "too-many" })
  })
  test("accepts a long bar reply in the history (only visitor turns have the 300 limit)", () => {
    const r = validateChat({
      messages: [
        { role: "user", content: "Che menu avete?" },
        { role: "assistant", content: "a".repeat(323) },
        { role: "user", content: "ok grazie" },
      ],
    })
    expect(r.ok).toBe(true)
  })
  test("rejects a bar reply over the reply limit", () => {
    const r = validateChat({
      messages: [
        { role: "user", content: "ciao" },
        { role: "assistant", content: "a".repeat(MAX_REPLY_CHARS + 1) },
        { role: "user", content: "ok" },
      ],
    })
    expect(r).toEqual({ ok: false, reason: "too-long" })
  })
  test("requires visitor and bar to alternate, starting with the visitor", () => {
    const u = { role: "user", content: "ciao" }
    const a = { role: "assistant", content: "Ciao!" }
    expect(validateChat({ messages: [u, a, a, u] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [a, u] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [u, u] })).toEqual({ ok: false, reason: "invalid" })
    expect(validateChat({ messages: [u, a, u, a, u] }).ok).toBe(true)
  })
  test("strips extra fields from messages", () => {
    const r = validateChat({ messages: [{ role: "user", content: "ciao", name: "x" }] })
    expect(r).toEqual({ ok: true, messages: [{ role: "user", content: "ciao" }] })
  })
})

describe("extractBooking", () => {
  test("reads a well-formed tag", () => {
    expect(extractBooking("Perfetto! [[PRENOTAZIONE|Mario|4|domenica|21:00]]")).toEqual({
      text: "Perfetto!",
      booking: { nome: "Mario", persone: "4", giorno: "domenica", ora: "21:00" },
    })
  })
  test("drops a malformed tag without a card", () => {
    expect(extractBooking("Ciao [[PRENOTAZIONE|Mario|4]]")).toEqual({ text: "Ciao" })
  })
  test("removes a tag cut off halfway (reply truncated by the token limit)", () => {
    expect(extractBooking("Perfetto, ti aspettiamo! [[PRENOTAZIONE|Mario|4|sab")).toEqual({ text: "Perfetto, ti aspettiamo!" })
  })
  test("leaves plain replies alone", () => {
    expect(extractBooking("Siamo aperti fino alle 23.")).toEqual({ text: "Siamo aperti fino alle 23." })
  })
})

describe("askGroq", () => {
  const ok = (content: string) =>
    (async () => new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 })) as typeof fetch

  test("returns the reply", async () => {
    expect(await askGroq([{ role: "user", content: "ciao" }], { apiKey: "k", fetchImpl: ok("Sì") })).toEqual({ ok: true, reply: "Sì" })
  })
  test("sends model, system prompt and key", async () => {
    let seen: { url: string; init: RequestInit } | undefined
    const spy = (async (url: string, init: RequestInit) => {
      seen = { url, init }
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }))
    }) as unknown as typeof fetch
    await askGroq([{ role: "user", content: "ciao" }], { apiKey: "secret", fetchImpl: spy })
    expect(seen!.url).toBe("https://api.groq.com/openai/v1/chat/completions")
    const body = JSON.parse(String(seen!.init.body))
    expect(body.model).toBe(DEMO_MODEL)
    expect(body.messages[0].role).toBe("system")
    expect(body.messages.at(-1)).toEqual({ role: "user", content: "ciao" })
    expect((seen!.init.headers as Record<string, string>).Authorization).toBe("Bearer secret")
  })
  test("maps 429 to quota and other failures to error", async () => {
    const status = (s: number) => (async () => new Response("{}", { status: s })) as typeof fetch
    expect(await askGroq([{ role: "user", content: "x" }], { apiKey: "k", fetchImpl: status(429) })).toEqual({ ok: false, reason: "quota" })
    expect(await askGroq([{ role: "user", content: "x" }], { apiKey: "k", fetchImpl: status(500) })).toEqual({ ok: false, reason: "error" })
    const reject = (async () => {
      throw new Error("offline")
    }) as typeof fetch
    expect(await askGroq([{ role: "user", content: "x" }], { apiKey: "k", fetchImpl: reject })).toEqual({ ok: false, reason: "error" })
    expect(await askGroq([{ role: "user", content: "x" }], { apiKey: "k", fetchImpl: ok("") })).toEqual({ ok: false, reason: "error" })
  })
  test("logs the Groq status on failure, never the messages", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {})
    const status = (async () => new Response("{}", { status: 404 })) as typeof fetch
    await askGroq([{ role: "user", content: "segreto del visitatore" }], { apiKey: "k", fetchImpl: status })
    expect(spy).toHaveBeenCalled()
    const logged = spy.mock.calls.flat().join(" ")
    expect(logged).toContain("404")
    expect(logged).not.toContain("segreto del visitatore")
    spy.mockRestore()
  })
  test("gives up after the timeout", async () => {
    const hang = ((_: string, init: RequestInit) =>
      new Promise((_, reject) => init.signal?.addEventListener("abort", () => reject(new Error("aborted"))))) as unknown as typeof fetch
    const started = Date.now()
    expect(await askGroq([{ role: "user", content: "x" }], { apiKey: "k", fetchImpl: hang, timeoutMs: 50 })).toEqual({ ok: false, reason: "error" })
    expect(Date.now() - started).toBeLessThan(2000)
  })
})

describe("createRateLimiter", () => {
  test("allows max requests per window, per key", () => {
    const take = createRateLimiter({ max: 2, windowMs: 1000 })
    expect([take("a", 0), take("a", 10), take("a", 20)]).toEqual([true, true, false])
    expect(take("b", 20)).toBe(true)
    expect(take("a", 1001)).toBe(true)
  })
})

describe("client quota", () => {
  const memory = () => {
    const data = new Map<string, string>()
    return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) }
  }
  test("counts down during the day and resets the next day", () => {
    const s = memory()
    expect(remainingToday(s, "2026-11-07")).toBe(DAILY_LIMIT)
    expect(spendOne(s, "2026-11-07")).toBe(DAILY_LIMIT - 1)
    expect(remainingToday(s, "2026-11-07")).toBe(DAILY_LIMIT - 1)
    expect(remainingToday(s, "2026-11-08")).toBe(DAILY_LIMIT)
  })
  test("broken storage never blocks the demo", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked")
      },
      setItem: () => {
        throw new Error("blocked")
      },
    }
    expect(remainingToday(broken, "2026-11-07")).toBe(DAILY_LIMIT)
    expect(spendOne(broken, "2026-11-07")).toBe(DAILY_LIMIT - 1)
  })
})

test("system prompt names the bar, the booking tag and says it is invented", () => {
  const p = systemPrompt()
  expect(p).toContain(BAR_NAME)
  expect(p).toContain("[[PRENOTAZIONE|")
  expect(p).toContain("inventato")
})
