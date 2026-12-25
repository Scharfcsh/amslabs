"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

const EMAIL = "contact@amslabs.in"
const topics = ["Custom software", "Website or web app", "New product", "UI/UX design", "Cloud and DevOps", "Nexus"]

export function Contact() {
  const [topic, setTopic] = useState(topics[0])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      // Clipboard blocked: the address stays visible and selectable.
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-sage py-24 lg:py-36">
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <svg
        aria-hidden="true"
        viewBox="0 0 560 560"
        fill="none"
        className="absolute -right-24 -bottom-48 hidden w-[620px] overflow-visible lg:block"
      >
        <defs>
          <pattern id="contact-lines" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <rect width="10" height="17" fill="#4c8a2c" />
          </pattern>
        </defs>
        <g className="drift" style={{ "--dy": "26px" } as React.CSSProperties}>
          <circle cx="330" cy="300" r="200" fill="#285a0e" />
        </g>
        <g className="drift" style={{ "--dy": "-34px" } as React.CSSProperties}>
          <circle cx="180" cy="230" r="200" stroke="#b79f42" strokeWidth="1.5" strokeDasharray="4 5" />
        </g>
        <g className="drift" style={{ "--dx": "30px" } as React.CSSProperties}>
          <circle cx="270" cy="170" r="200" stroke="#367d0f" strokeWidth="1.75" />
        </g>
        <circle cx="470" cy="80" r="118" fill="url(#contact-lines)" />
      </svg>

      <div className="shell relative">
        <h2 className="display max-w-[9em]">Tell us what you’re building.</h2>

        <fieldset className="mt-11 max-w-[36rem]">
          <legend className="text-[17px] font-medium tracking-[-0.01em]">What can we help with?</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {topics.map((item) => (
              <label
                key={item}
                className="cursor-pointer rounded-lg border border-ink/20 bg-white px-4 py-2.5 text-[15px] font-medium transition-colors duration-200 select-none hover:border-ink/50 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-leaf"
              >
                <input
                  type="radio"
                  name="topic"
                  value={item}
                  checked={topic === item}
                  onChange={() => setTopic(item)}
                  className="sr-only"
                />
                {item}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button asChild size="lg">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${topic} enquiry`)}`}>Email us about it</a>
          </Button>
          <span className="flex items-center gap-1 text-[17px] font-medium tracking-[-0.01em]">
            {EMAIL}
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Email address copied" : "Copy email address"}
              className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-white/70"
            >
              {copied ? <Check className="size-[18px] text-leaf" /> : <Copy className="size-[18px]" strokeWidth={1.75} />}
            </button>
          </span>
        </div>
      </div>
    </section>
  )
}
