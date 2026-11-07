// Limits of the live demo and validation of what the browser sends.

export const MAX_USER_MESSAGES = 6
export const MAX_MESSAGE_CHARS = 300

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
  if (messages.at(-1)!.role !== "user") return { ok: false, reason: "invalid" }
  if (messages.some((m) => m.content.length > MAX_MESSAGE_CHARS)) return { ok: false, reason: "too-long" }
  if (messages.filter((m) => m.role === "user").length > MAX_USER_MESSAGES) return { ok: false, reason: "too-many" }
  return { ok: true, messages }
}
