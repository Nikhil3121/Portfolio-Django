import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import SectionHeader from '../common/SectionHeader'

const TRAITS = [
  { label: 'Backend-first thinking' },
  { label: 'API-driven architecture' },
  { label: 'Clean React patterns' },
  { label: 'Real database work' },
  { label: 'Mobile-aware UI' },
]

export default function About() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="About"
          title="Who"
          accent="I am"
          description="A quick look at where I'm coming from and what I'm working on."
        />

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <div className="space-y-5">
            {profile.shortBio.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-white/65 leading-relaxed"
              >
                {p}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 pt-4"
            >
              {TRAITS.map((t) => (
                <span key={t.label} className="tag">{t.label}</span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center gap-4 mb-5">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center font-display text-xl font-bold text-cyber-dark"
                style={{ background: '#00D9FF' }}
              >
                {profile.shortName.charAt(0)}
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">{profile.fullName}</h3>
                <p className="text-xs font-mono text-cyber-cyan/70">@{profile.social.github.handle}</p>
              </div>
            </div>

            <div className="rounded-lg bg-white/[0.03] border border-white/5 p-4 font-mono text-xs">
              <div className="flex items-center gap-2 mb-3">
                {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
                <span className="ml-2 text-white/25 text-[10px]">about.json</span>
              </div>
              <pre className="text-[11px] leading-relaxed whitespace-pre-wrap text-white/70">
{`{
  "name":     "${profile.fullName}",
  "role":     "${profile.title}",
  "location": "${profile.location}",
  "studying": "MCA (in progress)",
  "stack":    ["Django", "React"],
  "open_to":  "internships, FTE, freelance"
}`}
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
