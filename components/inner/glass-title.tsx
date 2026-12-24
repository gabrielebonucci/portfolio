// Title of an inner page. The canvas behind the site copies every line, so the tiles of the wall carry
// the letters while they turn: a line must therefore stay on one row. The words are real text in the HTML.
export function GlassTitle({ lines }: { lines: string[] }) {
  return (
    <h1 className="h-page" data-glass-title>
      {lines.map((line, i) => (
        <span key={line} className="block whitespace-nowrap">
          <span data-glass-line>{line}</span>
          {/* Keeps the words apart in the h1 that Google reads */}
          {i < lines.length - 1 && " "}
        </span>
      ))}
    </h1>
  )
}

// Long names go on two rows, broken before the last word
export function titleLines(title: string, max = 13): string[] {
  const cut = title.lastIndexOf(" ")
  return title.length <= max || cut < 0 ? [title] : [title.slice(0, cut), title.slice(cut + 1)]
}
