import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram, Mail, Youtube } from 'lucide-react'
import Container from './ui/Container.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const items = [
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@fik.fair',
    href: 'https://instagram.com/fik.fair',
    desc: 'Follow campaign updates and announcements.',
  },
  {
    icon: Instagram,
    label: 'Instagram BEM FIK',
    value: '@bemfikupnvjkt',
    href: 'https://instagram.com/bemfikupnvjkt',
    desc: 'Connect with BEM FIK UPNVJ updates.',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'fikfair.official@gmail.com',
    href: 'mailto:fikfair.official@gmail.com',
    desc: 'For registration, partnership, and official inquiries.',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    value: '@FIKFAIR-2026',
    href: 'https://www.youtube.com/@FIKFAIR-2026',
    desc: 'Watch official event videos and recaps.',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-neon-500/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-neon-200/10 blur-3xl" />
      <Container>
        <SectionHeading
          eyebrow="CONTACT"
          title="Connect with the committee"
          subtitle="Reach the official FIKFAIR channels for registration info, collaboration, and event updates."
        />

        <div className="relative overflow-hidden rounded-lg p-0">
          <div className="pointer-events-none absolute left-1/2 top-0 h-44 w-2/3 -translate-x-1/2 rounded-full bg-neon-400/10 blur-3xl" />

          <div className="relative grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-lg border border-neon-300/45 bg-[linear-gradient(145deg,rgba(201,157,255,0.18),rgba(13,5,27,0.78)_44%,rgba(0,0,0,0.46))] p-6 shadow-[inset_0_0_0_1px_rgba(241,230,255,0.05),0_0_32px_rgba(169,112,255,0.16)]">
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-neon-100/70 to-transparent" />
              <div>
                <div className="inline-flex rounded-full bg-white/8 px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-neon-100 ring-1 ring-white/10">
                  Official Desk
                </div>
                <h3 className="mt-5 text-3xl font-black uppercase leading-tight text-zinc-50 text-glow">
                  Start the conversation
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  Pilih channel yang paling nyaman. Semua akses dibuat ringkas agar peserta, partner, dan media bisa
                  langsung terhubung.
                </p>
              </div>

              <a
                href="mailto:fikfair.official@gmail.com"
                className="relative mt-8 inline-flex items-center justify-center rounded-lg bg-gradient-to-b from-neon-100 via-neon-300 to-neon-600 px-5 py-3 text-sm font-black uppercase tracking-[0.14em] text-zinc-950 shadow-[0_0_34px_rgba(169,112,255,0.35)] transition hover:from-white hover:via-neon-200 hover:to-neon-500"
              >
                Email Us <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((i, idx) => (
                <motion.a
                  key={i.label}
                  href={i.href}
                  target={i.href.startsWith('http') ? '_blank' : undefined}
                  rel={i.href.startsWith('http') ? 'noreferrer' : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22, delay: idx * 0.04 }}
                  className="group relative min-h-[190px] overflow-hidden rounded-lg border border-neon-300/45 bg-[#0a0414]/78 p-5 shadow-[inset_0_0_0_1px_rgba(241,230,255,0.05),0_0_28px_rgba(169,112,255,0.12)] backdrop-blur transition-colors hover:border-neon-100/70"
                >
                  <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-neon-100/70 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-y-5 left-0 w-px bg-gradient-to-b from-transparent via-neon-300/55 to-transparent opacity-70" />
                  <div className="pointer-events-none absolute inset-y-5 right-0 w-px bg-gradient-to-b from-transparent via-neon-500/45 to-transparent opacity-70" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(201,157,255,0.18),transparent_48%,rgba(135,72,232,0.16))] opacity-0 transition duration-500 group-hover:opacity-100" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-neon-100/22 to-neon-600/16 ring-1 ring-neon-200/35">
                          <i.icon className="h-6 w-6 text-neon-100" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon-100" />
                      </div>
                      <div className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-neon-200/85">
                        {i.label}
                      </div>
                      <div className="mt-2 break-words text-base font-black text-zinc-50">{i.value}</div>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{i.desc}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
