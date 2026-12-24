"use client"

import Link from "next/link"
import { GlassTitle } from "@/components/inner/glass-title"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="wrap flex min-h-svh flex-col justify-end pb-10 pt-36 sm:pb-14">
      <GlassTitle lines={["Qualcosa è", "andato storto."]} />
      <div className="enter mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-solid">Riprova</button>
        <Link href="/" className="btn lens [--r:99px]">Torna alla home</Link>
      </div>
    </main>
  )
}
