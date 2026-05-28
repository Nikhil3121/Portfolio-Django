import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollAnimation'

export default function SectionHeader({ eyebrow, title, accent, description }) {
  const { ref, inView } = useScrollReveal(0.2)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mb-14"
    >
      {eyebrow && (
        <p className="text-[11px] font-mono tracking-[0.3em] text-cyber-cyan/70 uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
        {title} {accent && <span className="text-cyber-cyan">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-white/55 text-sm md:text-[15px] leading-relaxed">
          {description}
        </p>
      )}
      <div className="mt-5 h-px w-16 bg-cyber-cyan/40" />
    </motion.div>
  )
}
