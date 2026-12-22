// Strip that scrolls the names of his own works. The second copy only closes the loop, so it is hidden from screen readers.
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span>{item}</span>
          <span aria-hidden="true" className="mx-6 font-normal sm:mx-8">
            ✦
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="marquee overflow-hidden border-y-2 border-fg py-4 text-2xl font-extrabold uppercase tracking-[-0.02em] sm:text-3xl">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  )
}
