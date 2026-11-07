// Abstract blue illustration standing in for a screenshot (agency works are told in words only).
// Deterministic: the same seed always draws the same picture.

function hash(seed: string): number {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return h >>> 0
}

function rng(seed: string) {
  let s = hash(seed) || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) / 4294967296
  }
}

export function AbstractArt({ seed, className }: { seed: string; className?: string }) {
  const r = rng(seed)
  const circles = Array.from({ length: 3 }, () => ({ cx: 20 + r() * 120, cy: 10 + r() * 80, rr: 12 + r() * 34 }))
  const bars = Array.from({ length: 4 }, (_, i) => ({ x: 14 + i * 36 + r() * 6, h: 18 + r() * 48 }))
  const lineY = 30 + r() * 40

  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="160" height="100" fill="var(--deep)" />
      {circles.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.rr} fill="var(--blue)" opacity={0.55 + i * 0.15} />
      ))}
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={100 - b.h} width="20" height={b.h} rx="3" fill="var(--blue)" />
      ))}
      <line x1="0" y1={lineY} x2="160" y2={lineY} stroke="var(--fg)" strokeWidth="0.6" />
    </svg>
  )
}
