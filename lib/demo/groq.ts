// Groq's OpenAI-compatible chat API, free plan. Called only from the server.
import { systemPrompt } from "./bar"
import type { ChatMessage } from "./limits"

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
export const DEMO_MODEL = "openai/gpt-oss-20b"

export type GroqResult = { ok: true; reply: string } | { ok: false; reason: "quota" | "error" }

export async function askGroq(
  messages: ChatMessage[],
  opts: { apiKey: string; fetchImpl?: typeof fetch; timeoutMs?: number },
): Promise<GroqResult> {
  const doFetch = opts.fetchImpl ?? fetch
  try {
    const res = await doFetch(GROQ_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${opts.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: DEMO_MODEL,
        messages: [{ role: "system", content: systemPrompt() }, ...messages],
        max_completion_tokens: 400,
        temperature: 0.4,
        reasoning_effort: "low",
      }),
      // A visitor never waits forever: after the timeout the chat shows the WhatsApp fallback
      signal: AbortSignal.timeout(opts.timeoutMs ?? 10_000),
    })
    if (!res.ok) {
      // Status and Groq's error code only: the body could quote the visitor's messages
      const err = ((await res.json().catch(() => null)) as { error?: { code?: string; type?: string } } | null)?.error
      console.error("[demo] Groq HTTP", res.status, err?.code ?? err?.type ?? "")
      return { ok: false, reason: res.status === 429 ? "quota" : "error" }
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] }
    const reply = data.choices?.[0]?.message?.content?.trim()
    if (!reply) console.error("[demo] Groq returned an empty reply")
    return reply ? { ok: true, reply } : { ok: false, reason: "error" }
  } catch (e) {
    console.error("[demo] Groq request failed:", e instanceof Error ? e.name : "unknown")
    return { ok: false, reason: "error" }
  }
}
