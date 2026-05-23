import { Instagram, Mail, Youtube } from 'lucide-react'
import Container from './ui/Container.jsx'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-neon-300/25 bg-[#05020b]/95 py-10 shadow-[0_-24px_80px_rgba(0,0,0,0.45)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-200/70 to-transparent" />
      <Container className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="text-sm font-black uppercase text-zinc-50">
            <span className="metal-text">FIKFAIR 2026</span>
          </div>
          <div className="mt-2 text-xs font-medium text-zinc-300">Copyright 2026 BEM FIK UPNVJ</div>
        </div>

        <div className="flex max-w-full flex-wrap items-center gap-3">
          <a
            href="https://instagram.com/fik.fair"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#090412]/70 px-3 py-2 text-xs font-semibold text-zinc-200 ring-1 ring-neon-300/20 transition hover:text-neon-100 hover:ring-neon-200/45"
          >
            <Instagram className="h-4 w-4" />
            FIKFAIR
          </a>
          <a
            href="https://instagram.com/bemfikupnvjkt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#090412]/70 px-3 py-2 text-xs font-semibold text-zinc-200 ring-1 ring-neon-300/20 transition hover:text-neon-100 hover:ring-neon-200/45"
          >
            <Instagram className="h-4 w-4" />
            BEM FIK
          </a>
          <a
            href="mailto:fikfair.official@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-[#090412]/70 px-3 py-2 text-xs font-semibold text-zinc-200 ring-1 ring-neon-300/20 transition hover:text-neon-100 hover:ring-neon-200/45"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
          <a
            href="https://www.youtube.com/@FIKFAIR-2026"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#090412]/70 px-3 py-2 text-xs font-semibold text-zinc-200 ring-1 ring-neon-300/20 transition hover:text-neon-100 hover:ring-neon-200/45"
          >
            <Youtube className="h-4 w-4" />
            YouTube
          </a>
        </div>
      </Container>
    </footer>
  )
}
