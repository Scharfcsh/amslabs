import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ArrowUpRight, Linkedin, Mail, Users, Zap, Shield, Clock, CheckCircle2, Building2, Code2, Briefcase } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex items-center justify-center overflow-hidden bg-primary px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="container mx-auto ">
            <div className="max-w-4xl">
              <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5 text-sm font-semibold">
                🚀 Building the future of work
              </Badge>
              <h1 className="text-5xl font-black leading-[1.1] text-foreground sm:text-7xl lg:text-8xl">
                WE BUILD <span className="text-background">PRODUCTS</span> THAT SCALE.
              </h1>
              <p className="mt-8 text-xl font-medium text-foreground/80 sm:text-2xl">
                AMS Labs is a technology company that builds enterprise-grade products and delivers exceptional services. 
                From HR automation to talent acquisition — we help businesses grow.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="#products">
                  <Button
                    size="lg"
                    variant="default"
                    className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 text-lg font-bold"
                  >
                    Explore Products
                  </Button>
                </Link>
                <Link href="#services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-foreground bg-transparent text-foreground hover:bg-foreground/10 px-8 text-lg font-bold"
                  >
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute right-0 top-1/2 z-10 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient blur-3xl" />
        </section>

        {/* Stats Section */}
        <section className="border-b bg-muted/30 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { value: "500+", label: "Organizations Served" },
                { value: "50K+", label: "Users Managed" },
                { value: "99.99%", label: "Platform Uptime" },
                { value: "5+", label: "Years Experience" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-black text-primary sm:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
              <div>
                <span className="text-primary font-black uppercase tracking-widest text-sm">About AMS Labs</span>
                <h2 className="text-3xl font-black sm:text-5xl mt-4">WE BUILD SOFTWARE THAT MATTERS.</h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  AMS Labs is a software development company that creates products and delivers custom solutions. 
                  We partner with businesses to build web applications, enterprise software, and SaaS products 
                  that scale — while also developing our own products like Nexus.
                </p>
                <div className="mt-8 flex gap-6">
                  <Link href="https://www.linkedin.com/company/amslabs/" target="_blank" className="text-foreground transition-colors hover:text-primary">
                    <Linkedin className="h-6 w-6" />
                  </Link>
                </div>
              </div>
              <div className="space-y-8">
                <div className="rounded-2xl bg-muted p-8 border border-border/50">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Code2 className="h-5 w-5 text-primary" /> Our Products
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    We build our own SaaS products that solve real business problems. 
                    Nexus is our flagship HR management platform trusted by 500+ organizations.
                  </p>
                </div>
                <div className="rounded-2xl bg-primary/10 p-8 border border-primary/20">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" /> Client Services
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    We provide custom software development, web applications, and product development 
                    services — building solutions on demand for businesses worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Section */}
        <section id="products" className="bg-foreground text-background py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <span className="text-primary font-black uppercase tracking-widest text-sm">Our Product</span>
                <h2 className="text-4xl font-black sm:text-6xl mt-4">NEXUS</h2>
                <p className="mt-6 text-background/70 text-lg">
                  A complete HR ecosystem for modern organizations. Intelligent attendance tracking, 
                  automated payroll, leave management, and complete audit trails — all in one unified platform.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { icon: Clock, label: "Smart Attendance" },
                    { icon: Shield, label: "Audit Trails" },
                    { icon: Zap, label: "Auto Payroll" },
                    { icon: CheckCircle2, label: "Leave Management" },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-background/60">
                      <feature.icon className="h-4 w-4 text-primary" />
                      {feature.label}
                    </div>
                  ))}
                </div>
                <Link 
                  href="https://hrcms.amslabs.in" 
                  target="_blank"
                  className="inline-flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all mt-8"
                >
                  Visit hrcms.amslabs.in <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
              
              {/* Product Preview */}
              <div className="relative rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 border border-primary/20">
                <div className="flex items-center justify-between mb-6">
                  <Badge className="bg-primary/20 text-primary border-0">Live Product</Badge>
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-400"></div>
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-400"></div>
                    <div className="h-2.5 w-2.5 rounded-full bg-green-400"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-background/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/30 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Clock In</div>
                        <div className="text-xs text-background/50">9:00 AM • Location verified</div>
                      </div>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-0 text-xs">✓ Verified</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-background/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-blue-500/30 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Leave Request</div>
                        <div className="text-xs text-background/50">Annual Leave • 3 days</div>
                      </div>
                    </div>
                    <Badge className="bg-primary/20 text-primary border-0 text-xs">Approved</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-background/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-green-500/30 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Payroll Processed</div>
                        <div className="text-xs text-background/50">January 2026 • All employees</div>
                      </div>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-0 text-xs">Complete</Badge>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-lg bg-background/5">
                    <div className="text-lg font-black text-primary">500+</div>
                    <div className="text-xs text-background/50">Organizations</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-background/5">
                    <div className="text-lg font-black text-primary">50K+</div>
                    <div className="text-xs text-background/50">Employees</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-background/5">
                    <div className="text-lg font-black text-primary">99.99%</div>
                    <div className="text-xs text-background/50">Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-primary font-black uppercase tracking-widest text-sm">What We Offer</span>
                <h2 className="text-4xl font-black sm:text-6xl mt-4">OUR SERVICES.</h2>
              </div>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all"
              >
                Get in touch <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Custom Software Development",
                  description: "End-to-end development of web applications, enterprise software, and SaaS products tailored to your needs.",
                  icon: Code2,
                },
                {
                  title: "Website & Web App Development",
                  description: "Modern, responsive websites and web applications built with the latest technologies and best practices.",
                  icon: Building2,
                },
                {
                  title: "Product Development",
                  description: "Turn your ideas into reality. We build custom products from concept to launch, handling design, development, and deployment.",
                  icon: Zap,
                },
                {
                  title: "UI/UX Design",
                  description: "User-centered design that combines aesthetics with functionality to create exceptional digital experiences.",
                  icon: Users,
                },
                {
                  title: "Cloud & DevOps",
                  description: "Cloud infrastructure setup, CI/CD pipelines, and DevOps practices to ensure scalable and reliable deployments.",
                  icon: Shield,
                },
                {
                  title: "Maintenance & Support",
                  description: "Ongoing support, updates, and maintenance to keep your applications running smoothly and securely.",
                  icon: Briefcase,
                },
              ].map((service, i) => (
                <div key={i} className="group rounded-2xl border border-border/50 bg-muted/30 p-8 hover:border-primary/50 hover:bg-muted/50 transition-colors">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Work Section */}
        <section id="work" className="bg-muted/30 py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-black uppercase tracking-widest text-sm">Client Work</span>
              <h2 className="text-4xl font-black sm:text-6xl mt-4">PROJECTS WE&apos;VE DELIVERED.</h2>
              <p className="mt-6 text-muted-foreground text-lg">
                We partner with organizations to build custom solutions that drive their business forward.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-background p-8 hover:border-primary/50 transition-colors">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-blue-500" />
                      </div>
                      <Badge className="bg-blue-500/10 text-blue-500 border-0">Website Development</Badge>
                    </div>
                    <h3 className="text-2xl font-black mb-3">Devloit</h3>
                    <p className="text-muted-foreground mb-6">
                      Built a comprehensive corporate website for Devloit SDN BHD — a recruitment and IT services company based in Malaysia. 
                      The website showcases their services, career opportunities, and company values with a modern, professional design.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["Next.js", "React", "Tailwind CSS", "Responsive Design", "SEO Optimized"].map((tech, i) => (
                        <Badge key={i} variant="secondary" className="rounded-full">{tech}</Badge>
                      ))}
                    </div>
                    <Link 
                      href="https://devloit.com" 
                      target="_blank"
                      className="inline-flex items-center gap-2 font-bold text-blue-500 hover:gap-3 transition-all"
                    >
                      Visit devloit.com <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                  <div className="w-full lg:w-80 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-6 border border-blue-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-blue-500">Client Stats</span>
                      <div className="flex gap-1.5">
                        <div className="h-2 w-2 rounded-full bg-red-400"></div>
                        <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                        <div className="h-2 w-2 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 rounded-lg bg-blue-500/5">
                        <span className="text-sm text-muted-foreground">Satisfied Clients</span>
                        <span className="font-bold text-blue-500">75+</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-blue-500/5">
                        <span className="text-sm text-muted-foreground">Professionals Placed</span>
                        <span className="font-bold text-blue-500">1500+</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-blue-500/5">
                        <span className="text-sm text-muted-foreground">Years in Business</span>
                        <span className="font-bold text-blue-500">5+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-muted/30 py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            <h2 className="text-5xl font-black sm:text-7xl mb-8">
              LET&apos;S BUILD SOMETHING <span className="text-primary">GREAT</span>.
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Whether you need a custom product, want to explore our services, or have a partnership opportunity — 
              we&apos;d love to hear from you.
            </p>
            <Link href="mailto:contact@amslabs.in">
              <Button
                size="lg"
                className="rounded-full h-20 px-12 text-xl sm:text-2xl font-black hover:scale-105 transition-transform"
              >
                <Mail className="mr-4 h-6 w-6" /> contact@amslabs.in
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-foreground text-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-black mb-4">AMS LABS</h3>
              <p className="text-background/60 max-w-md">
                A software development company that builds products and delivers exceptional services. 
                We turn ideas into reality — from custom software to enterprise-grade SaaS products.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-background/60">
                <Link href="https://hrcms.amslabs.in" target="_blank" className="block hover:text-primary transition-colors">Nexus HRCMS</Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-background/60">
                <Link href="#about" className="block hover:text-primary transition-colors">About</Link>
                <Link href="#services" className="block hover:text-primary transition-colors">Services</Link>
                <Link href="#work" className="block hover:text-primary transition-colors">Work</Link>
                <Link href="#contact" className="block hover:text-primary transition-colors">Contact</Link>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-background/10">
            <div className="text-sm text-background/60 font-medium">
              © 2026 AMS LABS. SOFTWARE THAT SCALES.
            </div>
            <div className="flex gap-8 text-sm font-bold">
              <Link href="https://www.linkedin.com/company/amslabs/" target="_blank" className="hover:text-primary transition-colors">
                LinkedIn
              </Link>
              <Link href="https://hrcms.amslabs.in" target="_blank" className="hover:text-primary transition-colors">
                Nexus
              </Link>
              <Link href="mailto:contact@amslabs.in" className="hover:text-primary transition-colors">
                Email
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
