import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black tracking-tighter text-foreground hover:opacity-80">
          <Image src="/logo.svg" alt="Logo" width={150} height={150} />
        </Link>
        <div className="hidden md:flex md:gap-x-8">
          <Link href="#about" className="text-sm font-bold transition-colors hover:text-primary">
            About
          </Link>
          <Link href="#work" className="text-sm font-bold transition-colors hover:text-primary">
            Work
          </Link>
          <Link href="#projects" className="text-sm font-bold transition-colors hover:text-primary">
            Projects
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button asChild className="rounded-full font-bold">
            <Link href="#contact">Say hello</Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}
