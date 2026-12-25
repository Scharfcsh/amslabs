import Link from "next/link"

import { HeroMark } from "@/components/site/hero-mark"
import { Button } from "@/components/ui/button"

const headline = ["We build the", "software your", "business runs on."]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroMark />
      <div className="shell relative flex min-h-[820px] flex-col pt-32 pb-[340px] sm:min-h-[940px] sm:pb-[440px] lg:min-h-[min(100svh,860px)] lg:justify-center lg:pt-28 lg:pb-20">
        <h1 className="display" aria-label={headline.join(" ")}>
          {headline.map((line, i) => (
            <span key={line} aria-hidden="true" className="rise" style={{ "--i": i } as React.CSSProperties}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <p
          className="lede settle mt-7 max-w-[29rem] text-muted-foreground"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          AMS Labs designs, builds and maintains custom software for companies, and makes Nexus, an HR platform for
          attendance, leave and payroll.
        </p>
        <div className="settle mt-9 flex flex-wrap gap-3" style={{ "--i": 5 } as React.CSSProperties}>
          <Button asChild size="lg">
            <Link href="#contact">Start a project</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#products">Explore Nexus</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
