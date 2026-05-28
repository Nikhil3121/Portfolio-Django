import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Custom cursor: scoped to fine-pointer devices only. On touch/mobile
// this entire component returns null so the system cursor is preserved.
// Hover detection uses a single delegated listener to avoid the per-element
// MutationObserver leak the previous implementation had.

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const x = useSpring(mouseX, { damping: 25, stiffness: 700, mass: 0.5 })
  const y = useSpring(mouseY, { damping: 25, stiffness: 700, mass: 0.5 })
  const dotX = useSpring(mouseX, { damping: 50, stiffness: 1000, mass: 0.1 })
  const dotY = useSpring(mouseY, { damping: 50, stiffness: 1000, mass: 0.1 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return

    document.body.classList.add('cursor-none')

    const onMove = (e) => {
      mouseX.set(e.clientX - 20)
      mouseY.set(e.clientY - 20)
      setIsVisible(true)
    }
    const onLeave = () => setIsVisible(false)
    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)

    const onOver = (e) => {
      const t = e.target
      if (t.closest && t.closest('a, button, input, textarea, [data-cursor="pointer"]')) {
        setIsHovering(true)
      }
    }
    const onOut = (e) => {
      const t = e.target
      if (t.closest && t.closest('a, button, input, textarea, [data-cursor="pointer"]')) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      document.body.classList.remove('cursor-none')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  const ringSize = isHovering ? 44 : isClicking ? 22 : 36

  return (
    <>
      <motion.div className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference" style={{ x, y }}>
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="rounded-full border-[1.5px] border-cyber-cyan/80"
          style={{ marginLeft: -(ringSize / 2) + 20, marginTop: -(ringSize / 2) + 20 }}
        />
      </motion.div>

      <motion.div className="fixed top-0 left-0 pointer-events-none z-[9999]" style={{ x: dotX, y: dotY }}>
        <motion.div
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: isClicking ? 0.5 : 1,
          }}
          transition={{ duration: 0.1 }}
          className="w-1.5 h-1.5 rounded-full bg-cyber-cyan"
          style={{ marginLeft: 17, marginTop: 17, boxShadow: '0 0 8px rgba(0,217,255,0.7)' }}
        />
      </motion.div>
    </>
  )
}
