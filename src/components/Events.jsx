import { motion } from 'framer-motion'
import { BadgeCheck, Flag, HandHeart, HeartPulse, School, Sparkles, Store, Trophy } from 'lucide-react'
import Container from './ui/Container.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const journeyEvents = [
  {
    title: 'Bazaar',
    icon: Store,
    stage: 'Opening Flow',
    desc: 'Area tenant dan aktivitas pengunjung untuk menghidupkan suasana event.',
  },
  {
    title: 'Satu Karasa',
    icon: HeartPulse,
    stage: 'Impact Moment',
    desc: 'Donor darah sebagai aksi nyata untuk membantu sesama dan menumbuhkan kepedulian sosial.',
  },
  {
    title: 'MVP',
    icon: School,
    stage: 'Knowledge Drop',
    desc: 'Ngajar di SMA: berbagi insight, motivasi, dan pengalaman seputar teknologi dan kampus.',
  },
]

const afterEvent = {
  title: 'CSS',
  icon: HandHeart,
  desc: 'Acara amal ke panti dari BEM FIK: berbagi, peduli, dan menyalakan semangat kebaikan.',
}

export default function Events() {
  return (
    <section id="events" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-neon-500/10 blur-3xl" />
      <Container>
        <SectionHeading
          eyebrow="EVENTS"
          title="Event journey"
          subtitle="Rangkaian event pendukung dibuat sebagai alur perjalanan menuju puncak acara dan after event."
        />

        <div className="mx-auto max-w-6xl">
          <div className="relative">
            <div className="pointer-events-none absolute left-5 top-0 h-full w-px bg-gradient-to-b from-neon-300/0 via-neon-200/55 to-neon-300/0 md:left-1/2" />
            <div className="pointer-events-none absolute left-5 top-10 h-24 w-px bg-white/50 blur-sm md:left-1/2" />

            <div className="space-y-6">
              {journeyEvents.map((event, idx) => {
                const alignRight = idx % 2 === 1
                return (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className={`relative grid gap-4 pl-14 md:grid-cols-2 md:pl-0 ${
                      alignRight ? 'md:[&>*:first-child]:col-start-2' : ''
                    }`}
                  >
                    <div className="absolute left-5 top-7 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-neon-100 shadow-[0_0_24px_rgba(201,157,255,0.85)] ring-4 ring-[#090412] md:left-1/2" />

                    <motion.article
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      className="group relative overflow-hidden rounded-lg border border-neon-300/20 bg-[#090412]/72 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur"
                    >
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(201,157,255,0.22),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%)] opacity-70 transition duration-500 group-hover:opacity-100" />
                      <div className="relative flex items-start gap-4">
                        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-neon-100/22 to-neon-600/18 ring-1 ring-neon-200/35">
                          <event.icon className="h-6 w-6 text-neon-100" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-[0.24em] text-neon-200/85">
                              Step {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-300 ring-1 ring-white/10">
                              {event.stage}
                            </span>
                          </div>
                          <h3 className="mt-3 text-2xl font-black uppercase leading-tight text-zinc-50">
                            {event.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-300">{event.desc}</p>
                        </div>
                      </div>
                    </motion.article>
                  </motion.div>
                )
              })}

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="relative pl-14 md:pl-0"
              >
                <div className="absolute left-5 top-8 z-10 h-5 w-5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_32px_rgba(255,255,255,0.7),0_0_70px_rgba(169,112,255,0.6)] ring-4 ring-neon-500/20 md:left-1/2" />
                <motion.article
                  whileHover={{ y: -8, scale: 1.012 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                  className="relative mx-auto overflow-hidden rounded-lg border border-neon-100/50 bg-[linear-gradient(135deg,rgba(201,157,255,0.28),rgba(84,31,150,0.24)_38%,rgba(7,3,14,0.96))] p-6 shadow-[0_0_90px_rgba(135,72,232,0.34)] backdrop-blur md:max-w-3xl"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
                  <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-neon-200/20 blur-3xl" />
                  <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-neon-100/55">
                      <Trophy className="h-8 w-8 text-neon-100" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-neon-100 ring-1 ring-white/15">
                          Finale
                        </span>
                        <Flag className="h-4 w-4 text-neon-100" />
                        <BadgeCheck className="h-4 w-4 text-neon-100" />
                        <Sparkles className="h-4 w-4 text-white" />
                      </div>
                      <h3 className="mt-4 text-3xl font-black uppercase leading-tight text-zinc-50 text-glow">
                        Closing Ceremony
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200">
                        Puncak penutup event: awarding, highlight perjalanan FIKFAIR, dan momen final untuk merayakan
                        seluruh rangkaian acara.
                      </p>
                    </div>
                  </div>
                </motion.article>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="relative pl-14 md:pl-0"
              >
                <div className="absolute left-5 top-7 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-neon-300/75 shadow-[0_0_20px_rgba(201,157,255,0.65)] ring-4 ring-[#090412] md:left-1/2" />
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative ml-0 rounded-lg border border-dashed border-neon-300/30 bg-black/28 p-5 backdrop-blur md:ml-auto md:max-w-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-neon-300/10 ring-1 ring-neon-300/25">
                      <afterEvent.icon className="h-5 w-5 text-neon-200" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-400">After Event</div>
                      <h3 className="mt-2 text-xl font-black uppercase text-zinc-100">{afterEvent.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{afterEvent.desc}</p>
                    </div>
                  </div>
                </motion.article>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
