"use client"

import { useEffect, useRef } from "react"
import { FRAGMENT, VERTEX } from "./liquid-shader"

// One canvas behind the whole site. At the top of the home it also draws the title,
// so the tiles of the wall can carry the letters while they turn. The real <h1> stays in the page
// for search engines and screen readers: it only turns transparent once the canvas is running.
type Point = { x: number; y: number; r: number; vx: number; vy: number }

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

function run(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, program: WebGLProgram) {
  const root = document.documentElement
  const still = matchMedia("(prefers-reduced-motion: reduce)")
  gl.useProgram(program)
  gl.bindVertexArray(gl.createVertexArray())
  const u = (name: string) => gl.getUniformLocation(program, name)
  const loc = {
    res: u("uRes"), time: u("uTime"), scroll: u("uScroll"), points: u("uPoint"), cell: u("uCell"), wave: u("uWave"), end: u("uEnd"), text: u("uText"),
    hasText: u("uHasText"), reveal: u("uReveal"), dark: u("uDark"),
  }
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) gl.texParameteri(gl.TEXTURE_2D, k, v)

  let width = 0
  let height = 0
  let quality = 1
  let applied = 0
  let hasText = false
  let titleHeight = 1
  let titleEnd = 0
  let revealFrom = 0
  let dark = 0
  let waveFrom = -1e9
  const paper = document.createElement("canvas")
  const pen = paper.getContext("2d")!

  // Copies the title, line by line, exactly where the browser put it
  const drawTitle = () => {
    const lines = [...document.querySelectorAll<HTMLElement>("[data-glass-line]")]
    hasText = false
    if (!lines.length || !("letterSpacing" in pen)) {
      root.dataset.gl = "plain"
      return
    }
    const ratio = Math.min(devicePixelRatio || 1, 2)
    const title = lines[0].closest("h1")!
    const style = getComputedStyle(title)
    const top = scrollY
    titleEnd = (title.getBoundingClientRect().bottom + top) / height
    titleHeight = height
    paper.width = Math.round(width * ratio)
    paper.height = Math.round(titleHeight * ratio)
    pen.setTransform(ratio, 0, 0, ratio, 0, 0)
    pen.fillStyle = "#fff"
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    pen.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing
    pen.fontKerning = "normal"
    pen.textBaseline = "alphabetic"
    for (const line of lines) {
      const box = line.getBoundingClientRect()
      const m = pen.measureText(line.textContent ?? "")
      const free = box.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)
      pen.fillText(line.textContent ?? "", box.left, box.top + top + free / 2 + m.fontBoundingBoxAscent)
    }
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper)
    hasText = true
    root.dataset.gl = "on"
  }

  const resize = () => {
    width = innerWidth
    height = canvas.clientHeight || innerHeight
    applied = 0
    drawTitle()
  }

  const points: Point[] = [0, 1, 2].map(() => ({ x: 0.5, y: 0.5, r: 0, vx: 0, vy: 0 }))
  const pointer = { x: -1, y: -1, seen: 0, stay: 2200 }
  const data = new Float32Array(9)
  const move = (e: PointerEvent) => {
    // With a finger the tiles turn where you tap, then go back
    pointer.stay = e.pointerType === "touch" ? 700 : 2200
    pointer.x = e.clientX / height
    pointer.y = e.clientY / height
    pointer.seen = performance.now()
  }

  let frame = 0
  let last = performance.now()
  let slow = 0
  const start = last

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw)
    const dt = Math.min((now - last) / 1000, 0.05)
    const hero = hasText ? Math.max(0, 1 - scrollY / (height * 0.95)) : 0
    // Past the title only soft colour is left: half the resolution and half the frames are enough
    const turning = dark > 0 && dark < 1
    if (hero === 0 && !turning && now - last < 30) return
    const gap = now - last
    last = now
    if (hero > 0) {
      slow = gap > 26 ? slow + 1 : Math.max(0, slow - 0.5)
      if (slow > 24 && quality > 0.45) {
        quality -= 0.2
        slow = 0
      }
    }
    const ratio = hero > 0 || turning ? Math.min(devicePixelRatio || 1, 2) * quality : 0.4
    if (applied !== ratio) {
      applied = ratio
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const t = still.matches ? 8 : (now - start) / 1000
    const wide = width / height
    const phone = wide < 0.8
    const reveal = still.matches ? 1 : Math.min(1, Math.max(0, (now - revealFrom) / 1900))

    // The turned area follows the pointer, with two smaller ones trailing behind
    const active = pointer.x >= 0 && now - pointer.seen < pointer.stay
    points.forEach((d, i) => {
      const lead = i === 0 ? pointer : points[i - 1]
      if (d.r < 0.004) {
        d.x = lead.x
        d.y = lead.y
      }
      const stiff = i === 0 ? 90 : 42
      d.vx += ((lead.x - d.x) * stiff - d.vx * 13) * dt
      d.vy += ((lead.y - d.y) * stiff - d.vy * 13) * dt
      d.x += d.vx * dt
      d.y += d.vy * dt
      d.r += ((active && hero > 0.5 ? [0.2, 0.15, 0.1][i] * (phone ? 0.62 : 1) : 0) - d.r) * Math.min(1, dt * 6)
      data[i * 3] = d.x
      data[i * 3 + 1] = d.y
      data[i * 3 + 2] = d.r
    })
    // The wave: once after the entrance, then every nine seconds while the title is on screen
    if (hero > 0.85 && now - waveFrom > 9000) waveFrom = now
    const wave = still.matches ? 0 : Math.min(1, Math.max(0, (now - waveFrom) / 2300))

    // Over the title the scroll itself turns the wall; further down each section asks for its tone
    const asked = root.dataset.tone === "dark" ? 1 : 0
    if (hasText && scrollY < height) dark = Math.max(0, Math.min(1, (scrollY / height - 0.12) / 0.7))
    else dark += Math.sign(asked - dark) * Math.min(Math.abs(asked - dark), still.matches ? 1 : dt / 1.25)
    gl.uniform2f(loc.res, canvas.width, canvas.height)
    gl.uniform1f(loc.time, t)
    gl.uniform1f(loc.scroll, scrollY / height)
    gl.uniform3fv(loc.points, data)
    gl.uniform1f(loc.cell, phone ? 1 / 17 : 1 / 11)
    gl.uniform1f(loc.wave, wave)
    gl.uniform1f(loc.end, titleEnd)
    gl.uniform1f(loc.hasText, hasText ? 1 : 0)
    gl.uniform1f(loc.reveal, reveal)
    gl.uniform1f(loc.dark, dark)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (still.matches) cancelAnimationFrame(frame)
  }

  const redraw = () => still.matches && requestAnimationFrame(draw)
  const visible = () => {
    cancelAnimationFrame(frame)
    if (!document.hidden) {
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
  }

  // The home and the other pages share this canvas: when the title changes, copy it again
  let known: Element | null = null
  const watch = new MutationObserver(() => {
    const title = document.querySelector("h1 [data-glass-line]")
    if (title === known) return
    known = title
    revealFrom = performance.now()
    waveFrom = revealFrom - 5200
    resize()
  })

  document.fonts.ready.then(() => {
    known = document.querySelector("h1 [data-glass-line]")
    revealFrom = performance.now()
    waveFrom = revealFrom - 5200
    resize()
    visible()
    watch.observe(document.body, { childList: true, subtree: true })
  })
  addEventListener("resize", resize)
  addEventListener("scroll", redraw, { passive: true })
  addEventListener("pointermove", move, { passive: true })
  addEventListener("pointerdown", move, { passive: true })
  document.addEventListener("visibilitychange", visible)
  return () => {
    cancelAnimationFrame(frame)
    watch.disconnect()
    removeEventListener("resize", resize)
    removeEventListener("scroll", redraw)
    removeEventListener("pointermove", move)
    removeEventListener("pointerdown", move)
    document.removeEventListener("visibilitychange", visible)
  }
}

export function LiquidScene() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const root = document.documentElement
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" })
    if (!gl) {
      root.dataset.gl = "off"
      return
    }

    const program = gl.createProgram()!
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
    gl.linkProgram(program)

    // Asking for the result too early would freeze the page until the graphics card is done
    const parallel = gl.getExtension("KHR_parallel_shader_compile")
    let timer = 0
    let stop: (() => void) | undefined
    const wait = () => {
      if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        timer = window.setTimeout(wait, 30)
        return
      }
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) stop = run(canvas, gl, program)
      else {
        console.error(gl.getProgramInfoLog(program))
        root.dataset.gl = "off"
      }
    }
    wait()
    return () => {
      clearTimeout(timer)
      stop?.()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="liquid-scene" />
}
