import Link from "next/link"
import { GlassTitle } from "@/components/inner/glass-title"

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col justify-end pb-10 pt-36 sm:pb-14">
      <GlassTitle lines={["Questa pagina", "non esiste."]} />
      <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
        <p className="enter max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">
          O l&apos;ho spostata io, o c&apos;è una lettera di troppo nell&apos;indirizzo.
        </p>
        <div className="enter flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">Torna alla home</Link>
          <Link href="/lavori" className="btn lens [--r:99px]">Guarda i lavori</Link>
        </div>
      </div>
    </main>
  )
}
