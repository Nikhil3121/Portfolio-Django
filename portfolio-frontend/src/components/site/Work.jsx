import { projects } from '../../data/projects'
import Tile, { Arrow, ArrowUpRight } from './Tile'
import SectionHead from './SectionHead'

// Where each project sits in the grid. Projects not listed here get a
// standard third-width tile, so adding one to projects.js just works.
const LAYOUT = {
  retailos: { tone: 'ink', span: 'md:col-span-6 lg:col-span-7', big: true },
  'retail-cognitive-os': { tone: 'sand', span: 'md:col-span-6 lg:col-span-5', big: true },
  'bmb-enterprises': { tone: 'spice', span: 'md:col-span-3 lg:col-span-4' },
  'desvisa-it-solutions': { tone: 'sand', span: 'md:col-span-3 lg:col-span-4' },
  lifthire: { tone: 'paper', span: 'md:col-span-6 lg:col-span-4' },
  'z-nids': { tone: 'ink', span: 'md:col-span-6 lg:col-span-6', big: true },
  desvisa: { tone: 'sand', span: 'md:col-span-6 lg:col-span-6', big: true },
  'omniscreen-ai-assistant': { tone: 'paper', span: 'md:col-span-3 lg:col-span-4' },
  'sr-vr-virtual-realm': { tone: 'sand', span: 'md:col-span-3 lg:col-span-4' },
  'diginex-media': { tone: 'paper', span: 'md:col-span-6 lg:col-span-4' },
  'service-provider': { tone: 'sand', span: 'md:col-span-3 lg:col-span-4' },
  'inventory-management': { tone: 'paper', span: 'md:col-span-3 lg:col-span-4' },
  'chat-app': { tone: 'sand', span: 'md:col-span-6 lg:col-span-4' },
}
const DEFAULT_LAYOUT = { tone: 'paper', span: 'md:col-span-3 lg:col-span-4' }

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function ProjectTile({ project, index }) {
  const { tone, span, big } = LAYOUT[project.slug] || DEFAULT_LAYOUT
  const onDark = tone === 'ink' || tone === 'spice'
  const muted = onDark ? 'text-white/75' : 'text-ink-soft'

  return (
    <Tile
      to={`/projects/${project.slug}`}
      tone={tone}
      delay={0.04 * (index % 3)}
      className={`group flex flex-col justify-between gap-8 p-7 sm:p-8 ${big ? 'lg:min-h-[480px]' : 'min-h-[320px]'} ${span}`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <p className="label">{project.kind}</p>
          <Arrow className="shrink-0 transition-transform group-hover:translate-x-1" />
        </div>

        {project.image && (
          <div className="mt-6 rounded-xl overflow-hidden border border-black/10">
            <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="w-full h-auto block" />
          </div>
        )}

        <p className="mt-6 text-sm font-medium tracking-wide">{project.title}</p>
        <h3
          className={`font-display tracking-[-0.015em] mt-2 ${
            big ? 'text-[clamp(1.9rem,2.8vw,2.75rem)] leading-[1.08]' : 'text-[1.7rem] leading-[1.12]'
          }`}
        >
          {project.headline}
        </h3>
        <p className={`${muted} leading-relaxed mt-4 max-w-[58ch]`}>{project.summary}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(project.metrics || []).slice(0, big ? 4 : 3).map((m) => (
          <span key={m} className="chip">{m}</span>
        ))}
        {project.demo_url && (
          <span className="chip">{hostOf(project.demo_url)}</span>
        )}
      </div>
    </Tile>
  )
}

export default function Work() {
  const site = projects.find((p) => p.slug === 'portfolio-platform')
  const work = projects.filter((p) => p !== site)

  return (
    <>
      <SectionHead label="Selected work" title="Things I've built, and who they're for." id="work-title">
        Products I built on my own, and websites for real clients. Each one opens into the full story: the problem, the
        build, and the details.
      </SectionHead>

      <div className="bento">
        {work.map((project, i) => (
          <ProjectTile key={project.slug} project={project} index={i} />
        ))}

        {site && (
          <Tile
            href={site.github_url}
            tone="paper"
            className="group p-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:col-span-6 lg:col-span-12"
          >
            <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4">
              <span className="label">{site.kind}</span>
              <span className="font-display text-xl">{site.headline}</span>
              <span className="text-ink-soft">{site.summary}</span>
            </div>
            <span className="flex items-center gap-1.5 text-sm font-medium shrink-0">
              Source on GitHub <ArrowUpRight className="w-4 h-4" />
            </span>
          </Tile>
        )}
      </div>
    </>
  )
}
