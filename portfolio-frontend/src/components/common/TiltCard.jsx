import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Subtle perspective tilt that responds to the cursor position over the card.
// Includes a soft inner shine that follows the cursor.
// Disabled on touch / reduced-motion / non-fine-pointer devices.

export default function TiltCard({ children, className = '', maxTilt = 6 }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [shine, setShine] = useState({ x: 50, y: 50, on: false })

  const onMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      x: (py - 0.5) * -maxTilt * 2,
      y: (px - 0.5) * maxTilt * 2,
    })
    setShine({ x: px * 100, y: py * 100, on: true })
  }

  const reset = () => {
    setTilt({ x: 0, y: 0 })
    setShine((s) => ({ ...s, on: false }))
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 18, mass: 0.5 }}
      className={`relative ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: shine.on ? 1 : 0,
          background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(0,217,255,0.08), transparent 45%)`,
        }}
      />
    </motion.div>
  )
}
