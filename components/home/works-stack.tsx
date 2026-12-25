import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Cubes } from "@/components/effects/cubes"
import { works, type Work } from "@/lib/works"

function Shot({ work }: { work: Work }) {
  const { image, phone, video } = work
  return (
    <div className="sheet-shot absolute inset-0 grid place-items-center">
      {video ? (
        <video
          className="max-h-[88%] w-auto max-w-[86%] rounded-[1.6rem] shadow-[0_50px_100px_-30px_rgb(2_3_30/.95),0_0_0_1px_rgb(255_255_255/.25)]"
          src={video.src} poster={video.poster} width={video.width} height={video.height} autoPlay muted loop playsInline aria-label={video.alt}
        />
      ) : (
        image && (
          <div className="relative w-[92%] lg:w-[104%] lg:translate-x-[8%]">
            <Image
              src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 60vw, 92vw"
              className="w-full rounded-[clamp(.7rem,1.4vw,1.3rem)] shadow-[0_50px_100px_-30px_rgb(2_3_30/.95),0_0_0_1px_rgb(255_255_255/.22)]"
            />
            {phone && (
              <Image
                src={phone.src} alt="" width={phone.width} height={phone.height} sizes="20vw"
                className="absolute -bottom-[16%] -left-[5%] w-[24%] rounded-[clamp(.9rem,1.9vw,1.9rem)] border-[clamp(3px,.45vw,6px)] border-[#0a0d3d] shadow-[0_40px_70px_-20px_rgb(2_3_30/.95),0_0_0_1px_rgb(255_255_255/.4)]"
              />
            )}
          </div>
        )
      )}
    </div>
  )
}

// Big sheets of glass that pile up while scrolling: only the strongest works
export function WorksStack() {
  const own = works.filter((w) => w.onHome)
  return (
    <section aria-labelledby="lavori" className="wrap relative isolate pb-28 pt-28 sm:pb-40 sm:pt-40" data-dark>
      <Cubes />
      <h2 id="lavori" className="h-section lines max-w-5xl">
        <span><span>Le cose che</span></span>
        <span><span>ho costruito.</span></span>
      </h2>
      <ol className="stack mt-14 space-y-8 sm:mt-20">
        {own.map((w, i) => (
          <li key={w.slug} style={{ "--n": i } as React.CSSProperties}>
            <Link href={`/lavori/${w.slug}`} className="sheet pane group relative grid overflow-clip [--r:clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
              <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                <p className="font-semibold text-fg-soft">{w.tag}</p>
                <h3 className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">{w.title}</h3>
                <p className="mt-5 max-w-md text-lg font-medium leading-snug sm:text-xl">{w.line}</p>
                <span className="mt-8 inline-flex items-center gap-2 self-start text-lg font-semibold lg:mt-auto">
                  <span className="link">Come l&apos;ho fatto</span>
                  <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-(--ease) group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.4} />
                </span>
              </div>
              <div className="relative min-h-[62vw] sm:min-h-[52vw] lg:min-h-0">
                <Shot work={w} />
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <Link href="/lavori" className="btn lens mt-12 [--r:99px]">Tutti i lavori</Link>
    </section>
  )
}
