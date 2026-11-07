// Per-browser daily cap on demo messages, kept in localStorage.
// If storage is blocked the demo still works: the server limits are the real guard.

export const DAILY_LIMIT = 12
const KEY = "demo-quota"

function used(storage: Pick<Storage, "getItem">, today: string): number {
  try {
    const saved = JSON.parse(storage.getItem(KEY) ?? "null") as { day?: string; used?: number } | null
    return saved?.day === today && typeof saved.used === "number" ? saved.used : 0
  } catch {
    return 0
  }
}

export function remainingToday(storage: Pick<Storage, "getItem">, today: string): number {
  return Math.max(0, DAILY_LIMIT - used(storage, today))
}

export function spendOne(storage: Pick<Storage, "getItem" | "setItem">, today: string): number {
  const next = used(storage, today) + 1
  try {
    storage.setItem(KEY, JSON.stringify({ day: today, used: next }))
  } catch {
    // Storage blocked: nothing to remember
  }
  return Math.max(0, DAILY_LIMIT - next)
}
