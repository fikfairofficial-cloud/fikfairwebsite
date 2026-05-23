import { motion } from 'framer-motion'

export default function GlowCard({ className = '', children }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative overflow-hidden rounded-lg bg-[#090412]/70 p-6 ring-1 ring-neon-300/25 backdrop-blur ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="h-full w-full bg-[linear-gradient(135deg,rgba(201,157,255,0.18),transparent_45%,rgba(135,72,232,0.16))]" />
      </div>
      <div className="relative">{children}</div>
    </motion.div>
  )
}
