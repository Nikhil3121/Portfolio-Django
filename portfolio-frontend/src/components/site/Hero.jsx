import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { hero } from '../../data/brand'
import { fetchGitHubStats } from '../../utils/github'
import { GitHubIcon } from '../common/SocialIcons'
import Tile, { Arrow, ArrowUpRight } from './Tile'

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`
  const months = Math.floor(days / 30)
  return months === 1 ? 'a month ago' : `${months} months ago`
}

function GitHubTile() {
  const [stats, setStats] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    fetchGitHubStats(ctrl.signal)
      .then(setStats)
      .catch((err) => { if (err.name !== 'AbortError') setFailed(true) })
    return () => ctrl.abort()
  }, [])

  const last = stats?.recent_repos?.[0]

  return (
    <Tile
      href={profile.social.github.url}
      tone="paper"
      delay={0.2}
      className="group p-6 flex flex-col justify-between gap-6 min-h-[150px]"
      style={{ gridArea: 'gh' }}
      aria-label="My GitHub profile"
    >
      <div className="flex items-center justify-between">
        <span className="label flex items-center gap-2">
          <GitHubIcon className="w-4 h-4" /> GitHub
        </span>
        <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      {stats ? (
        <div>
          <p className="font-display text-3xl leading-none">{stats.public_repos} public repos</p>
          {last && (
            <p className="text-ink-muted text-sm mt-2">
              Last push: {last.name}, {timeAgo(last.pushed_at)}
            </p>
          )}
        </div>
      ) : (
        <p className="text-ink-muted text-[15px]">
          {failed ? `github.com/${profile.social.github.handle}` : 'Checking GitHub…'}
        </p>
      )}
    </Tile>
  )
}

export default function Hero() {
  return (
    <div className="bento bento-hero">
      <Tile tone="paper" className="p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10" style={{ gridArea: 'intro' }}>
        <div>
          <p className="label">{hero.eyebrow}</p>
          <h1 className="font-display font-medium text-[clamp(2.6rem,5.2vw,5.4rem)] leading-[1.02] tracking-[-0.025em] mt-6 max-w-[13ch]">
            {hero.headline}
          </h1>
        </div>
        <div>
          <p className="text-ink-soft text-[17px] md:text-lg leading-relaxed max-w-[54ch]">{hero.intro}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/#work" className="btn btn-primary">
              See the work <Arrow className="w-4 h-4" />
            </Link>
            <Link to="/#contact" className="btn btn-ghost">Say hello</Link>
            <a href={profile.resumeUrl} download className="btn btn-ghost">Resume</a>
          </div>
        </div>
      </Tile>

      <Tile tone="ink" delay={0.08} className="aspect-[4/5] md:aspect-auto md:min-h-[460px]" style={{ gridArea: 'photo' }}>
        <img
          src="/me.jpg"
          alt="Nikhil Kumar in a navy suit, arms crossed"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '50% 22%' }}
        />
        <div className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-black/70 to-transparent text-white">
          <p className="font-display text-xl">{profile.fullName}</p>
          <p className="text-sm text-white/80 mt-0.5">{profile.location}</p>
        </div>
      </Tile>

      <Tile
        to="/#contact"
        tone="spice"
        delay={0.12}
        className="group p-6 flex flex-col justify-between gap-6"
        style={{ gridArea: 'open' }}
      >
        <span className="label flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white" /> Open to work
        </span>
        <div>
          <p className="text-[17px] leading-snug font-medium">{profile.availabilityText}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm">
            Let's talk <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </p>
        </div>
      </Tile>

      <Tile tone="sand" delay={0.16} className="p-6 flex flex-col justify-between gap-6" style={{ gridArea: 'now' }}>
        <span className="label">Now</span>
        <p className="text-[17px] leading-snug">{hero.now}</p>
      </Tile>

      <Tile
        to={`/projects/${hero.latest.slug}`}
        tone="ink"
        delay={0.2}
        className="group p-6 flex flex-col justify-between gap-6 min-h-[150px]"
        style={{ gridArea: 'latest' }}
      >
        <div className="flex items-center justify-between">
          <span className="label">Latest work</span>
          <Arrow className="transition-transform group-hover:translate-x-1" />
        </div>
        <p className="font-display text-xl md:text-2xl leading-snug max-w-[30ch]">{hero.latest.text}</p>
      </Tile>

      <GitHubTile />

      <Tile tone="paper" delay={0.24} className="p-6 flex flex-col justify-between gap-6" style={{ gridArea: 'since' }}>
        <span className="label">Building since</span>
        <p className="font-display text-5xl leading-none">{hero.since}</p>
      </Tile>
    </div>
  )
}
