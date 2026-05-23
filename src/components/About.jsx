import { motion } from 'framer-motion'
import { Cpu, Globe2, Users } from 'lucide-react'
import Container from './ui/Container.jsx'
import GlowCard from './ui/GlowCard.jsx'

const features = [
  {
    icon: Users,
    title: 'Built for collaboration',
    desc: 'Meet other passionate students, creators, and problem solvers across Indonesia.',
  },
  {
    icon: Cpu,
    title: 'Innovation-first',
    desc: 'Craft solutions with modern tooling, strong UX, and impactful storytelling.',
  },
  {
    icon: Globe2,
    title: 'Real-world relevance',
    desc: 'Case-driven challenges aligned with current tech and industry needs.',
  },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function About() {
  return (
    <section id="about" className="relative -mt-16 scroll-mt-24 overflow-hidden pb-20 pt-12 sm:-mt-20 sm:pb-24 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#04020a] via-[#080313]/80 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-neon-400/10 blur-3xl" />

      <Container>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.28 }}
          className="relative"
        >
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
            <motion.div variants={itemVariants}>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-200/95">ABOUT</p>
              <h2 className="mt-4 text-balance text-3xl font-black uppercase leading-tight text-zinc-50 sm:text-4xl lg:text-5xl">
                <span className="metal-text">Official teaser energy, now on the website</span>
              </h2>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-lg bg-[#090412]/54 p-5 ring-1 ring-neon-300/16 backdrop-blur"
            >
              <p className="text-base leading-relaxed text-zinc-300">
                FIK FAIR 2026 is an annual event organized by the Student Executive Board of the Faculty of Computer
                Science, UPN "Veteran" Jakarta. The event features academic and non-academic competitions, social
                activities, and engaging programs designed to encourage collaboration, creativity, and student
                participation across Indonesia.
              </p>
            </motion.div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map((f, idx) => (
              <motion.div key={f.title} variants={itemVariants}>
                <GlowCard className="h-full min-h-[188px]">
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-neon-200/55 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-neon-100/20 to-neon-600/14 ring-1 ring-neon-200/30">
                        <f.icon className="h-5 w-5 text-neon-100" />
                      </div>
                      <span className="text-xs font-black text-neon-200/35">0{idx + 1}</span>
                    </div>
                    <div className="mt-5">
                      <h3 className="text-base font-black uppercase text-zinc-50">{f.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{f.desc}</p>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
