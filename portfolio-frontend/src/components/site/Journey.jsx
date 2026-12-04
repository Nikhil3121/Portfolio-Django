import { journey } from '../../data/brand'
import { skillCategories } from '../../data/skills'
import { education } from '../../data/education'
import { profile } from '../../data/profile'
import Tile from './Tile'
import SectionHead from './SectionHead'

const TOOL_GROUPS = ['backend', 'frontend', 'database', 'ml', 'tools']

export default function Journey() {
  const groups = skillCategories.filter((c) => TOOL_GROUPS.includes(c.id))
  const current = education[0]

  return (
    <>
      <SectionHead label="Journey" title="Where I've learned it." id="journey-title">
        {current.degree} at {current.institution.replace(/ \(.+\)$/, '')}, {current.duration.replace('—', '–')}. Before
        that, a BCA and six months shipping features at a software company.
      </SectionHead>

      <div className="bento">
        {journey.map((step, i) => (
          <Tile
            key={step.title}
            tone={step.when === 'Now' ? 'sand' : 'paper'}
            delay={0.05 * i}
            className="p-7 flex flex-col gap-8 md:col-span-3 lg:col-span-3"
          >
            <span className="font-mono text-sm text-spice-dark">{step.when}</span>
            <div>
              <h3 className="font-display text-2xl leading-tight">{step.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-3">{step.text}</p>
            </div>
          </Tile>
        ))}

        <Tile tone="paper" className="p-7 sm:p-8 md:col-span-6 lg:col-span-8">
          <p className="label">Toolkit</p>
          <dl className="mt-6 grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {groups.map((g) => (
              <div key={g.id}>
                <dt className="text-sm font-medium">{g.label}</dt>
                <dd className="text-ink-soft leading-relaxed mt-1">{g.skills.map((s) => s.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Tile>

        <Tile
          href={profile.resumeUrl}
          tone="ink"
          className="group p-7 sm:p-8 flex flex-col justify-between gap-10 md:col-span-6 lg:col-span-4"
          download
        >
          <p className="label">Resume</p>
          <div>
            <p className="font-display text-3xl leading-tight">The one-page version.</p>
            <p className="text-ink-onDark mt-3">Education, experience and projects as a PDF.</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Download resume
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-y-0.5">
                <path d="M12 4v12M6 11l6 6 6-6M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
          </div>
        </Tile>
      </div>
    </>
  )
}
