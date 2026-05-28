import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projectsApi } from '../utils/api'
import { fallbackProjects } from '../data/fallbackProjects'
import { GitHubIcon, ExternalIcon } from '../components/common/SocialIcons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function ProjectDetails() {
  const { id: slug } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useDocumentTitle(project?.title)

  useEffect(() => {
    let cancelled = false
    projectsApi
      .getBySlug(slug)
      .then(({ data }) => !cancelled && setProject(data))
      .catch(() => {
        if (cancelled) return
        const local = fallbackProjects.find((p) => p.slug === slug)
        if (local) setProject(local)
        else setNotFound(true)
      })
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/30 font-mono text-sm">Loading project…</div>
      </div>
    )
  }

  if (notFound || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 font-mono mb-4">Project not found</p>
          <Link to="/" className="text-cyber-cyan font-mono text-sm hover:underline">
            ← Back to portfolio
          </Link>
        </div>
      </div>
    )
  }

  const accent = project.accent_color || '#00D9FF'
  const tech = project.tech_stack || []
  const features = project.features || []
  const metrics = project.metrics || []

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-28 relative">
      <div className="section-container relative z-10 max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/45 hover:text-cyber-cyan font-mono text-sm mb-10 transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-9"
        >
          <p className="text-[11px] font-mono tracking-[0.3em] text-cyber-cyan/70 uppercase mb-3">
            Project
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h1>
          {project.subtitle && (
            <p className="text-base font-mono" style={{ color: accent }}>{project.subtitle}</p>
          )}
        </motion.div>

        {metrics.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {metrics.map((m) => (
              <div key={m} className="glass-card rounded-lg p-4 text-center">
                <div className="font-display text-base font-bold" style={{ color: accent }}>{m}</div>
              </div>
            ))}
          </div>
        )}

        <div className="glass-card rounded-xl p-6 mb-5">
          <h2 className="font-display text-base font-bold text-white mb-3">Overview</h2>
          <p className="text-white/65 leading-relaxed whitespace-pre-line">
            {project.long_description || project.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {features.length > 0 && (
            <div className="glass-card rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-white mb-3">Features</h2>
              <ul className="space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: accent }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tech.length > 0 && (
            <div className="glass-card rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-white mb-3">Tech Stack</h2>
              <div className="flex flex-wrap gap-1.5">
                {tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 rounded-md font-mono text-xs tracking-[0.15em] uppercase text-white/65 hover:text-white hover:border-white/30 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" /> View GitHub
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-mono text-xs tracking-[0.15em] uppercase bg-cyber-cyan text-cyber-dark hover:bg-cyber-cyan/90 transition-colors"
            >
              <ExternalIcon className="w-4 h-4" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
