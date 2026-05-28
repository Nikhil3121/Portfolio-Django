import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import TiltCard from './TiltCard'

// Hero right-side portrait. Looks for /me.jpg first; gracefully falls back
// to a stylized initial-card if the photo isn't there.
//
// To set your photo:
//   1. Drop your photo into portfolio-frontend/public/me.jpg
//   2. Square or 4:5 portrait crop works best
//   3. ~600-1000px wide is plenty (the frame caps it)

function Placeholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[78%] h-[78%] rounded-full border border-cyber-cyan/15"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[58%] h-[58%] rounded-full border border-cyber-cyan/25 border-dashed"
      />
      <div className="absolute w-[42%] h-[42%] rounded-full bg-cyber-cyan/8 blur-sm" />

      <div className="relative font-display text-[7rem] font-bold leading-none tracking-tight"
        style={{
          background: 'linear-gradient(135deg, #00D9FF 0%, #00D9FF 50%, #ffffff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {profile.shortName.charAt(0)}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-[0.25em] text-white/30 uppercase">
        {profile.shortName}
      </div>
    </div>
  )
}

export default function HeroPortrait() {
  const [imageOk, setImageOk] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-[340px] mx-auto"
    >
      {/* Big soft cyan halo behind everything */}
      <motion.div
        animate={{ opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-10 bg-cyber-cyan/15 blur-[80px] rounded-full pointer-events-none"
      />

      {/* Floating accent corner brackets */}
      <div className="absolute -top-3 -left-3 w-5 h-5 border-l border-t border-cyber-cyan/50" />
      <div className="absolute -top-3 -right-3 w-5 h-5 border-r border-t border-cyber-cyan/50" />
      <div className="absolute -bottom-3 -left-3 w-5 h-5 border-l border-b border-cyber-cyan/50" />
      <div className="absolute -bottom-3 -right-3 w-5 h-5 border-r border-b border-cyber-cyan/50" />

      {/* Frame */}
      <TiltCard maxTilt={7} className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-cyber-card">
        {imageOk ? (
          <>
            <img
              src="/me.jpg"
              alt={profile.fullName}
              onError={() => setImageOk(false)}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                // Bias toward the upper portion so the face stays centered
                // when a tall portrait is cropped into the 4:5 frame.
                objectPosition: '50% 22%',
                filter: 'contrast(1.05) saturate(0.88) brightness(0.96)',
              }}
            />
            {/* Subtle cyan duotone wash — adds brand tint without recoloring skin */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-cyan/10 via-transparent to-cyber-dark/50 mix-blend-overlay pointer-events-none" />
            {/* Vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 55%, rgba(5,5,16,0.55) 100%)',
              }}
            />
          </>
        ) : (
          <Placeholder />
        )}

        {/* Top fade for legibility of corner labels */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

        {/* Bottom fade for status badge */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

        {/* Premium grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Top-right meta */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded bg-black/40 backdrop-blur-sm border border-white/10">
          <span className="w-1 h-1 rounded-full bg-cyber-cyan animate-pulse" />
          <span className="text-[9px] font-mono tracking-widest text-white/80">LIVE</span>
        </div>

        {/* Top-left version */}
        <div className="absolute top-3 left-3 text-[9px] font-mono tracking-widest text-white/45">
          v2.0
        </div>

        {/* Bottom: name + role + available */}
        <div className="absolute bottom-4 inset-x-4 z-10">
          <div className="font-display text-sm font-bold text-white tracking-tight">
            {profile.fullName}
          </div>
          <div className="text-[10px] font-mono text-white/55 mt-0.5">
            {profile.title} · {profile.location}
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
            </span>
            <span className="text-[9px] font-mono tracking-widest text-green-400/90 uppercase">
              Available for hire
            </span>
          </div>
        </div>
      </TiltCard>

      {/* Floating side label */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4 }}
        className="absolute -left-3 top-1/2 -translate-y-1/2 -translate-x-full pr-3 hidden xl:block"
      >
        <div className="rotate-180 text-[10px] font-mono tracking-[0.3em] text-white/25 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          @{profile.social.github.handle}
        </div>
      </motion.div>
    </motion.div>
  )
}
