import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'

// ----- token-coloring helpers -----
const K = ({ children }) => <span className="text-[#FF7B72]">{children}</span>      // keyword
const T = ({ children }) => <span className="text-[#FFA657]">{children}</span>      // type/class
const F = ({ children }) => <span className="text-[#D2A8FF]">{children}</span>      // function
const S = ({ children }) => <span className="text-[#A5D6FF]">{children}</span>      // string
const N = ({ children }) => <span className="text-[#79C0FF]">{children}</span>      // number/const
const C = ({ children }) => <span className="text-[#8B949E] italic">{children}</span>// comment
const P = ({ children }) => <span className="text-[#7EE787]">{children}</span>      // property
const M = ({ children }) => <span className="text-[#E6EDF3]">{children}</span>      // plain

const TABS = [
  {
    id: 'views',
    name: 'views.py',
    lang: 'python',
    icon: '🐍',
    code: (
      <>
        <div><K>from</K> <M>django.db.models</M> <K>import</K> <T>F</T></div>
        <div><K>from</K> <M>rest_framework</M> <K>import</K> <T>viewsets</T></div>
        <div><K>from</K> <M>.models</M> <K>import</K> <T>Project</T></div>
        <div><K>from</K> <M>.serializers</M> <K>import</K> <T>ProjectSerializer</T></div>
        <div>&nbsp;</div>
        <div>&nbsp;</div>
        <div><K>class</K> <T>ProjectViewSet</T>(<T>viewsets</T>.<T>ReadOnlyModelViewSet</T>):</div>
        <div>{'    '}queryset = <T>Project</T>.objects.<F>filter</F>(<P>is_published</P>=<N>True</N>)</div>
        <div>{'    '}serializer_class = <T>ProjectSerializer</T></div>
        <div>{'    '}lookup_field = <S>'slug'</S></div>
        <div>&nbsp;</div>
        <div>{'    '}<K>def</K> <F>retrieve</F>(<M>self</M>, <M>request</M>, *<M>args</M>, **<M>kwargs</M>):</div>
        <div>{'        '}<C># atomic increment — no read/write race</C></div>
        <div>{'        '}<T>Project</T>.objects.<F>filter</F>(<P>pk</P>=<M>self</M>.<F>get_object</F>().<M>pk</M>)\</div>
        <div>{'               '}.<F>update</F>(<P>views</P>=<T>F</T>(<S>'views'</S>) + <N>1</N>)</div>
        <div>{'        '}<K>return</K> <K>super</K>().<F>retrieve</F>(<M>request</M>, *<M>args</M>, **<M>kwargs</M>)</div>
      </>
    ),
  },
  {
    id: 'hero',
    name: 'Hero.jsx',
    lang: 'jsx',
    icon: '⚛️',
    code: (
      <>
        <div><K>import</K> {'{'} motion {'}'} <K>from</K> <S>'framer-motion'</S></div>
        <div><K>import</K> {'{'} profile {'}'} <K>from</K> <S>'../../data/profile'</S></div>
        <div>&nbsp;</div>
        <div><K>export default function</K> <F>Hero</F>() {'{'}</div>
        <div>{'  '}<K>return</K> (</div>
        <div>{'    '}{'<'}<T>motion.section</T></div>
        <div>{'      '}<P>initial</P>={'{{'} <P>opacity</P>: <N>0</N> {'}}'}</div>
        <div>{'      '}<P>animate</P>={'{{'} <P>opacity</P>: <N>1</N> {'}}'}</div>
        <div>{'      '}<P>className</P>=<S>"min-h-screen flex items-center"</S></div>
        <div>{'    '}{'>'}</div>
        <div>{'      '}{'<'}<T>h1</T> <P>className</P>=<S>"text-7xl font-bold"</S>{'>'}</div>
        <div>{'        '}I'm {'{'}<F>profile</F>.<P>fullName</P>{'}'}<span className="text-cyber-cyan">.</span></div>
        <div>{'      '}{'</'}<T>h1</T>{'>'}</div>
        <div>{'      '}{'<'}<T>HeroPortrait</T> {'/>'}</div>
        <div>{'    '}{'</'}<T>motion.section</T>{'>'}</div>
        <div>{'  '})</div>
        <div>{'}'}</div>
      </>
    ),
  },
  {
    id: 'profile',
    name: 'profile.js',
    lang: 'js',
    icon: '📄',
    code: (
      <>
        <div><C>// single source of truth for personal identity</C></div>
        <div><K>export const</K> <M>profile</M> = {'{'}</div>
        <div>{'  '}<P>fullName</P>: <S>'Nikhil Kumar'</S>,</div>
        <div>{'  '}<P>title</P>:    <S>'Full Stack Developer'</S>,</div>
        <div>{'  '}<P>location</P>: <S>'Noida, India'</S>,</div>
        <div>{'  '}<P>email</P>:    <S>'infonik3121@gmail.com'</S>,</div>
        <div>&nbsp;</div>
        <div>{'  '}<P>stack</P>: [<S>'Django'</S>, <S>'React'</S>, <S>'PostgreSQL'</S>, <S>'Tailwind'</S>],</div>
        <div>&nbsp;</div>
        <div>{'  '}<P>education</P>: {'{'}</div>
        <div>{'    '}<P>current</P>: <S>'MCA @ GNIOT (2025–2027)'</S>,</div>
        <div>{'    '}<P>past</P>:    <S>'BCA @ GNIOT (2022–2025, GPA 7.1)'</S>,</div>
        <div>{'  '}{'}'},</div>
        <div>&nbsp;</div>
        <div>{'  '}<P>available</P>: <N>true</N>,</div>
        <div>{'  '}<P>open_to</P>: [<S>'internships'</S>, <S>'full-time'</S>, <S>'freelance'</S>],</div>
        <div>{'}'}</div>
      </>
    ),
  },
]

