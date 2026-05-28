import { useScroll, motion, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: '0%',
        background: 'linear-gradient(90deg, #00D9FF, #7B2FFF, #FF2D78)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 9997,
      }}
    />
  )
}
