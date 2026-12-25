import { ArrowUpRight } from "lucide-react"

const facts = [
  ["Client", "Devloit SDN BHD"],
  ["Location", "Malaysia"],
  ["Industry", "Recruitment and IT services"],
  ["Built with", "Next.js, React, Tailwind CSS"],
]

export function Work() {
  return (
    <section id="work" className="bg-mist py-24 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-20">
        <a
          href="https://devloit.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit devloit.com"
          className="group relative block min-h-[380px] overflow-hidden rounded-[22px] bg-sage sm:min-h-[520px] lg:order-first lg:rounded-[28px]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 680 600"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="absolute inset-0 size-full"
          >
            <defs>
              <pattern id="work-lines" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                <rect width="9" height="15" fill="#4c8a2c" />
              </pattern>
            </defs>
            <g className="transition-transform duration-1000 ease-settle group-hover:-translate-x-4 group-hover:translate-y-3">
              <circle cx="560" cy="130" r="190" fill="url(#work-lines)" />
            </g>
            <circle cx="300" cy="330" r="230" fill="#285a0e" />
            <g className="transition-transform duration-1000 ease-settle group-hover:translate-x-4">
              <circle cx="200" cy="250" r="230" stroke="#c9b256" strokeWidth="1.5" strokeDasharray="4 5" />
            </g>
            <g className="transition-transform duration-1000 ease-settle group-hover:-translate-y-4">
              <circle cx="390" cy="240" r="230" stroke="#367d0f" strokeWidth="1.5" />
            </g>
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[clamp(3.5rem,9vw,7rem)] font-semibold tracking-[-0.05em] text-white mix-blend-normal">
            <span className="-translate-x-[6%] translate-y-[18%]">Devloit</span>
          </span>
        </a>

        <div className="flex flex-col justify-center">
          <h2 className="headline">A corporate website for Devloit.</h2>
          <p className="lede mt-6 text-muted-foreground">
            Devloit places professionals and delivers IT services from Malaysia. We designed and built the site that
            presents its services, career opportunities and company values.
          </p>
          <dl className="mt-9 border-t text-[15px]">
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[7.5rem_1fr] border-b py-3">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            In more than five years of business, Devloit has served 75+ clients and placed 1,500+ professionals.
          </p>
          <a href="https://devloit.com" target="_blank" rel="noreferrer" className="link mt-7 self-start">
            Visit devloit.com <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
