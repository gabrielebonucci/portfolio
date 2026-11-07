// The model ends a confirmed booking with [[PRENOTAZIONE|nome|persone|giorno|ora]].
// The tag becomes a card ("what the owner would receive"); nothing is saved.

export interface Booking {
  nome: string
  persone: string
  giorno: string
  ora: string
}

const TAG = /\[\[PRENOTAZIONE\|([^\]]*)\]\]/

export function extractBooking(reply: string): { text: string; booking?: Booking } {
  const match = reply.match(TAG)
  if (!match) return { text: reply.trim() }
  const text = reply.replace(TAG, "").trim()
  const parts = match[1].split("|").map((p) => p.trim())
  if (parts.length !== 4 || parts.some((p) => !p)) return { text }
  const [nome, persone, giorno, ora] = parts
  return { text, booking: { nome, persone, giorno, ora } }
}
