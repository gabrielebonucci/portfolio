// Limits of the live demo and validation of what the browser sends.

export const MAX_USER_MESSAGES = 6
export const MAX_MESSAGE_CHARS = 300
// About what 400 completion tokens of Italian can hold; longer replies are clipped by the route
export const MAX_REPLY_CHARS = 1200

export type ChatMessage = { role: "user" | "assistant"; content: string }

export type ChatCheck =
  | { ok: true; messages: ChatMessage[] }
  | { ok: false; reason: "invalid" | "too-long" | "too-many" }

export function validateChat(body: unknown): ChatCheck {
  const raw = (body as { messages?: unknown } | null)?.messages
  if (!Array.isArray(raw) || raw.length === 0) return { ok: false, reason: "invalid" }

  const messages: ChatMessage[] = []
  for (const m of raw) {
    const { role, content } = (m ?? {}) as { role?: unknown; content?: unknown }
    // Only user and assistant turns: a "system" message from the browser would rewrite the rules
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim()) {
      return { ok: false, reason: "invalid" }
    }
    messages.push({ role, content })
  }
  // Visitor first, then bar and visitor in turn: the chat UI never sends anything else
  if (messages.some((m, i) => m.role !== (i % 2 === 0 ? "user" : "assistant"))) return { ok: false, reason: "invalid" }
  if (messages.at(-1)!.role !== "user") return { ok: false, reason: "invalid" }
  const tooLong = (m: ChatMessage) => m.content.length > (m.role === "user" ? MAX_MESSAGE_CHARS : MAX_REPLY_CHARS)
  if (messages.some(tooLong)) return { ok: false, reason: "too-long" }
  if (messages.filter((m) => m.role === "user").length > MAX_USER_MESSAGES) return { ok: false, reason: "too-many" }
  return { ok: true, messages }
}

// Cuts a reply at the last whole word, so the browser can send it back in the history
export function clipReply(text: string): string {
  if (text.length <= MAX_REPLY_CHARS) return text
  const cut = text.slice(0, MAX_REPLY_CHARS - 1)
  const space = cut.lastIndexOf(" ")
  return (space > 0 ? cut.slice(0, space) : cut).trimEnd() + "…"
}
