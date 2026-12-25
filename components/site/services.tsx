"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

const services = [
  {
    title: "Custom software development",
    text: "Web applications, enterprise software and SaaS products, built end to end around how your business works.",
  },
  {
    title: "Websites and web apps",
    text: "Fast, responsive sites and applications on a modern stack that your team can keep building on.",
  },
  {
    title: "Product development",
    text: "From first concept to launch. We take on the design, the engineering and the deployment.",
  },
  {
    title: "UI/UX design",
    text: "User-centred interfaces that look considered and make the work in front of people easier.",
  },
  {
    title: "Cloud and DevOps",
    text: "Infrastructure, CI/CD pipelines and release practices that keep deployments routine.",
  },
  {
    title: "Maintenance and support",
    text: "Ongoing updates and support that keep your software secure and running smoothly after launch.",
  },
]

/*
 * The figure is the AMS Labs mark taken apart. Its four pieces (diamond, two
 * petals, dot) rearrange for each service. Units are percent of the stage.
 */
type Piece = { x: number; y: number; w: number; h?: number; rot?: number; r: string; c: string }

const INK = "#0a1703"
const FOREST = "#285a0e"
const LEAF = "#367d0f"
const LIME = "#89e755"
const DIAMOND = "30% 25% 30% 25%"
const PETAL = "17% 36% 50% 36%"
const ROUND = "50% 50% 50% 50%"

const markAt = (scale: number, cx: number, cy: number): Piece[] => [
  { x: cx, y: cy - 6 * scale, w: 17.2 * scale, rot: 45, r: DIAMOND, c: FOREST },
  { x: cx - 13.75 * scale, y: cy + 6.95 * scale, w: 16.84 * scale, rot: 45, r: PETAL, c: INK },
  { x: cx + 13.75 * scale, y: cy + 6.95 * scale, w: 16.84 * scale, rot: 45, r: PETAL, c: LIME },
  { x: cx, y: cy + 8.95 * scale, w: 6 * scale, r: ROUND, c: INK },
]

const square = (a: number, b = a, c = a, d = a) => `${a}% ${b}% ${c}% ${d}%`

const arrangements: Piece[][] = [
  [
    { x: 36, y: 36, w: 26, r: square(18, 18, 50, 18), c: FOREST },
    { x: 36, y: 64, w: 26, r: square(18, 50, 18, 18), c: INK },
    { x: 64, y: 36, w: 26, r: square(18, 18, 18, 50), c: LIME },
    { x: 64, y: 64, w: 26, r: square(50, 18, 18, 18), c: LEAF },
  ],
  [
    { x: 50, y: 46.5, w: 62, h: 21, r: "3% 3% 3% 3% / 9% 9% 9% 9%", c: FOREST },
    { x: 33.75, y: 68, w: 29.5, h: 14, r: "6% 6% 6% 6% / 13% 13% 13% 13%", c: INK },
    { x: 66.25, y: 68, w: 29.5, h: 14, r: "6% 6% 6% 6% / 13% 13% 13% 13%", c: LEAF },
    { x: 71, y: 47, w: 8, r: ROUND, c: LIME },
  ],
  [
    { x: 72.9, y: 33.9, w: 27, rot: 45, r: DIAMOND, c: FOREST },
    { x: 34.7, y: 71, w: 13, r: ROUND, c: INK },
    { x: 51, y: 57.9, w: 18, rot: 45, r: PETAL, c: LIME },
    { x: 19.7, y: 78.7, w: 6, r: ROUND, c: INK },
  ],
  markAt(1.7, 50, 49),
  [
    { x: 29.5, y: 54, w: 17, rot: 45, r: DIAMOND, c: FOREST },
    { x: 50, y: 24, w: 13, rot: 45, r: PETAL, c: INK },
    { x: 70.5, y: 54, w: 17, rot: 45, r: DIAMOND, c: LEAF },
    { x: 50, y: 54, w: 6, r: ROUND, c: INK },
  ],
  markAt(1.05, 50, 49),
]

const LOOP = "M50 54C56 42 61 38 70.5 38a16 16 0 0 1 0 32C61 70 56 66 50 54C44 42 39 38 29.5 38a16 16 0 0 0 0 32C39 70 44 66 50 54"

