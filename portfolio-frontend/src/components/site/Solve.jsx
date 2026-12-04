import { solve, process } from '../../data/brand'
import { projects } from '../../data/projects'
import Tile, { Arrow } from './Tile'
import SectionHead from './SectionHead'

const titleOf = (slug) => projects.find((p) => p.slug === slug)?.title ?? slug

export function Solve() {
  return (
    <div className="bento">
      <Tile tone="ink" className="p-7 sm:p-9 flex flex-col justify-between gap-10 md:col-span-6 lg:col-span-4 lg:row-span-2">
        <div>
          <p className="label">What I solve</p>
          <h2 id="solve-title" className="font-display font-medium text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.05] tracking-[-0.02em] mt-4">
            Problems I take off a business's plate.
          </h2>
        </div>
        <p className="text-ink-onDark text-[17px] leading-relaxed max-w-[42ch]">{solve.intro}</p>
      </Tile>

      {solve.problems.map((item, i) => (
        <Tile
          key={item.project}
          to={`/projects/${item.project}`}
          tone="paper"
          delay={0.05 * (i + 1)}
          className="group p-7 flex flex-col justify-between gap-8 md:col-span-3 lg:col-span-4"
        >
          <div>
            <p className="label">The problem</p>
            <p className="font-display text-[1.65rem] leading-[1.15] tracking-[-0.01em] mt-3">{item.problem}</p>
            <p className="text-ink-soft leading-relaxed mt-4">{item.answer}</p>
          </div>
          <p className="flex items-center gap-2 text-sm font-medium text-spice-dark">
            See it in {titleOf(item.project)}
            <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </p>
        </Tile>
      ))}
    </div>
  )
}

export function Process() {
  return (
    <>
      <SectionHead label="How I work" title="Four habits, every project." />
      <div className="bento">
        {process.map((step, i) => (
          <Tile
            key={step.title}
            tone={i === 3 ? 'sand' : 'paper'}
            delay={0.05 * i}
            className="p-7 flex flex-col gap-10 md:col-span-3 lg:col-span-3"
          >
            <span className="font-mono text-sm text-spice-dark">0{i + 1}</span>
            <div>
              <h3 className="font-display text-2xl leading-tight">{step.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-3">{step.text}</p>
            </div>
          </Tile>
        ))}
      </div>
    </>
  )
}
