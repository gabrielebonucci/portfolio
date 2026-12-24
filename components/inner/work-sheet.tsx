import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Work } from "@/lib/works"
import { Screen, Tall } from "./work-media"
import { WholeWords } from "./words"
import { ZoomLink } from "./zoom-link"

// The first works fill the row, each with its own cut; from the fifth on they share it, smaller
const SHAPES = ["wide", "side", "back", "side"] as const

function More() {
  return (
    <>
      <span className="link">Come l&apos;ho fatto</span>
      <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-(--ease) group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.4} />
    </>
  )
}

function SmallSheet({ work }: { work: Work }) {
  return (
    <li className="lift md:max-lg:col-span-6 md:max-lg:last:col-span-12 lg:col-span-4">
      <ZoomLink slug={work.slug} className="pane glow relative group flex h-full flex-col overflow-clip [--r:clamp(1.5rem,2.4vw,2.2rem)]">
        <div className="flex grow flex-col p-7 lg:p-9">
          <h2 className="h-card"><WholeWords text={work.title} /></h2>
          <p className="mt-4 text-lg font-medium leading-snug">{work.line}</p>
          <span className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-lg font-semibold"><More /></span>
        </div>
        {/* One height for all: the picture slips under the edge of the sheet */}
        <div className="h-60 overflow-clip px-7 lg:h-56 lg:px-9 xl:h-72">
          {work.video || work.phone ? (
            <Tall work={work} className="mx-auto w-[min(72%,14rem)]" />
          ) : (
            work.image && (
              <Image
                data-shot src={work.image.src} alt={work.image.alt} width={work.image.width} height={work.image.height} sizes="(min-width: 1024px) 40vw, 92vw"
                className="h-[calc(100%+2rem)] w-full rounded-[1.2rem] object-cover shadow-[0_0_0_1px_rgb(255_255_255/.22)]"
              />
            )
          )}
        </div>
      </ZoomLink>
    </li>
  )
}

export function WorkSheet({ work, index }: { work: Work; index: number }) {
  if (index >= SHAPES.length || !work.image) return <SmallSheet work={work} />
  const shape = SHAPES[index]
  const wide = shape === "wide"
  return (
    <li className="lift md:col-span-12">
      <ZoomLink
        slug={work.slug}
        className={cn(
          "pane glow relative group flex h-full flex-col overflow-clip [--r:clamp(1.75rem,3vw,2.75rem)]",
          !wide && "lg:grid lg:min-h-[36rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]",
          shape === "back" && "lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]",
        )}
      >
        <div className={cn("flex flex-col p-7 sm:p-10 lg:p-12", wide && "lg:grid lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-x-12", shape === "back" && "lg:order-2")}>
          <h2 className={cn(wide ? "text-[clamp(2.5rem,7.2vw,6.8rem)]" : "text-[clamp(2.3rem,4.6vw,4.4rem)]", "font-extrabold leading-[0.95] tracking-[-0.05em]")}>
            <WholeWords text={work.title} />
          </h2>
          <div className={cn("flex flex-col", !wide && "grow")}>
            <p className="mt-5 max-w-md text-lg font-medium leading-snug sm:text-xl">{work.line}</p>
            <span className={cn("mt-7 inline-flex items-center gap-2 self-start text-lg font-semibold", !wide && "lg:mt-auto")}><More /></span>
          </div>
        </div>
        <Screen
          work={work}
          sizes={wide ? "(min-width: 1024px) 85vw, 92vw" : "(min-width: 1024px) 60vw, 92vw"}
          className={cn(
            wide && "mx-5 -mb-10 sm:mx-10 lg:mx-12 lg:-mb-24",
            shape === "side" && "-mr-10 ml-7 -mb-8 sm:ml-10 lg:-mb-16 lg:-mr-20 lg:ml-0 lg:mt-14",
            shape === "back" && "-mr-10 ml-7 -mb-8 sm:ml-10 lg:-mb-16 lg:-ml-10 lg:mr-0 lg:mt-14",
          )}
        />
      </ZoomLink>
    </li>
  )
}
