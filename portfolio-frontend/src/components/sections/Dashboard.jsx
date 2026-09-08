import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import CountUp from 'react-countup'
import { profile } from '../../data/profile'
import { githubApi } from '../../utils/api'
import { GitHubIcon } from '../common/SocialIcons'
import SectionHeader from '../common/SectionHeader'

// Brand colours for the language bar. Anything unlisted falls back to grey
// rather than picking a random colour, so the bar stays readable.
const LANG_COLORS = {
  JavaScript: '#F1E05A',
  TypeScript: '#3178C6',
  Python: '#3572A5',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Java: '#B07219',
  'C++': '#F34B7D',
  Shell: '#89E051',
}

function langColor(name) {
  return LANG_COLORS[name] || '#8B8B9E'
}

function relativeTime(iso) {
  if (!iso) return null
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

function StatCard({ label, value, sub, index, loading }) {
  // CountUp paints its start value (0) until requestAnimationFrame drives it.
  // rAF is paused in background tabs and skipped under reduced-motion, so the
  // count-up is treated as decoration: when it can't run, render the real
  // number directly rather than leaving a permanent 0 on screen.
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="font-display text-2xl font-bold text-cyber-cyan mb-1.5">
        {loading ? (
          <span className="inline-block w-12 h-6 bg-white/5 rounded animate-pulse" />
        ) : typeof value === 'number' ? (
          reduceMotion ? (
            value.toLocaleString()
          ) : (
            <CountUp end={value} duration={1.6} separator="," enableScrollSpy scrollSpyOnce />
          )
        ) : (
          value
        )}
      </div>
      <div className="text-xs font-medium text-white/70">{label}</div>
      {sub && <div className="text-[10px] font-mono text-white/30 mt-0.5">{sub}</div>}
    </motion.div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    githubApi
      .getStats()
      .then(({ data }) => !cancelled && setStats(data))
      .catch(() => !cancelled && setError(true))
    return () => { cancelled = true }
  }, [])

  const loading = !stats && !error
  const languages = stats?.languages || []
  const recent = stats?.recent_repos || []

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Activity"
          title="GitHub"
          accent="snapshot"
          description={
            error
              ? 'Live stats are temporarily unavailable. Visit my GitHub profile directly for the latest.'
              : 'Live data from my real GitHub profile. Updates hourly.'
          }
        />

        {!error && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard
                loading={loading}
                label="Public repos"
                value={stats?.public_repos}
                sub="Shipped and open"
                index={0}
              />
              <StatCard
                loading={loading}
                label="Active this year"
                value={stats?.active_last_year}
                sub="Pushed in last 12mo"
                index={1}
              />
              <StatCard
                loading={loading}
                label="Languages"
                value={languages.length || undefined}
                sub="Across all repos"
                index={2}
              />
              <StatCard
                loading={loading}
                label="Account age"
                value={stats?.account_age_years ? `${stats.account_age_years}y` : '—'}
                sub="Years on GitHub"
                index={3}
              />
            </div>

            {languages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-5 mb-6"
              >
                <div className="text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase mb-3">
                  Language mix
                </div>

                <div className="flex h-2 rounded-full overflow-hidden mb-3.5 bg-white/5">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.percent}%`, background: langColor(lang.name) }}
                      title={`${lang.name} — ${lang.percent}%`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: langColor(lang.name) }}
                      />
                      <span className="text-xs text-white/70">{lang.name}</span>
                      <span className="text-[10px] font-mono text-white/30">{lang.percent}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {recent.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card rounded-xl p-5 mb-6"
              >
                <div className="text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase mb-3">
                  Recently pushed
                </div>
                <ul className="divide-y divide-white/5">
                  {recent.map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 py-2.5 group"
                      >
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: langColor(repo.language) }}
                        />
                        <span className="font-mono text-xs text-white/80 group-hover:text-cyber-cyan transition-colors truncate">
                          {repo.name}
                        </span>
                        {repo.language && (
                          <span className="text-[10px] font-mono text-white/30 hidden sm:inline flex-shrink-0">
                            {repo.language}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-white/25 ml-auto flex-shrink-0">
                          {relativeTime(repo.pushed_at)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </>
        )}

        <motion.a
          href={profile.social.github.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-3 glass-card rounded-xl px-5 py-3 hover:border-cyber-cyan/30 transition-colors"
        >
          <GitHubIcon className="w-5 h-5 text-white/70" />
          <div>
            <div className="text-sm font-mono text-white/80">
              github.com/{profile.social.github.handle}
            </div>
            <div className="text-[10px] font-mono text-white/35">
              View full activity &amp; repositories →
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
