// In-memory sliding window per key (IP). Best effort: each server instance keeps its own count.

export function createRateLimiter(opts: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>()
  return function take(key: string, now: number = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < opts.windowMs)
    if (recent.length >= opts.max) {
      hits.set(key, recent)
      return false
    }
    recent.push(now)
    hits.set(key, recent)
    return true
  }
}
