import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { GitHubIcon } from '../components/common/SocialIcons'
import Tile, { Arrow, ArrowUpRight } from '../components/site/Tile'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export default function ProjectDetails() {
  const { id: slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useDocumentTitle(project ? project.title : 'Project not found')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <main className="page min-h-[60vh] flex flex-col justify-center py-24">
        <p className="label">404</p>
        <h1 className="font-display text-5xl tracking-[-0.02em] mt-4">That project isn't on the menu.</h1>
        <Link to="/#work" className="btn btn-primary mt-8 self-start">See all work</Link>
      </main>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const story = (project.long_description || project.description || '').split(/\n\n+/)
  const metrics = project.metrics || []
  const features = project.features || []
  const tech = project.tech_stack || []

  return (
    <main className="page pt-3">
      <Link to="/#work" className="inline-flex items-center gap-2 text-ink-soft hover:text-ink py-3 mb-3">
        <Arrow className="w-4 h-4 rotate-180" /> All work
      </Link>

      <div className="bento">
        <Tile tone="paper" className="p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10 md:col-span-6 lg:col-span-8">
          <div>
            <p className="label">{project.kind}</p>
            <h1 className="font-display font-medium text-[clamp(2.8rem,6vw,5.5rem)] leading-[1] tracking-[-0.03em] mt-5">
              {project.title}
            </h1>
            <p className="font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-snug text-ink-soft mt-5 max-w-[32ch]">
              {project.headline}
            </p>
          </div>
          {(project.demo_url || project.github_url) && (
            <div className="flex flex-wrap gap-3">
              {project.demo_url && (
                <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Visit {hostOf(project.demo_url)} <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <GitHubIcon className="w-4 h-4" /> Source on GitHub
                </a>
              )}
            </div>
          )}
        </Tile>

        <Tile tone="ink" delay={0.06} className="p-7 sm:p-10 md:col-span-6 lg:col-span-4">
          <p className="label">At a glance</p>
          <p className="text-ink-onDark leading-relaxed mt-4">{project.summary}</p>
          {metrics.length > 0 && (
            <ul className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {metrics.map((m) => (
                <li key={m} className="py-3 font-display text-xl">{m}</li>
              ))}
            </ul>
          )}
        </Tile>

        {project.image && (
          <Tile tone="sand" className="p-3 sm:p-4 md:col-span-6 lg:col-span-12">
            <img src={project.image} alt={`${project.title} screenshot`} className="w-full h-auto rounded-xl block" />
          </Tile>
        )}

        <Tile tone="paper" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8">
          <p className="label">The story</p>
          <div className="mt-6 grid gap-5 text-[17px] leading-relaxed text-ink-soft max-w-[68ch]">
            {story.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>
        </Tile>

        {tech.length > 0 && (
          <Tile tone="sand" className="p-7 sm:p-10 md:col-span-6 lg:col-span-4">
            <p className="label">Built with</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tech.map((t) => (
                <span key={t} className="chip text-ink">{t}</span>
              ))}
            </div>
          </Tile>
        )}

        {features.length > 0 && (
          <Tile tone="paper" className="p-7 sm:p-10 md:col-span-6 lg:col-span-12">
            <p className="label">What's inside</p>
            <ul className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-ink-soft leading-relaxed">
                  <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-spice shrink-0" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Tile>
        )}

        {next && next.slug !== project.slug && (
          <Tile
            to={`/projects/${next.slug}`}
            tone="ink"
            className="group p-7 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 md:col-span-6 lg:col-span-12"
          >
            <div>
              <p className="label">Next project</p>
              <p className="font-display text-3xl md:text-4xl mt-3">{next.title}</p>
              <p className="text-ink-onDark mt-2">{next.headline}</p>
            </div>
            <Arrow className="w-8 h-8 transition-transform group-hover:translate-x-1.5" />
          </Tile>
        )}
      </div>
    </main>
  )
}
