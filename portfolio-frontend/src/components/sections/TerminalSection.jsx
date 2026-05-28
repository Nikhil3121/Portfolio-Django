import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import useStore from '../../store/useStore'
import SectionHeader from '../common/SectionHeader'

export default function TerminalSection() {
  const { setTerminalOpen } = useStore()

  const lines = [
    { cmd: 'whoami', output: `${profile.fullName} — ${profile.title}` },
    { cmd: 'pwd', output: profile.location },
    {
      cmd: 'cat current-status.txt',
      output: profile.available
        ? 'AVAILABLE — open to internships, full-time and freelance work.'
        : 'Currently focused on existing commitments.',
    },
    {
      cmd: 'ls skills/',
      output: 'Python  Django  DRF  React  PostgreSQL  Tailwind  Git',
    },
    {
      cmd: 'echo $EMAIL',
      output: profile.email,
    },
  ]

  return (
    <section id="terminal" className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Console"
          title="Interactive"
          accent="terminal"
          description="A quick console view of who I am. Open the full terminal for live commands."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl overflow-hidden max-w-3xl"
        >
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <span className="text-[11px] font-mono tracking-[0.25em] text-white/35">
              ~ / nikhil
            </span>
            <span className="text-[10px] font-mono text-cyber-cyan/60">ONLINE</span>
          </div>

          <div className="p-6 md:p-7 font-mono text-sm bg-[#050816]/85">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="mb-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-cyber-cyan/85">nikhil@portfolio</span>
                  <span className="text-white/25">:</span>
                  <span className="text-white/55">~</span>
                  <span className="text-white/25">$</span>
                  <span className="text-white/85">{line.cmd}</span>
                </div>
                <div className="pl-4 mt-1.5 text-white/55">{line.output}</div>
              </motion.div>
            ))}

            <div className="flex items-center gap-2 mt-2">
              <span className="text-cyber-cyan/85">nikhil@portfolio</span>
              <span className="text-white/25">:</span>
              <span className="text-white/55">~</span>
              <span className="text-white/25">$</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-cyber-cyan/80 rounded-sm"
              />
            </div>
          </div>

          <div className="px-6 pb-6 pt-2 bg-[#050816]/85">
            <button
              onClick={() => setTerminalOpen(true)}
              className="w-full py-2.5 rounded border border-cyber-cyan/25 bg-cyber-cyan/5 text-[11px] font-mono tracking-[0.2em] text-cyber-cyan/85 hover:bg-cyber-cyan/10 hover:border-cyber-cyan/50 transition-colors"
            >
              OPEN FULL TERMINAL →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
