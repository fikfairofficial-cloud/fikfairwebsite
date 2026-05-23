import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function AccordionItem({ title, children, defaultOpen = false }) {
  const contentId = useId()
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="rounded-lg bg-[#090412]/70 ring-1 ring-neon-300/20">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
        aria-controls={contentId}
      >
        <span className="text-sm font-semibold text-zinc-100">{title}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-neon-200/90 transition ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={contentId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm leading-relaxed text-zinc-300">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
