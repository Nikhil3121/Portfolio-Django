import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { profile } from '../../data/profile'
import { githubApi } from '../../utils/api'
import { GitHubIcon } from '../common/SocialIcons'
import SectionHeader from '../common/SectionHeader'

function StatCard({ label, value, sub, index, loading }) {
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
          <CountUp end={value} duration={1.6} separator="," />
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              loading={loading}
              label="Public repos"
              value={stats?.public_repos}
              sub="Open source work"
              index={0}
            />
            <StatCard
              loading={loading}
              label="Followers"
              value={stats?.followers}
              sub="On GitHub"
              index={1}
            />
            <StatCard
              loading={loading}
              label="Following"
              value={stats?.following}
              sub="Devs I track"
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
              View full activity & repositories →
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
