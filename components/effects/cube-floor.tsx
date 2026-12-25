"use client"

import { useEffect, useRef } from "react"

// A floor of cubes seen from a corner. The ones under the pointer rise and light up; with no pointer around, a slow hill wanders by.
// Every cube is three flat faces built in the vertex shader. They are drawn from the back to the front, so no depth buffer is needed.
const SIDE = 0.8660254 // cos 30°
const PEAK = 1.5 // tallest cube, in cube sides
const REACH = 2.9 // radius of the hill, in cubes

const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 cube; // column, row, height
uniform vec2 uSize; // canvas, in CSS pixels
uniform float uEdge;
out vec2 vAt;
out float vLift;
flat out int vFace;
const vec2 A=vec2(${SIDE},.5),B=vec2(-${SIDE},.5);
const vec2 Q[6]=vec2[6](vec2(0,0),vec2(1,0),vec2(1,1),vec2(0,0),vec2(1,1),vec2(0,1));
const float DEEP=${(PEAK + 0.6).toFixed(2)};
void main(){
  vec2 q=Q[gl_VertexID%6];
  vFace=gl_VertexID/6;
  vec2 p=vFace==0?q.x*A+q.y*B:vFace==1?B+q.x*A+vec2(0,q.y*DEEP):A+q.x*B+vec2(0,q.y*DEEP);
  vAt=vFace==0?q:vec2(q.x,q.y*DEEP);
  vLift=cube.z;
  p=(p+cube.x*A+cube.y*B-vec2(0,cube.z))*uEdge+vec2(uSize.x*.5,0);
  gl_Position=vec4(p/uSize*vec2(2,-2)+vec2(-1,1),0,1);
}`

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vAt;
in float vLift;
flat in int vFace;
out vec4 color;
const vec3 TOP=vec3(.051,.071,.384),LIT=vec3(.300,.360,.900),LEFT=vec3(.184,.235,1.),GLOW=vec3(.667,.714,1.),RIGHT=vec3(.024,.031,.161);
void main(){
  float heat=smoothstep(.02,${PEAK.toFixed(2)},vLift);
  vec2 px=fwidth(vAt);
  if(vFace==0){
    vec2 d=min(vAt,1.-vAt)/px;
    float line=1.-smoothstep(.4,1.7,min(d.x,d.y));
    vec3 c=mix(TOP,LIT,heat*(.75+.25*(vAt.x+vAt.y)*.5));
    color=vec4(mix(c,mix(LEFT*.75,GLOW,heat),line*.8),1);
  }else{
    float shade=exp(-vAt.y*.75);
    vec3 c=vFace==1?mix(LEFT,GLOW,heat*.55)*shade:mix(RIGHT,TOP*1.3,heat*shade);
    color=vec4(c,1);
  }
}`

function build(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader")
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "link")
  return program
}

export function CubeFloor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = ref.current!
    const canvas = box.appendChild(document.createElement("canvas"))
    canvas.style.cssText = "display:block;width:100%;height:100%"
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, depth: false })
    if (!gl) return () => canvas.remove()
    let program: WebGLProgram
    try {
      program = build(gl)
    } catch (error) {
      console.error(error)
      return () => canvas.remove()
    }
    gl.useProgram(program)
    const uSize = gl.getUniformLocation(program, "uSize")
    const uEdge = gl.getUniformLocation(program, "uEdge")
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
    gl.vertexAttribDivisor(0, 1)

    const still = matchMedia("(prefers-reduced-motion: reduce)")
    let cubes = new Float32Array()
    let width = 0
    let height = 0
    let edge = 64 // side of a cube, in CSS pixels
    let pointer: { x: number; y: number; t: number } | null = null
    let last = 0
    let frame = 0

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const calm = still.matches
      const t = calm ? 0 : now / 1000
      let x = width * (0.22 + 0.16 * Math.sin(t * 0.31))
      let y = height * (0.36 + 0.14 * Math.cos(t * 0.43))
      let tall = 0.75
      if (!calm && pointer && now - pointer.t < 2600) {
        const r = box.getBoundingClientRect()
        x = pointer.x - r.left - width / 2
        y = pointer.y - r.top
        tall = PEAK
      }
      // From the screen to the floor: which column and row the hill stands on
      const col = y / edge + x / (2 * SIDE * edge)
      const row = y / edge - x / (2 * SIDE * edge)
      for (let n = 0; n < cubes.length; n += 3) {
        const a = cubes[n] + 0.5 - col
        const b = cubes[n + 1] + 0.5 - row
        const goal = tall * Math.exp(-(a * a + b * b) / (REACH * REACH))
        // Up quickly, down slowly: the pointer leaves a wake
        cubes[n + 2] = calm ? goal : cubes[n + 2] + (goal - cubes[n + 2]) * (1 - Math.exp(-dt * (goal > cubes[n + 2] ? 9 : 2.4)))
      }
      gl.bufferData(gl.ARRAY_BUFFER, cubes, gl.DYNAMIC_DRAW)
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, cubes.length / 3)
      if (!calm) frame = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame((now) => {
        last = now
        draw(now)
      })
    }

    const size = new ResizeObserver(() => {
      width = box.clientWidth
      height = box.clientHeight
      if (!width || !height) return
      edge = width < 640 ? 42 : 64
      const dpr = Math.min(devicePixelRatio, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uSize, width, height)
      gl.uniform1f(uEdge, edge)
      // Rows of the screen from the back to the front; the last ones start below it and rise into view
      const wide = Math.ceil(width / 2 / (SIDE * edge)) + 1
      const list: number[] = []
      for (let k = -2; k <= (2 * height) / edge + 2 * PEAK + 1; k++)
        for (let d = -wide; d <= wide; d++) if ((k + d) % 2 === 0) list.push((k + d) / 2, (k - d) / 2, 0)
      cubes = new Float32Array(list)
      start()
    })
    size.observe(box)

    const move = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY, t: performance.now() }
    }
    addEventListener("pointermove", move, { passive: true })
    still.addEventListener("change", start)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      removeEventListener("pointermove", move)
      still.removeEventListener("change", start)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
      canvas.remove()
    }
  }, [])

  return <div ref={ref} className="size-full" />
}
