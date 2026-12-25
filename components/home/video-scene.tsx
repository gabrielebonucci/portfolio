"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

// "Video" in Bricolage Grotesque ExtraBold, as outlines: browsers stop enlarging real text at some size.
// Baseline at y 0. The stem of the "d" is the door.
const WORD = "M172 0L10 -495L142 -495L251 -101L262 -101L370 -495L501 -495L339 0ZM520 0L520 -396L641 -396L641 0ZM581 -451C558 -451 540 -456 528 -466C516 -476 510 -489 510 -507C510 -526 516 -541 528 -550C540 -560 558 -565 581 -565C604 -565 622 -560 634 -550C647 -541 653 -527 653 -508C653 -490 647 -476 634 -466C622 -456 604 -451 581 -451ZM842 10C809 10 780 2 755 -15C730 -31 711 -55 697 -87C683 -118 676 -155 676 -199C676 -239 682 -274 694 -305C706 -336 724 -360 748 -378C771 -396 801 -405 836 -405C861 -405 882 -400 899 -391C916 -382 931 -369 942 -351C954 -333 963 -310 970 -283L988 -283C985 -300 982 -316 979 -331C976 -346 973 -360 972 -374C970 -387 969 -398 969 -408L969 -540L1090 -540L1090 0L991 0L990 -117L973 -117C968 -87 959 -63 948 -44C936 -25 921 -11 903 -3C886 6 865 10 842 10ZM885 -87C901 -87 914 -90 924 -97C935 -104 944 -112 950 -123C957 -133 961 -145 964 -157C967 -169 969 -180 969 -190L969 -206C969 -216 968 -225 965 -235C963 -244 959 -253 954 -262C950 -271 944 -279 937 -286C930 -293 922 -299 912 -303C903 -307 893 -309 882 -309C866 -309 851 -304 840 -295C828 -286 819 -274 813 -257C806 -241 803 -221 803 -199C803 -176 807 -157 813 -140C820 -123 829 -110 842 -101C854 -92 869 -87 885 -87ZM1334 10C1301 10 1272 6 1246 -3C1220 -11 1197 -24 1179 -41C1161 -58 1147 -79 1138 -104C1128 -129 1123 -158 1123 -190C1123 -222 1128 -251 1137 -277C1146 -304 1160 -327 1177 -346C1194 -365 1215 -380 1241 -390C1266 -401 1294 -406 1326 -406C1358 -406 1386 -401 1410 -391C1434 -381 1454 -365 1470 -345C1486 -325 1497 -301 1505 -272C1512 -244 1515 -211 1512 -174L1203 -172L1203 -235L1443 -237L1401 -208C1404 -233 1403 -253 1396 -269C1390 -284 1380 -296 1368 -303C1355 -310 1342 -314 1327 -314C1310 -314 1294 -309 1281 -300C1268 -290 1258 -277 1250 -259C1243 -241 1239 -219 1239 -193C1239 -152 1248 -122 1265 -103C1283 -85 1306 -76 1333 -76C1347 -76 1358 -78 1367 -81C1376 -85 1383 -90 1389 -96C1395 -101 1399 -108 1403 -115C1406 -122 1408 -128 1410 -135L1515 -112C1511 -94 1505 -77 1496 -62C1487 -47 1476 -34 1461 -23C1446 -12 1429 -4 1408 2C1387 8 1362 10 1334 10ZM1735 10C1695 10 1660 3 1629 -13C1598 -28 1574 -51 1557 -82C1539 -113 1530 -152 1530 -199C1530 -245 1539 -284 1557 -314C1574 -345 1598 -368 1629 -383C1660 -399 1696 -406 1736 -406C1776 -406 1811 -398 1842 -383C1873 -367 1897 -344 1915 -314C1932 -283 1941 -244 1941 -198C1941 -150 1932 -111 1914 -80C1896 -49 1871 -26 1840 -12C1809 3 1774 10 1735 10ZM1739 -77C1757 -77 1772 -81 1784 -90C1796 -98 1805 -110 1811 -127C1817 -144 1820 -165 1820 -190C1820 -217 1816 -239 1810 -257C1803 -276 1794 -290 1781 -299C1768 -309 1752 -314 1732 -314C1715 -314 1700 -310 1688 -302C1676 -293 1667 -281 1661 -264C1655 -247 1652 -226 1652 -200C1652 -159 1659 -128 1675 -108C1690 -87 1711 -77 1739 -77Z"
const WIDTH = 1941
const DOOR = { x: 1041, y: -300, width: 97, height: 540 }
const clamp = (v: number) => Math.min(1, Math.max(0, v))

