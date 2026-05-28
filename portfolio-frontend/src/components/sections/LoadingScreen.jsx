import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../../data/profile'

const LINES = [
  'INITIALIZING',
  'LOADING PROFILE',
  'FETCHING PROJECTS',
  'READY',
]

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id)
          return 100
        }
        return Math.min(100, p + Math.random() * 7 + 3)
      })
    }, 60)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const mapped = Math.floor((progress / 100) * LINES.length)
    setLineIndex(Math.min(mapped, LINES.length - 1))
  }, [progress])

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-cyber-dark flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <div className="font-display text-5xl md:text-6xl font-bold tracking-tight text-white">
          {profile.shortName}<span className="text-cyber-cyan">.</span>
        </div>
        <p className="text-[11px] font-mono tracking-[0.3em] text-white/35 mt-3 uppercase">
          {profile.title}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-[300px] md:w-[400px]"
      >
        <div className="font-mono text-[10px] tracking-[0.2em] text-white/40 mb-3 h-4">
          <AnimatePresence mode="wait">
            <motion.span
              key={lineIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {LINES[lineIndex]}…
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="h-px bg-white/8 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-cyber-cyan"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.15 }}
          />
        </div>

        <div className="flex justify-between text-[10px] font-mono mt-2 text-white/30">
          <span>{Math.floor(progress)}%</span>
          <span>{progress >= 100 ? 'READY' : 'LOADING'}</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
