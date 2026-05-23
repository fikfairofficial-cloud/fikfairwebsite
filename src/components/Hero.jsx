import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import Container from './ui/Container.jsx'
import NeonButton from './ui/NeonButton.jsx'

export default function Hero() {
  const heroRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.58, 1], [1, 0.78, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -76])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.96])
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 72])
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.82, 0.38])

  return (
    <section ref={heroRef} id="home" className="relative min-h-[96dvh] overflow-hidden pt-28 sm:pt-32">
      <motion.div
        style={{ y: backgroundY, opacity: backgroundOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 poster-panel opacity-95" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,2,10,0.08),rgba(4,2,10,0.7)_72%,rgba(4,2,10,1))]" />
        <div className="absolute left-1/2 top-12 hidden h-[420px] w-[1120px] -translate-x-1/2 rounded-[40px] border border-neon-300/10 bg-black/20 shadow-[0_0_120px_rgba(135,72,232,0.22)] md:block" />
        <div className="absolute left-1/2 top-16 hidden h-[360px] w-[960px] -translate-x-1/2 rounded-full bg-neon-400/10 blur-3xl md:block" />
        <motion.div
          animate={{ x: [0, 16, 0], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[10%] top-[28%] h-px w-72 rotate-[-18deg] bg-gradient-to-r from-transparent via-neon-200/70 to-transparent blur-[1px]"
        />
        <motion.div
          animate={{ x: [0, -18, 0], opacity: [0.5, 0.82, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[8%] top-[18%] h-px w-80 rotate-[24deg] bg-gradient-to-r from-transparent via-white/70 to-transparent blur-[1px]"
        />
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[16%] top-[36%]"
        >
          <Star className="h-6 w-6 animate-pulseGlow text-white/80" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[19%] top-[48%]"
        >
          <Star className="h-5 w-5 animate-pulseGlow text-neon-100/90" />
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-[#080313]/78 to-[#04020a]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-12 h-px bg-gradient-to-r from-transparent via-neon-200/35 to-transparent blur-[1px]" />

      <Container className="relative flex min-h-[calc(96dvh-8rem)] items-center pb-28 sm:pb-32">
        <motion.div
          style={{ opacity: contentOpacity, y: contentY, scale: contentScale }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-neon-100 ring-1 ring-neon-300/35 backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-neon-200" />
            Organized by <span className="text-white">BEM FIK UPNVJ</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.76, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-5xl font-black uppercase tracking-normal text-zinc-50 sm:text-7xl lg:text-8xl"
          >
            <motion.span
              animate={shouldReduceMotion ? { y: 0 } : { y: [0, -3.5, 0] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: [0.37, 0, 0.63, 1],
              }}
              className="relative inline-block [transform:translate3d(0,0,0)] [will-change:transform]"
            >
              <motion.span
                aria-hidden="true"
                animate={shouldReduceMotion ? { opacity: 0.18 } : { opacity: [0.16, 0.3, 0.16] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="metal-text pointer-events-none absolute inset-0 blur-[6px]"
              >
                FIKFAIR 2026
              </motion.span>
              <span className="metal-text relative">FIKFAIR 2026</span>
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.9 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-3 h-px max-w-xl bg-gradient-to-r from-transparent via-neon-200/80 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-200 sm:text-lg"
          >
            <span className="font-bold text-neon-100 text-glow">IGNITE</span> : Inspiring Growth, Networking,
            Innovation, Technology, and Exploration
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <NeonButton
              as="a"
              href="#competitions"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('competitions')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="w-full sm:w-auto"
            >
              Register Now <ArrowRight className="ml-2 h-4 w-4" />
            </NeonButton>
            <NeonButton
              as="a"
              href="#about"
              variant="secondary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="w-full sm:w-auto"
            >
              Explore Event
            </NeonButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
