import { useCallback, useEffect, useState, memo } from 'react'
import Particles from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

const ParticleBackground = memo(function ParticleBackground() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (min-width: 768px)').matches
    setEnabled(!reduced && fine)
  }, [])

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  if (!enabled) return null

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="fixed inset-0 z-0 pointer-events-none"
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
          },
          modes: {
            repulse: { distance: 70, duration: 0.4 },
          },
        },
        particles: {
          color: { value: '#00D9FF' },
          links: {
            color: '#00D9FF',
            distance: 140,
            enable: true,
            opacity: 0.06,
            width: 0.5,
          },
          collisions: { enable: false },
          move: {
            enable: true,
            outModes: { default: 'bounce' },
            random: true,
            speed: 0.35,
            straight: false,
          },
          number: {
            density: { enable: true, area: 1000 },
            value: 45,
          },
          opacity: {
            value: { min: 0.08, max: 0.3 },
          },
          shape: { type: 'circle' },
          size: { value: { min: 0.5, max: 1.6 } },
        },
        detectRetina: true,
      }}
    />
  )
})

export default ParticleBackground
