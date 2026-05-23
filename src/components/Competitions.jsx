import { motion } from 'framer-motion'
import { Brain, Gamepad2 } from 'lucide-react'
import Container from './ui/Container.jsx'
import GlowCard from './ui/GlowCard.jsx'
import NeonButton from './ui/NeonButton.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

function SoccerBallIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m12 7 3.8 2.8-1.4 4.5H9.6L8.2 9.8 12 7Z" />
      <path d="m12 7-.8-3.8" />
      <path d="m15.8 9.8 3.5-1.1" />
      <path d="m14.4 14.3 2.2 3.1" />
      <path d="M9.6 14.3 7.4 17.4" />
      <path d="M8.2 9.8 4.7 8.7" />
    </svg>
  )
}

const competitions = [
  {
    title: 'Mobile Legends',
    icon: Gamepad2,
    desc: 'Kompetisi e-sports 5v5. Taktik, komunikasi, dan eksekusi jadi kunci kemenangan.',
    href: 'https://bit.ly/RegistMLBB-FIKFAIR',
  },
  {
    title: 'Futsal',
    icon: SoccerBallIcon,
    desc: 'Turnamen futsal dengan sportivitas tinggi dan atmosfer kompetitif antar tim.',
    href: 'https://bit.ly/PendaftaranFutsalFikFair2026',
  },
  {
    title: 'Karya Tulis Ilmiah',
    icon: Brain,
    desc: 'Rancang karya tulis yang kuat: problem, metode, analisis, dan insight yang relevan.',
    href: 'http://bit.ly/Pendaftaran-LKTI-FIKFAIR2026',
  },
]

export default function Competitions() {
  return (
    <section id="competitions" className="relative py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="COMPETITIONS"
          title="Competition tracks open now"
          subtitle="Pilih track, siapin tim, dan masuk ke atmosfer kompetisi gelap-ungu seperti campaign FIKFAIR."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {competitions.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
            >
              <GlowCard className="flex h-full min-h-[330px] flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-neon-300/15 ring-1 ring-neon-200/30">
                      <c.icon className="h-6 w-6 text-neon-100" />
                    </div>
                    <span className="rounded-full bg-neon-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-neon-100 ring-1 ring-neon-300/25">
                      Open
                    </span>
                  </div>

                  <div className="mt-7">
                    <div className="text-xs font-bold uppercase tracking-[0.28em] text-neon-200/80">
                      Track {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h3 className="mt-2 text-2xl font-black uppercase leading-tight text-zinc-50 text-glow">
                      {c.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">{c.desc}</p>
                  </div>
                </div>

                <NeonButton
                  as="a"
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 w-full"
                >
                  Register
                </NeonButton>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
