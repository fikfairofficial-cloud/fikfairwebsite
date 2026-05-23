import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo-nav.png'
import Container from './ui/Container.jsx'
import NeonButton from './ui/NeonButton.jsx'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Competition', href: '#competitions' },
  { label: 'Events', href: '#events' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

function scrollToHash(href) {
  const id = href?.startsWith('#') ? href.slice(1) : href
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 bg-[#05020b]/85 shadow-[0_10px_36px_rgba(0,0,0,0.28),0_0_34px_rgba(135,72,232,0.18)] ring-1 ring-neon-300/15 backdrop-blur transition"
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            scrollToHash('#home')
          }}
          className="flex items-center font-black tracking-normal text-zinc-50"
        >
          <img
            src={logo}
            alt="FIKFAIR"
            className="h-12 w-auto object-contain drop-shadow-[0_0_14px_rgba(201,157,255,0.35)] sm:h-14"
          />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash(item.href)
              }}
              className="text-sm font-semibold text-zinc-300 transition hover:text-neon-100"
            >
              {item.label}
            </a>
          ))}
          <NeonButton
            as="a"
            href="https://linktr.ee/FIKFAIR2026"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2"
          >
            Register
          </NeonButton>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-200 ring-1 ring-neon-300/25 transition hover:text-neon-100 hover:ring-neon-200/50 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="md:hidden">
          <Container className="pb-4">
            <div className="rounded-lg bg-[#05020b]/90 p-3 ring-1 ring-neon-300/20 backdrop-blur">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    scrollToHash(item.href)
                  }}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-neon-400/10 hover:text-neon-100"
                >
                  {item.label}
                </a>
              ))}
              <div className="p-2">
                <NeonButton
                  as="a"
                  href="https://linktr.ee/FIKFAIR2026"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  Register Now
                </NeonButton>
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
