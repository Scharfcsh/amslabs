import { ArrowUpRight } from "lucide-react"

export function Company() {
  return (
    <section id="about" className="on-dark overflow-hidden bg-ink py-24 text-white lg:py-36">
      <div className="shell grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="headline">We make our own product. We can make yours too.</h2>
          <p className="lede mt-7 max-w-[31rem] text-white/72">
            AMS Labs builds and maintains its own software as well as custom products for organizations. We work from
            first concept and system design through to long-term maintenance, and choose the technology to suit the
            product. What we care about most is software that is correct, maintainable and ready to grow.
          </p>
          <a
            href="https://www.linkedin.com/company/amslabs/"
            target="_blank"
            rel="noreferrer"
            className="link mt-8 text-lime"
          >
            Follow us on LinkedIn <ArrowUpRight className="size-4" />
          </a>
        </div>

        <svg
          viewBox="0 0 600 400"
          fill="none"
          role="img"
          aria-label="Two overlapping circles, our products and client services, with AMS Labs where they meet"
          className="w-full overflow-visible"
        >
          <defs>
            <pattern id="company-lines" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <rect width="5" height="12" fill="#367d0f" />
            </pattern>
            <clipPath id="company-left">
              <circle cx="205" cy="200" r="180" />
            </clipPath>
          </defs>
          <g className="converge" style={{ "--from": "-70px" } as React.CSSProperties}>
            <circle cx="205" cy="200" r="180" fill="#285a0e" />
          </g>
          <g className="converge" style={{ "--from": "70px" } as React.CSSProperties}>
            <circle cx="395" cy="200" r="180" fill="url(#company-lines)" fillOpacity="0.55" />
            <circle cx="395" cy="200" r="180" stroke="#89e755" strokeWidth="1.5" />
          </g>
          <g clipPath="url(#company-left)">
            <circle cx="395" cy="200" r="180" fill="#89e755" />
          </g>
          <g fontSize="21" fontWeight="550" letterSpacing="-0.4" textAnchor="middle">
            <text x="118" y="195" fill="#fff">
              Our
              <tspan x="118" dy="26">
                products
              </tspan>
            </text>
            <text x="300" y="207" fill="#0a1703">
              AMS Labs
            </text>
            <text x="482" y="195" fill="#fff" stroke="#0a1703" strokeWidth="7" paintOrder="stroke" strokeLinejoin="round">
              Client
              <tspan x="482" dy="26">
                services
              </tspan>
            </text>
          </g>
        </svg>
      </div>
    </section>
  )
}
