"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowUp } from "lucide-react"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { BAR_NAME, GREETING, SUGGESTIONS } from "@/lib/demo/bar"
import type { Booking } from "@/lib/demo/booking"
import { remainingToday, spendOne } from "@/lib/demo/client-quota"
import { MAX_MESSAGE_CHARS, MAX_USER_MESSAGES, type ChatMessage } from "@/lib/demo/limits"

type Line = ChatMessage & { booking?: Booking }
type Status = "ready" | "sending" | "exhausted" | "finished"

const WA_TEXT = "Ciao Gabriele, ho provato la demo del Bar Gelsomino. Ne parliamo?"

// Local date, so the daily quota resets at midnight in Italy and not in UTC
const today = () => new Date().toLocaleDateString("sv")

function safeStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

// The live chat inside the phone. The greeting is server-rendered, so it shows before JavaScript loads.
export function DemoChat() {
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState("")
  const [status, setStatus] = useState<Status>("ready")
  const [notice, setNotice] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const userCount = lines.filter((l) => l.role === "user").length

  useEffect(() => {
    const storage = safeStorage()
    if (storage && remainingToday(storage, today()) === 0) setStatus("exhausted")
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [lines, status])

  async function send(text: string) {
    const content = text.trim()
    if (!content || status !== "ready") return
    if (content.length > MAX_MESSAGE_CHARS) {
      setNotice(`Messaggio troppo lungo: massimo ${MAX_MESSAGE_CHARS} caratteri.`)
      return
    }
    const history: Line[] = [...lines, { role: "user", content }]
    setLines(history)
    setInput("")
    setNotice(null)
    setStatus("sending")
    const storage = safeStorage()
    const left = storage ? spendOne(storage, today()) : 1

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        // The server gives up on Groq after 10 s; this covers a stalled network or function
        signal: AbortSignal.timeout(15_000),
      })
      const data = (await res.json().catch(() => ({}))) as {
        reply?: string
        booking?: Booking
        error?: string
        exhausted?: boolean
      }
      if (res.ok && data.reply) {
        setLines([...history, { role: "assistant", content: data.reply, booking: data.booking }])
        const sent = history.filter((l) => l.role === "user").length
        setStatus(sent >= MAX_USER_MESSAGES ? "finished" : left === 0 ? "exhausted" : "ready")
      } else if (data.error === "too-long") {
        setLines(lines)
        setInput(content)
        setNotice(`Messaggio troppo lungo: massimo ${MAX_MESSAGE_CHARS} caratteri.`)
        setStatus("ready")
      } else if (data.error === "too-many") {
        setStatus("finished")
      } else {
        setStatus("exhausted")
      }
    } catch {
      setStatus("exhausted")
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    void send(input)
  }

  const closed = status === "exhausted" || status === "finished"

  return (
    <div className="flex h-full flex-col text-[14px] leading-snug text-fg">
      <div className="border-b border-fg-soft/30 px-4 pb-3 pt-4">
        <p className="text-[15px] font-bold">{BAR_NAME}</p>
        <p className="mono mt-0.5 text-[10px] text-fg-soft">Assistente AI · dal vivo</p>
      </div>

      <div ref={listRef} aria-live="polite" className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
        <p className="max-w-[86%] rounded-2xl bg-blue px-3 py-2">{GREETING}</p>
        {lines.map((line, i) =>
          line.role === "user" ? (
            <p key={i} className="ml-auto max-w-[86%] rounded-2xl bg-fg px-3 py-2 text-deep">
              {line.content}
            </p>
          ) : (
            <div key={i} className="max-w-[86%] space-y-2">
              <p className="rounded-2xl bg-blue px-3 py-2">{line.content}</p>
              {line.booking && <BookingCard booking={line.booking} />}
            </div>
          ),
        )}
        {status === "sending" && (
          <p className="flex w-fit gap-1 rounded-2xl bg-blue px-3 py-3" aria-label="Sta scrivendo">
            {[0, 1, 2].map((d) => (
              <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-fg" style={{ animationDelay: `${d * 0.2}s` }} />
            ))}
          </p>
        )}
        {closed && (
          <div className="space-y-3 rounded-2xl border border-fg p-3">
            <p className="font-semibold">
              {status === "exhausted"
                ? "Demo esaurita per oggi: scrivimi su WhatsApp"
                : "Demo finita: per il resto scrivimi su WhatsApp"}
            </p>
            <WhatsAppButton text={WA_TEXT} className="w-full px-4 py-2.5 text-sm" />
          </div>
        )}
      </div>

      {!closed && (
        <div className="px-3 pb-3">
          {userCount === 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  disabled={status !== "ready"}
                  className="min-h-9 rounded-full border border-fg-soft px-3 py-1.5 text-left text-[12.5px]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {notice && <p className="mb-2 text-[12.5px] text-fg-soft">{notice}</p>}
          <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-full bg-blue py-1 pl-4 pr-1">
            <label htmlFor="demo-input" className="sr-only">
              Scrivi un messaggio al {BAR_NAME}
            </label>
            <input
              id="demo-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_MESSAGE_CHARS}
              placeholder="Scrivi tu un messaggio…"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-2 text-base text-fg placeholder:text-fg-soft focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Invia"
              disabled={status !== "ready" || !input.trim()}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fg text-blue disabled:cursor-not-allowed"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

function BookingCard({ booking }: { booking: Booking }) {
  const rows: [string, string][] = [
    ["Nome", booking.nome],
    ["Persone", booking.persone],
    ["Giorno", booking.giorno],
    ["Ora", booking.ora],
  ]
  return (
    <div className="rounded-2xl border border-fg p-3">
      <p className="mono text-[10px]">Ecco cosa arriverebbe al titolare</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-fg-soft">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[12px] text-fg-soft">Prenotazione simulata: non viene salvata.</p>
    </div>
  )
}
