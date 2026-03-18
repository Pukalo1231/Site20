import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Interiors } from "@/components/interiors"
import { About } from "@/components/about"
import { Location } from "@/components/location"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Projects />
      <About />
      <Interiors />
      <Location />
      <Contact />
      <Footer />
    </main>
  )
}
