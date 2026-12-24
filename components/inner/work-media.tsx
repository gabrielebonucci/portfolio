import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Work } from "@/lib/works"
import { LoopVideo } from "./loop-video"
import motion from "./motion.module.css"

const shadow = "shadow-[0_50px_100px_-30px_rgb(2_3_30/.95),0_0_0_1px_rgb(255_255_255/.22)]"

// Screenshot in a thick frame of glass, with the phone in front when there is one
export function Screen({ work, sizes, priority, className }: { work: Work; sizes: string; priority?: boolean; className?: string }) {
  const { image, phone } = work
  if (!image) return null
  return (
    <div className={cn(motion.stage, className)}>
      <div data-shot className={cn(motion.stand, "relative")}>
        <div className="pane p-[clamp(.4rem,.9vw,.85rem)] [--r:clamp(1.1rem,2.2vw,2rem)]">
          <Image
            src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority}
            className="w-full rounded-[clamp(.75rem,1.5vw,1.3rem)]"
          />
        </div>
        {phone && (
          <Image
            src={phone.src} alt="" width={phone.width} height={phone.height} sizes="25vw"
            className={cn("absolute -bottom-[9%] right-[4%] w-[23%] rounded-[clamp(.9rem,2vw,2.2rem)] border-[clamp(3px,.5vw,7px)] border-night", shadow)}
          />
        )}
      </div>
    </div>
  )
}

// The opening picture of a work: the camera goes into the screenshot until it fills the window.
// On narrow screens, or without scroll timelines, it is the framed screenshot.
export function Dive({ work }: { work: Work }) {
  const { image } = work
  if (!image) return null
  return (
    <div className={motion.dive}>
      <div className={motion["dive-stage"]}>
        <div data-shot className={motion["dive-shot"]}>
          <Image
            src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="100vw" priority
            className={cn("w-full rounded-[clamp(.9rem,1.8vw,1.75rem)]", shadow)}
          />
        </div>
      </div>
    </div>
  )
}

// Tall picture: the video, or the phone
export function Tall({ work, className }: { work: Work; className?: string }) {
  const { phone, video } = work
  const look = cn("h-auto w-full rounded-[clamp(1.4rem,2.4vw,2.2rem)] border-[clamp(4px,.5vw,7px)] border-night", shadow)
  return (
    <div className={cn(motion.stage, className)}>
      <div data-shot className={motion.turn}>
        {video ? (
          <LoopVideo video={video} className={look} />
        ) : (
          phone && <Image src={phone.src} alt={work.image?.alt ?? ""} width={phone.width} height={phone.height} sizes="(min-width: 1024px) 26vw, 60vw" className={look} />
        )}
      </div>
    </div>
  )
}
