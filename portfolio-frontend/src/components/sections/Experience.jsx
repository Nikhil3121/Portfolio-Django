import { motion } from 'framer-motion'
import { experience } from '../../data/experience'
import SectionHeader from '../common/SectionHeader'

export default function Experience() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've"
          accent="worked"
          description="One real internship so far. Every line below is verifiable."
        />

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
          <div className="space-y-8">
            {experience.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative md:pl-10"
              >
                <div className="hidden md:block absolute left-0 top-7 w-3 h-3 rounded-full bg-cyber-dark border-2 border-cyber-cyan -translate-x-1/2" />

                <div className="glass-card rounded-xl p-6 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{job.role}</h3>
                      <p className="text-sm font-mono text-cyber-cyan/85 mt-0.5">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-mono text-white/40">{job.duration}</span>
                      <span className="text-[10px] font-mono text-white/35 uppercase tracking-widest">{job.type}</span>
                    </div>
                  </div>

                  <p className="text-sm text-white/55 leading-relaxed mb-4">{job.description}</p>

                  <ul className="space-y-2 mb-5">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-cyber-cyan/70 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <span key={t} className="tag text-[10px] text-white/45">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
