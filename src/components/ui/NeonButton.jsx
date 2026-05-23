import { motion } from 'framer-motion'

export default function NeonButton({
  as: As = 'button',
  href,
  onClick,
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#04020a]'

  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-b from-neon-200 via-neon-300 to-neon-600 text-zinc-950 shadow-[0_0_34px_rgba(169,112,255,0.42)] hover:from-white hover:via-neon-200 hover:to-neon-500'
      : 'bg-[#090412]/70 text-neon-100 ring-1 ring-neon-300/35 hover:bg-[#120722] hover:ring-neon-200/70'

  return (
    <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <As
        href={href}
        onClick={onClick}
        className={`${base} ${styles} neon-ring ${className}`}
        {...rest}
      >
        {children}
      </As>
    </motion.div>
  )
}