function FileTreeItem({ icon, name, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-1.5 text-left transition-colors ${
        active
          ? 'bg-cyber-cyan/10 text-white border-l-2 border-cyber-cyan'
          : 'text-white/50 hover:text-white/80 hover:bg-white/[0.02] border-l-2 border-transparent'
      }`}
    >
      <span className="text-xs">{icon}</span>
      <span className="text-[12px] font-mono">{name}</span>
    </button>
  )
}

export default function CodeShowcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((i) => (i + 1) % TABS.length), 8000)
    return () => clearInterval(id)
  }, [paused])

  const tab = TABS[active]

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Code"
          title="How I"
          accent="actually write"
          description="Snippets pulled straight from the codebase that runs this site. Tabs cycle every 8s — click to lock one."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          {/* Background glow */}
          <div className="absolute -inset-x-10 -inset-y-6 bg-cyber-cyan/4 blur-3xl rounded-full pointer-events-none" />

          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0D1117] shadow-2xl">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#161B22] border-b border-white/5">
              <div className="flex items-center gap-2">
                {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                  <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="text-[11px] font-mono tracking-[0.2em] text-white/40">
                portfolio · {tab.name}
              </span>
              <div className="flex items-center gap-1 text-[10px] font-mono text-white/30">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
                live
              </div>
            </div>

            <div className="grid md:grid-cols-[180px_1fr]">
              {/* File tree sidebar */}
              <div className="hidden md:block border-r border-white/5 bg-[#0D1117] py-2">
                <div className="text-[10px] font-mono text-white/30 px-3 mb-2 tracking-widest">EXPLORER</div>
                {TABS.map((t, i) => (
                  <FileTreeItem
                    key={t.id}
                    icon={t.icon}
                    name={t.name}
                    active={i === active}
                    onClick={() => setActive(i)}
                  />
                ))}

                <div className="mt-6 px-3 text-[10px] font-mono text-white/25 leading-relaxed">
                  <div className="mb-1 text-white/35 tracking-widest">STATUS</div>
                  <div>{paused ? '⏸ paused' : '▶ auto-cycling'}</div>
                </div>
              </div>

              {/* Code panel */}
              <div className="overflow-hidden">
                {/* Mobile tab strip */}
                <div className="md:hidden flex items-center gap-1 px-2 py-1.5 border-b border-white/5 bg-[#161B22] overflow-x-auto">
                  {TABS.map((t, i) => (
                    <button
                      key={t.id}
                      onClick={() => setActive(i)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${
                        i === active ? 'bg-cyber-cyan/10 text-cyber-cyan' : 'text-white/40'
                      }`}
                    >
                      <span>{t.icon}</span> {t.name}
                    </button>
                  ))}
                </div>

                <div className="relative min-h-[360px] md:min-h-[420px] font-mono text-[12.5px] leading-[1.65]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="flex"
                    >
                      {/* Line numbers gutter */}
                      <div className="select-none flex-shrink-0 pl-4 pr-3 py-4 text-right text-white/15 border-r border-white/5 bg-[#0D1117]">
                        {Array.from({ length: 22 }).map((_, i) => (
                          <div key={i}>{i + 1}</div>
                        ))}
                      </div>

                      <div className="py-4 pl-4 pr-4 overflow-x-auto text-[#E6EDF3] whitespace-pre">
                        {tab.code}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-3 py-1.5 border-t border-white/5 bg-cyber-cyan/5 text-[10px] font-mono">
                  <div className="flex items-center gap-3 text-cyber-cyan/70">
                    <span>● main</span>
                    <span className="text-white/30">UTF-8</span>
                    <span className="text-white/30">{tab.lang}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/30">
                    <span>Ln 1, Col 1</span>
                    <span>{active + 1}/{TABS.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
