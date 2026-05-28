import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Wraps a button-like element. On hover, it subtly drifts toward the cursor.
// Effect is scoped to fine-pointer (desktop) — touch users get a static button.

export default function MagneticButton({
  children,
  strength = 0.35,
  as: Component = motion.button,
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setPos({ x: (e.clientX - cx) * strength, y: (e.clientY - cy) * strength })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.4 }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
