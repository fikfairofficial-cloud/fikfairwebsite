import { motion } from 'framer-motion'
import { CalendarCheck2, Flag, Medal, Rocket } from 'lucide-react'
import Container from './ui/Container.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const steps = [
  {
    title: 'Registration',
    icon: CalendarCheck2,
    desc: 'Open registration and onboarding. Choose your track and submit required documents.',
    time: 'Phase 1',
  },
  {
    title: 'Preliminary Round',
    icon: Rocket,
    desc: 'Kickoff tasks, briefing, and preliminary submissions with feedback checkpoints.',
    time: 'Phase 2',
  },
  {
    title: 'Final Round',
    icon: Flag,
    desc: 'Top teams battle it out with final presentations and live judging session.',
    time: 'Phase 3',
  },
  {
    title: 'Awarding Ceremony',
    icon: Medal,
    desc: 'Celebrate winners, share highlights, and connect with the community.',
    time: 'Phase 4',
  },
]

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="TIMELINE"
          title="Your path from teaser to trophy"
          subtitle="A simple schedule overview with a clean purple stage treatment for each competition phase."
        />

        <div className="mx-auto max-w-3xl">
          <div className="relative">
            <div className="pointer-events-none absolute left-6 top-0 h-full w-px bg-neon-300/25 sm:left-7" />

            <div className="space-y-4">
              {steps.map((s, idx) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="relative rounded-lg bg-[#090412]/70 p-5 ring-1 ring-neon-300/20"
                >
                  <div className="absolute left-3 top-6 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neon-300/15 ring-1 ring-neon-200/30 sm:left-4">
                    <s.icon className="h-4 w-4 text-neon-100" />
                  </div>

                  <div className="pl-14 sm:pl-16">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-base font-black uppercase text-zinc-50">{s.title}</h3>
                      <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-neon-100 ring-1 ring-neon-300/25">
                        {s.time}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
