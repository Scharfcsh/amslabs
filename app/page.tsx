import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex items-center justify-center overflow-hidden bg-primary px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="container mx-auto ">
            <div className="max-w-3xl">
              <h1 className="text-5xl font-black leading-[1.1] text-foreground sm:text-7xl lg:text-8xl">
                DESIGNING <span className="text-background">EXPERIENCES</span> FOR THE WEB.
              </h1>
              <p className="mt-8 text-xl font-medium text-foreground/80 sm:text-2xl">
                Independent developer and designer focused on building simple, high-performance web applications with a
                touch of magic.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  variant="default"
                  className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 text-lg font-bold"
                >
                  View Projects
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-foreground bg-transparent text-foreground hover:bg-foreground/10 px-8 text-lg font-bold"
                >
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
          {/* Decorative element inspired by Wise pattern */}
          <div className="absolute right-0 top-1/2 z-10 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient blur-3xl" />
        </section>

        {/* About Section */}
        <section id="about" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-3xl font-black sm:text-5xl">WE BUILD TO SIMPLIFY.</h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  I believe that the best products are the ones that disappear. My work focuses on removing friction,
                  prioritizing readability, and ensuring that every interaction feels intuitive.
                </p>
                <div className="mt-8 flex gap-6">
                  <Link href="#" className="text-foreground transition-colors hover:text-primary">
                    <Github className="h-6 w-6" />
                  </Link>
                  <Link href="#" className="text-foreground transition-colors hover:text-primary">
                    <Linkedin className="h-6 w-6" />
                  </Link>
                  <Link href="#" className="text-foreground transition-colors hover:text-primary">
                    <Twitter className="h-6 w-6" />
                  </Link>
                </div>
              </div>
              <div className="space-y-8">
                <div className="rounded-2xl bg-muted p-8 border border-border/50">
                  <h3 className="text-xl font-bold">The Approach</h3>
                  <p className="mt-4 text-muted-foreground">
                    I treat every pixel as a decision. By combining clean engineering with thoughtful design, I create
                    digital products that stand the test of time.
                  </p>
                </div>
                <div className="rounded-2xl bg-primary/10 p-8 border border-primary/20">
                  <h3 className="text-xl font-bold">Current Focus</h3>
                  <p className="mt-4 text-muted-foreground">
                    Currently exploring the intersection of generative AI and user interface design to build more
                    adaptive and personal web experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section id="work" className="bg-foreground text-background py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-primary font-black uppercase tracking-widest text-sm">Case Studies</span>
                <h2 className="text-4xl font-black sm:text-6xl mt-4">SELECTED WORK.</h2>
              </div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all"
              >
                View all projects <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  title: "Siesta Campers",
                  category: "Web App / Design",
                  image: "/luxury-car-rental-dashboard.jpg",
                  color: "bg-primary/20",
                },
                {
                  title: "Fluid Design System",
                  category: "Engineering / Tooling",
                  image: "/design-system-documentation-ui.jpg",
                  color: "bg-blue-500/10",
                },
              ].map((project, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${project.color}`}>
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                      <p className="text-background/60 mt-1">{project.category}</p>
                    </div>
                    <div className="h-12 w-12 rounded-full border border-background/20 flex items-center justify-center transition-colors group-hover:bg-primary group-hover:border-primary group-hover:text-foreground">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            <h2 className="text-5xl font-black sm:text-7xl mb-8">
              LETS START SOMETHING <span className="text-primary">BIG</span>.
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Whether you have a specific project in mind or just want to say hi, my inbox is always open.
            </p>
            <Button
              size="lg"
              className="rounded-full h-20 px-12 text-2xl font-black hover:scale-105 transition-transform"
            >
              <Mail className="mr-4 h-6 w-6" /> hello@portfolio.com
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm text-muted-foreground font-medium">
            © 2025 PORTFOLIO. MADE WITH PASSION FOR SIMPLICITY.
          </div>
          <div className="flex gap-8 text-sm font-bold">
            <Link href="#" className="hover:text-primary">
              Github
            </Link>
            <Link href="#" className="hover:text-primary">
              LinkedIn
            </Link>
            <Link href="#" className="hover:text-primary">
              Twitter
            </Link>
            <Link href="#" className="hover:text-primary">
              RSS
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
