"use client"

import dynamic from "next/dynamic"
import { useLive } from "./use-live"

const CubeFloor = dynamic(() => import("./cube-floor").then((m) => m.CubeFloor), { ssr: false })

// The floor stays still behind the works while the sheets slide over it
export function Cubes() {
  const [ref, live] = useLive<HTMLDivElement>()
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="sticky top-0 h-svh overflow-clip [mask-image:linear-gradient(transparent,#000_22%,#000_78%,transparent)]">
        {live && <CubeFloor />}
      </div>
    </div>
  )
}
