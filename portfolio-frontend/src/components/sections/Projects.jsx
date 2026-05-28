import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projectsApi } from '../../utils/api'
import { fallbackProjects } from '../../data/fallbackProjects'
import { GitHubIcon, ExternalIcon } from '../common/SocialIcons'
import SectionHeader from '../common/SectionHeader'
import TiltCard from '../common/TiltCard'

const CATEGORY_LABELS = {
  ai_ml: 'AI / ML',
  fintech: 'FinTech',
  devtools: 'Developer Tools',
  ecommerce: 'E-Commerce',
  web3: 'Web3',
  mobile: 'Mobile',
  other: 'Other',
}

function ProjectCard({ project, index }) {
  const accent = project.accent_color || '#00D9FF'
  const categoryLabel = CATEGORY_LABELS[project.category] || project.category

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="h-full"
    >
    <TiltCard maxTilt={5} className="glass-card rounded-xl p-6 flex flex-col h-full group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center font-display text-sm font-bold"
            style={{ background: `${accent}1A`, border: `1px solid ${accent}40`, color: accent }}
          >
            {project.title.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase block">
              {categoryLabel}
            </span>
            {project.is_featured && (
              <span className="text-[10px] font-mono text-cyber-cyan/70">Featured</span>
            )}
          </div>
        </div>
        <div className="flex gap-1.5">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/45 hover:text-white hover:border-white/25 transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/45 hover:text-cyber-cyan hover:border-cyber-cyan/30 transition-colors"
            >
              <ExternalIcon className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-cyber-cyan transition-colors">
        {project.title}
      </h3>
      {project.subtitle && (
        <p className="text-xs font-mono text-cyber-cyan/70 mb-3">{project.subtitle}</p>
      )}
      <p className="text-sm text-white/55 leading-relaxed mb-5 flex-grow">{project.description}</p>

      {project.tech_stack?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech_stack.slice(0, 6).map((t) => (
            <span key={t} className="tag text-[10px] text-white/45">{t}</span>
          ))}
        </div>
      )}

      <Link
        to={`/projects/${project.slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-white/45 hover:text-cyber-cyan transition-colors"
      >
        View details
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </TiltCard>
    </motion.div>
  )
}

function SkeletonCard() {
  return (
    <div className="glass-card rounded-xl p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-md bg-white/5" />
        <div className="space-y-1.5">
          <div className="h-2 w-20 bg-white/5 rounded" />
          <div className="h-2 w-12 bg-white/5 rounded" />
        </div>
      </div>
      <div className="h-4 w-3/4 bg-white/5 rounded mb-2" />
      <div className="h-3 w-1/2 bg-white/5 rounded mb-4" />
      <div className="space-y-2">
        <div className="h-3 w-full bg-white/5 rounded" />
        <div className="h-3 w-5/6 bg-white/5 rounded" />
        <div className="h-3 w-4/6 bg-white/5 rounded" />
      </div>
    </div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    let cancelled = false
    projectsApi
      .getAll({ is_published: true })
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : data.results ?? []
        if (cancelled) return
        if (list.length === 0) {
          setProjects(fallbackProjects)
          setUsingFallback(true)
        } else {
          setProjects(list)
        }
      })
      .catch(() => {
        if (cancelled) return
        setProjects(fallbackProjects)
        setUsingFallback(true)
      })
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [])

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(projects.map((p) => CATEGORY_LABELS[p.category] || p.category)))]
  }, [projects])

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => (CATEGORY_LABELS[p.category] || p.category) === activeCategory)

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Projects"
          title="What I've"
          accent="built"
          description={
            usingFallback
              ? 'A small, honest list of real work. More coming as I ship them.'
              : 'Selected projects — see each one for the stack, scope, and source.'
          }
        />

        {!loading && categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-[0.15em] uppercase transition-colors ${
                  activeCategory === cat
                    ? 'bg-cyber-cyan text-cyber-dark'
                    : 'text-white/40 border border-white/10 hover:text-white/75 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/35 font-mono text-sm">
              No projects yet. They&apos;ll land here as I publish them.
            </p>
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id || project.slug} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}
