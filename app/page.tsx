import { Company } from "@/components/site/company"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Nexus } from "@/components/site/nexus"
import { Services } from "@/components/site/services"
import { Work } from "@/components/site/work"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Nexus />
        <Services />
        <Work />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