// The word "Video" is a window on a very fast montage; while you scroll, you go in through the "d" until it fills the screen.
// Only half-second pieces, no titles and no endings: the full videos come out on Gabriele's Instagram.
export function VideoScene() {
  const ref = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const root = ref.current!
    const one = <T extends Element>(name: string) => root.querySelector<T>(`[data-p="${name}"]`)!
    const stage = one<HTMLElement>("stage"), film = one<HTMLElement>("film"), word = one<SVGPathElement>("word"), tint = one<HTMLElement>("tint"), before = one<HTMLElement>("before"), after = one<HTMLElement>("after")
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (still) setPaused(true)
    let frame = 0
    let door = { x: 0, y: 0 }
    let most = 1
    let size = 1

    const paint = () => {
      frame = 0
      const box = root.getBoundingClientRect()
      const p = still ? 0 : clamp(-box.top / (box.height - innerHeight))
      const t = clamp((p - 0.12) / 0.5)
      const inside = t >= 1
      // The same factor at every step, so the speed looks constant
      const k = most ** (t * t * (3 - 2 * t))
      const w = stage.clientWidth, h = stage.clientHeight
      // The door slides to the middle of the screen while it grows
      const go = 1 - 1 / k
      const x = door.x + (w / 2 - door.x) * go, y = door.y + (h / 2 - door.y) * go
      word.setAttribute("transform", `translate(${x} ${y}) scale(${k * size}) translate(${-DOOR.x} ${-DOOR.y})`)
      film.style.clipPath = inside ? "none" : "url(#parola-video)"
      tint.style.opacity = String(0.5 * (1 - t))
      const out = still ? 1 : 1 - clamp((p - 0.1) / 0.12)
      before.style.opacity = String(out)
      before.style.visibility = out ? "visible" : "hidden"
      const entered = clamp((p - 0.6) / 0.12)
      after.style.opacity = String(entered)
      after.style.visibility = entered ? "visible" : "hidden"
      after.style.transform = `translateY(${(1 - entered) * 40}px)`
    }
    const wake = () => {
      frame ||= requestAnimationFrame(paint)
    }
    const lay = () => {
      const w = stage.clientWidth, h = stage.clientHeight
      const wide = w >= 1024
      const edge = parseFloat(getComputedStyle(before).paddingLeft)
      size = Math.min((w - edge * 2) / WIDTH, (h * 0.62) / 750)
      const base = h * (wide ? 0.62 : 0.5)
      door = { x: edge + DOOR.x * size, y: base + DOOR.y * size }
      most = Math.max(w / (DOOR.width * size), h / (DOOR.height * 0.85 * size)) * 1.04
      before.style.top = `${base + size * 90 + 14}px`
      paint()
    }
    lay()
    const eye = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "20% 0px" })
    eye.observe(root)
    addEventListener("scroll", wake, { passive: true })
    addEventListener("resize", lay)
    return () => {
      cancelAnimationFrame(frame)
      eye.disconnect()
      removeEventListener("scroll", wake)
      removeEventListener("resize", lay)
    }
  }, [])

  useEffect(() => {
    const film = ref.current!.querySelector("video")!
    if (near && !paused) film.play().catch(() => setPaused(true))
    else film.pause()
  }, [near, paused])

  return (
    <section ref={ref} aria-labelledby="video" className="relative mt-24 h-[340svh] motion-reduce:h-svh sm:mt-32" data-dark>
      <div data-p="stage" className="sticky top-0 h-svh overflow-clip">
        <h2 id="video" className="sr-only">Video</h2>
        <svg aria-hidden="true" className="absolute size-0">
          <clipPath id="parola-video" clipPathUnits="userSpaceOnUse">
            <path data-p="word" d={WORD} />
          </clipPath>
        </svg>
        <div data-p="film" aria-hidden="true" className="absolute inset-0" style={{ clipPath: "url(#parola-video)" }}>
          <video src="/video/pezzi.mp4" poster="/video/pezzi.webp" width={1728} height={1024} muted loop playsInline preload="none" className="size-full object-cover" />
          {/* Lifts the dark pieces, so the word can always be read */}
          <div data-p="tint" className="absolute inset-0 bg-[#5a68ff] opacity-50 mix-blend-screen" />
        </div>
        <div data-p="before" className="wrap absolute inset-x-0">
          <p className="max-w-xl text-xl font-medium leading-snug sm:text-2xl">
            Verticali, per i social. Riprese vere, scritte che si muovono e tagli veloci.
          </p>
        </div>
        <div data-p="after" className="wrap invisible absolute inset-x-0 bottom-0 bg-gradient-to-t from-night to-transparent pb-10 pt-40 opacity-0 sm:pb-14">
          <p className="h-section max-w-4xl">Troppo veloce? È fatto apposta.</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-xl text-lg font-medium leading-snug sm:text-xl">
              Sono pezzetti dei video che ho fatto per me. Quelli interi escono su Instagram, il prossimo può essere il tuo.
            </p>
            <div className="flex gap-3">
              <Link href="/lavori/motion-design" className="btn btn-solid">Come li faccio</Link>
              <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Fai partire il video" : "Ferma il video"} className="btn lens aspect-square !px-0 [--r:99px]">
                {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
