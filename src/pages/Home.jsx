import About from '../components/About.jsx'
import Competitions from '../components/Competitions.jsx'
import Contact from '../components/Contact.jsx'
import Events from '../components/Events.jsx'
import FAQ from '../components/FAQ.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import Navbar from '../components/Navbar.jsx'
import Timeline from '../components/Timeline.jsx'

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#04020a]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(116deg,rgba(22,8,50,0.86)_0%,rgba(3,1,9,0.96)_42%,rgba(18,7,36,0.86)_100%)]" />
        <div className="absolute inset-0 spotlight-lines opacity-80" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(201,157,255,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(201,157,255,0.5)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-neon-500/15 to-transparent" />
      </div>

      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-300/25 to-transparent" />
        <Competitions />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-300/25 to-transparent" />
        <Events />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-300/25 to-transparent" />
        <Timeline />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-300/25 to-transparent" />
        <FAQ />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-300/25 to-transparent" />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
