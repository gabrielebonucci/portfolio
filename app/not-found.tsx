import Link from "next/link"
import { WhatsAppButton } from "@/components/site/whatsapp-button"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 sm:px-8">
      <p className="mono">Errore 404</p>
      <h1 className="mt-4 text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
        Questa pagina non esiste.
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full border-2 border-fg px-6 py-3 font-semibold"
        >
          Torna alla home
        </Link>
        <WhatsAppButton />
      </div>
    </main>
  )
}
