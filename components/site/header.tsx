"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "#products", label: "Nexus" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "Company" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const wide = window.matchMedia("(min-width: 768px)")
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      window.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-border bg-white/96 backdrop-blur-lg" : "border-transparent",
      )}
    >
      <div className="shell flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="AMS Labs, home" className="-m-1 p-1">
          <Image src="/logo.svg" alt="" width={163} height={40} priority unoptimized className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-sage"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden h-10 px-4 text-[15px] sm:inline-flex">
            <Link href="#contact">Contact us</Link>
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="relative -mr-2.5 size-11 rounded-lg md:hidden"
          >
            <span
              className={cn(
                "absolute left-3 h-[1.5px] w-5 bg-ink transition-transform duration-300 ease-settle",
                open ? "top-[21px] rotate-45" : "top-[17px]",
              )}
            />
            <span
              className={cn(
                "absolute left-3 h-[1.5px] w-5 bg-ink transition-transform duration-300 ease-settle",
                open ? "top-[21px] -rotate-45" : "top-[25px]",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-400 ease-settle md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="shell pb-6">
            {[...links, { href: "#contact", label: "Contact us" }].map((link) => (
              <li key={link.href} className="border-t first:border-t-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-2xl font-medium tracking-[-0.025em]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
