// Title whose lines rise once from behind a mask, 100 ms apart. The words are real text in the HTML.
export function KineticTitle({
  lines,
  as: Tag = "h1",
  className,
}: {
  lines: string[]
  as?: "h1" | "h2"
  className?: string
}) {
  return (
    // Plain join, not cn(): tailwind-merge drops leading-* when a text-[size] class follows
    <Tag className={`${className ?? ""} font-extrabold leading-[0.86] tracking-[-0.045em]`}>
      {lines.map((line, i) => (
        <span key={line} className="kinetic-line">
          <span style={{ animationDelay: `${i * 100}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
