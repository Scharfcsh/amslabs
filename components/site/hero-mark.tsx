"use client"

import { useEffect, useRef } from "react"

/**
 * The AMS Labs mark drawn as a line-screen engraving: one field of parallel
 * lines that swells into the logo's three petals. Light moves slowly across it
 * and the lines give way slightly under the pointer.
 *
 * Shape constants are fitted to public/Logo_short.svg (64 x 64 units).
 */

const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uMark;   // centre x, centre y, pixels per logo unit
uniform vec2 uFade;   // hairlines fade in between these x positions
uniform float uHair; // hairline opacity
uniform vec3 uPtr;    // pointer x, y (logo units), strength
uniform float uTime;
uniform float uIn;
out vec4 frag;

const vec3 INK = vec3(0.039, 0.090, 0.012);
const vec3 FOREST = vec3(0.157, 0.353, 0.055);
const vec3 LEAF = vec3(0.235, 0.545, 0.067);
const vec3 LIME = vec3(0.537, 0.906, 0.333);

// Square stood on its corner; r = top, side, bottom corner radii.
float petal(vec2 p, float a, vec3 r) {
  vec2 q = vec2(p.x + p.y, p.y - p.x) * 0.70710678;
  float c = q.x > 0.0 ? (q.y > 0.0 ? r.z : r.y) : (q.y > 0.0 ? r.y : r.x);
  vec2 d = abs(q) - a + c;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - c;
}

// Smooth pillow over the same square: 1 at the centre, 0 at the edges.
float pillow(vec2 p, float a) {
  vec2 q = vec2(p.x + p.y, p.y - p.x) * 0.70710678 / a;
  vec2 f = max(1.0 - q * q, 0.0);
  return f.x * f.y;
}

