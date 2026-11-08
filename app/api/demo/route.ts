// Live demo of the WhatsApp assistant (invented bar). Runs as a server function on Vercel,
// so the Groq key never reaches the browser. Message contents are never logged.
import { extractBooking } from "@/lib/demo/booking"
import { askGroq } from "@/lib/demo/groq"
import { clipReply, validateChat } from "@/lib/demo/limits"
import { createRateLimiter } from "@/lib/demo/rate-limit"

export const dynamic = "force-dynamic"
// Room for the 10 s Groq timeout, so the function answers with the fallback instead of being cut
export const maxDuration = 20

// Best effort per function instance; the hard cost cap is the Groq free plan with no billing
const takeRequest = createRateLimiter({ max: 20, windowMs: 60 * 60 * 1000 })

function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "anon"
  )
}

export async function POST(req: Request): Promise<Response> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 })
  }

  const chat = validateChat(body)
  if (!chat.ok) return Response.json({ error: chat.reason }, { status: 400 })

  if (!takeRequest(clientIp(req))) return Response.json({ exhausted: true }, { status: 429 })

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return Response.json({ exhausted: true }, { status: 503 })

  const result = await askGroq(chat.messages, { apiKey })
  if (!result.ok) return Response.json({ exhausted: true }, { status: result.reason === "quota" ? 429 : 503 })

  const { text, booking } = extractBooking(result.reply)
  const reply = clipReply(text)
  return Response.json(booking ? { reply, booking } : { reply })
}
