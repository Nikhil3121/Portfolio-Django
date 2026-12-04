import { Link } from 'react-router-dom'
import { ai } from '../../data/brand'
import Tile, { Arrow } from './Tile'

export default function AiForPeople() {
  return (
    <div className="bento">
      <Tile tone="ink" className="p-7 sm:p-10 lg:p-12 md:col-span-6 lg:col-span-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="label">AI, used for people</p>
              <h2 id="ai-title" className="font-display font-medium text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.06] tracking-[-0.02em] mt-4">
                {ai.title}
              </h2>
              <p className="text-ink-onDark text-[17px] leading-relaxed mt-6 max-w-[46ch]">{ai.intro}</p>
            </div>
            <p className="font-display italic text-xl leading-snug text-paper max-w-[40ch] border-l-2 border-spice pl-5">
              {ai.vision}
            </p>
          </div>

          <ul className="lg:col-span-7 grid gap-3">
            {ai.points.map((point, i) => (
              <li key={point.title}>
                <Link
                  to={`/projects/${point.project}`}
                  className="group grid sm:grid-cols-[auto_1fr_auto] gap-x-6 gap-y-2 items-start rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] transition-colors p-6"
                >
                  <span className="font-mono text-sm text-spice-tint pt-1">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl leading-tight">{point.title}</span>
                    <span className="block text-ink-onDark leading-relaxed mt-2">{point.text}</span>
                  </span>
                  <Arrow className="hidden sm:block mt-1 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Tile>
    </div>
  )
}