float grow(float delay) {
  float t = clamp((uIn - delay) / (1.0 - 0.4), 0.0, 1.0);
  return 1.0 - pow(1.0 - t, 4.0);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (px - uMark.xy) / uMark.z;

  vec2 pa = p - vec2(0.0, -6.0);
  vec2 pb = p - vec2(-13.75, 6.95);
  vec2 pc = p - vec2(13.75, 6.95);
  float a = petal(pa, 8.6, vec3(5.2, 4.2, 5.2));
  float b = petal(pb, 8.42, vec3(2.8, 6.1, 8.4));
  float c = petal(pc, 8.42, vec3(2.8, 6.1, 8.4));
  float d = length(p - vec2(0.0, 8.95)) - 3.0 * grow(0.0);
  float sd = min(a, min(b, c));

  // Lines bow over each petal, as if engraved on a shallow dome.
  float dome = sd > 0.0 ? 0.0 : pillow(pa, 8.6) + pillow(pb, 8.42) + pillow(pc, 8.42);
  vec2 away = p - uPtr.xy;
  float press = uPtr.z * exp(-dot(away, away) / 46.0);

  float s = (p.x - p.y) * 0.70710678;
  float along = (p.x + p.y) * 0.70710678;
  s += dome * 2.1;
  s += 0.42 * sin(along * 0.17 + uTime * 0.32) + 0.2 * sin(along * 0.31 - uTime * 0.21);
  s += press * 1.5;

  const float PERIOD = 1.18;
  float k = s / PERIOD;
  float aa = fwidth(k) * 1.4;
  float line = abs(fract(k) - 0.5) * 2.0;

  // Light travelling across the surface decides how heavy each line is.
  float light = 0.5 + 0.5 * sin(along * 0.2 + s * 0.09 - uTime * 0.42);
  float weight = mix(0.46, 0.9, light) - 0.2 * dome * light + press * 0.2;

  float g = a < b && a < c ? grow(0.08) : (b < c ? grow(0.2) : grow(0.32));
  float edge = 1.0 / uMark.z;
  float inside = 1.0 - smoothstep(-edge, edge, sd);

  vec3 tone;
  if (a < b && a < c) tone = mix(INK, LEAF, smoothstep(-15.0, 5.0, p.y));
  else if (b < c) tone = mix(FOREST, INK, smoothstep(-3.0, 9.0, p.y));
  else tone = mix(LIME, LEAF, smoothstep(4.0, 20.0, p.y) * 0.85);

  float heavy = smoothstep(1.0 - weight * g - aa, 1.0 - weight * g + aa, line);
  float hair = smoothstep(0.93 - aa, 0.93 + aa, line);

  float hairAlpha = hair * uHair * smoothstep(uFade.x, uFade.y, px.x) * smoothstep(0.0, 0.5, uIn)
    * (1.0 - smoothstep(0.72, 0.98, px.y / uRes.y));
  float fillAlpha = max(heavy * step(0.001, g), 0.13 * g);
  float alpha = mix(hairAlpha, fillAlpha, inside);
  vec3 color = mix(FOREST, tone, inside);

  float dotMask = 1.0 - smoothstep(-edge, edge, d);
  color = mix(color, INK, dotMask);
  alpha = mix(alpha, 1.0, dotMask);

  frag = vec4(color * alpha, alpha);
}`

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export function HeroMark() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false })
    const program = gl && compile(gl)
    if (!gl || !program) {
      wrap.dataset.fallback = "true"
      return
    }

    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const u = (name: string) => gl.getUniformLocation(program, name)
    const uRes = u("uRes")
    const uMark = u("uMark")
    const uFade = u("uFade")
    const uHair = u("uHair")
    const uPtr = u("uPtr")
    const uTime = u("uTime")
    const uIn = u("uIn")

    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mark = { x: 0, y: 0, unit: 1 }
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 }
    let frame = 0
    let visible = true
    let elapsed = 0
    let last = 0

    const draw = () => {
      gl.uniform3f(uPtr, pointer.x, pointer.y, pointer.power)
      gl.uniform1f(uTime, still.matches ? 6 : elapsed + 4)
      gl.uniform1f(uIn, still.matches ? 1 : Math.min(elapsed / 2.2, 1))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      elapsed += dt
      const ease = 1 - Math.exp(-dt * 5)
      pointer.x += (pointer.tx - pointer.x) * ease
      pointer.y += (pointer.ty - pointer.y) * ease
      pointer.power += (pointer.target - pointer.power) * ease
      draw()
      frame = requestAnimationFrame(tick)
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (still.matches) draw()
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)

      if (width >= 1024) {
        mark.unit = Math.min(width * 0.0122, height * 0.0225, 19.5)
        // Clears the headline on the left and runs off the right edge.
        mark.x = width / 2 + Math.min(width * 0.279, 430)
        mark.y = height * 0.52
        gl.uniform2f(uFade, width * 0.46 * dpr, width * 0.74 * dpr)
        gl.uniform1f(uHair, 0.17)
      } else {
        mark.unit = Math.min(width * 0.0232, 13)
        mark.x = width / 2
        mark.y = height - mark.unit * 21
        gl.uniform2f(uFade, -2, -1)
        // Fainter here: on small screens the lines pass behind the copy.
        gl.uniform1f(uHair, 0.09)
      }
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform3f(uMark, mark.x * dpr, mark.y * dpr, mark.unit * dpr)
      draw()
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      const box = wrap.getBoundingClientRect()
      pointer.tx = (event.clientX - box.left - mark.x) / mark.unit
      pointer.ty = (event.clientY - box.top - mark.y) / mark.unit
      pointer.target = event.clientY < box.bottom ? 1 : 0
    }

    const sizeObserver = new ResizeObserver(resize)
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    sizeObserver.observe(wrap)
    viewObserver.observe(wrap)
    resize()
    sync()
    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("visibilitychange", sync)
    still.addEventListener("change", sync)

    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      window.removeEventListener("pointermove", move)
      document.removeEventListener("visibilitychange", sync)
      still.removeEventListener("change", sync)
    }
  }, [])

  return (
    <div ref={wrapRef} aria-hidden="true" className="group pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="size-full group-data-[fallback=true]:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Logo_short.svg"
        alt=""
        className="absolute bottom-0 right-1/2 hidden w-80 translate-x-1/2 group-data-[fallback=true]:block lg:bottom-auto lg:right-[4%] lg:top-1/2 lg:w-[44%] lg:-translate-y-1/2 lg:translate-x-0"
      />
    </div>
  )
}