function Figure({ active }: { active: number }) {
  const on = (scene: number) => ({ className: "scene", "data-on": active === scene })
  return (
    <div aria-hidden="true" className="stage relative aspect-square h-full lg:h-auto lg:w-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none" stroke={FOREST} strokeWidth="0.35">
        <g {...on(0)}>
          <rect x="18" y="18" width="64" height="64" rx="8" className="draw" pathLength="1" />
          <path d="M50 10V18M50 82V90M10 50H18M82 50H90" className="draw" pathLength="1" />
        </g>
        <g {...on(1)}>
          <rect x="14" y="21" width="72" height="59" rx="4" className="draw" pathLength="1" />
          <path d="M14 31.5H86" className="draw" pathLength="1" />
          <path d="M19 26.3H29M62 26.3H68M73 26.3H81" strokeWidth="0.9" strokeLinecap="round" className="draw" pathLength="1" />
        </g>
        <g {...on(2)}>
          <path d="M12 81C38 75 60 52 90 12" className="draw" pathLength="1" />
          <path d="M12 90H90" strokeOpacity="0.4" className="draw" pathLength="1" />
        </g>
        <g {...on(4)}>
          <path d={LOOP} className="draw" pathLength="1" strokeWidth="0.45" />
          <path d="M50 33V50" className="draw" pathLength="1" />
          <circle
            className="traveller"
            r="1.5"
            fill={LEAF}
            stroke="none"
            style={{ offsetPath: `path("${LOOP}")` }}
          />
        </g>
        <g {...on(5)}>
          <circle cx="50" cy="51" r="31" className="draw" pathLength="1" />
          {[0, 1, 2].map((i) => (
            <circle key={i} className="ring" cx="50" cy="51" r="39" style={{ "--i": i } as React.CSSProperties} />
          ))}
        </g>
      </svg>

      {arrangements[active].map((piece, i) => {
        const h = piece.h ?? piece.w
        return (
          <span
            key={i}
            className="piece"
            style={{
              width: `${piece.w}cqw`,
              height: `${h}cqw`,
              borderRadius: piece.r,
              backgroundColor: piece.c,
              transform: `translate(${piece.x - piece.w / 2}cqw, ${piece.y - h / 2}cqw) rotate(${piece.rot ?? 0}deg)`,
              transitionDelay: `${i * 45}ms`,
            }}
          />
        )
      })}

      {/* Construction lines sit above the shapes they measure. */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none" stroke={LEAF} strokeWidth="0.35">
        <g {...on(3)}>
          <rect x="31.5" y="19.8" width="37" height="37" className="draw" pathLength="1" strokeWidth="0.45" />
          {[
            [31.5, 19.8],
            [68.5, 19.8],
            [31.5, 56.8],
            [68.5, 56.8],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 1.1} y={y - 1.1} width="2.2" height="2.2" fill="#fff" strokeWidth="0.45" />
          ))}
          <circle cx="26.6" cy="60.8" r="16.6" className="draw" pathLength="1" />
          <circle cx="73.4" cy="60.8" r="16.6" className="draw" pathLength="1" />
          <path d="M4 77.4H96M50 8V92" strokeOpacity="0.55" className="draw" pathLength="1" />
        </g>
      </svg>
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let frame = 0
    const update = () => {
      frame = 0
      const wide = window.innerWidth >= 1024
      const line = window.innerHeight * (wide ? 0.48 : 0.62)
      const box = list.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      let nearest = 0
      let distance = Infinity
      Array.from(list.children).forEach((row, i) => {
        const { top, height } = row.getBoundingClientRect()
        const gap = Math.abs(top + height / 2 - line)
        if (gap < distance) {
          distance = gap
          nearest = i
        }
      })
      setActive(nearest)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <section id="services" className="border-t py-24 lg:py-32">
      <div className="shell">
        <h2 className="headline max-w-[15em]">One team for the whole life of your software.</h2>

        <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,31rem)_1fr] lg:gap-24">
          <div className="sticky top-[72px] z-10 -mx-5 bg-white px-5 py-3 sm:-mx-8 sm:px-8 lg:static lg:m-0 lg:p-0">
            <div className="dot-grid flex h-[38svh] max-h-80 justify-center overflow-hidden rounded-[22px] bg-sage lg:sticky lg:top-[calc(50svh-14.5rem)] lg:h-auto lg:max-h-none lg:rounded-[28px]">
              <Figure active={active} />
            </div>
          </div>

          <ul ref={listRef} className="lg:py-6">
            {services.map((service, i) => (
              <li
                key={service.title}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
                className="relative border-b py-8 last:border-b-0 lg:py-9"
              >
                <h3
                  className={cn(
                    "text-2xl leading-tight font-medium tracking-[-0.028em] transition-colors duration-500 lg:text-[1.75rem]",
                    active === i ? "text-ink" : "text-[#667160]",
                  )}
                >
                  {service.title}
                </h3>
                <p
                  className={cn(
                    "mt-2.5 max-w-[29rem] text-[17px] leading-relaxed text-pretty transition-colors duration-500",
                    active === i ? "text-[#3d4937]" : "text-[#667160]",
                  )}
                >
                  {service.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
