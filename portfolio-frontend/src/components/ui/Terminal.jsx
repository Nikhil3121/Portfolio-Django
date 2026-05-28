import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../../data/profile'
import { experience } from '../../data/experience'
import { education } from '../../data/education'
import useStore from '../../store/useStore'

const COMMANDS = {
  help: {
    output: [
      { text: 'Available commands:', color: '#00D9FF' },
      { text: '' },
      { text: '  help        — show this list', color: '#E2E8F0' },
      { text: '  about       — about me', color: '#E2E8F0' },
      { text: '  skills      — my technical skills', color: '#E2E8F0' },
      { text: '  experience  — work experience', color: '#E2E8F0' },
      { text: '  education   — my education', color: '#E2E8F0' },
      { text: '  contact     — contact info', color: '#E2E8F0' },
      { text: '  social      — social links', color: '#E2E8F0' },
      { text: '  clear       — clear terminal', color: '#E2E8F0' },
      { text: '  exit        — close terminal', color: '#E2E8F0' },
    ],
  },
  about: {
    output: [
      { text: profile.fullName, color: '#00D9FF' },
      { text: '' },
      { text: `  ${profile.title} · ${profile.subtitle}`, color: '#E2E8F0' },
      { text: `  📍 ${profile.location}`, color: '#E2E8F0' },
      { text: '' },
      ...profile.shortBio.map((p) => ({ text: `  ${p}`, color: '#94A3B8' })),
    ],
  },
  skills: {
    output: [
      { text: 'Technical Skills', color: '#7B2FFF' },
      { text: '' },
      { text: '  Backend   — Python, Django, DRF, REST APIs', color: '#E2E8F0' },
      { text: '  Frontend  — React, JavaScript, Tailwind CSS', color: '#E2E8F0' },
      { text: '  Database  — PostgreSQL, SQLite, SQL', color: '#E2E8F0' },
      { text: '  Tools     — Git, VS Code, Postman, Linux CLI', color: '#E2E8F0' },
      { text: '  Learning  — TypeScript, Cloud, System Design', color: '#94A3B8' },
    ],
  },
  experience: {
    output: [
      { text: 'Work Experience', color: '#10B981' },
      { text: '' },
      ...experience.flatMap((job) => [
        { text: `  ${job.role}`, color: '#E2E8F0' },
        { text: `  ${job.company}`, color: '#00D9FF' },
        { text: `  ${job.duration}`, color: '#94A3B8' },
        { text: '' },
      ]),
    ],
  },
  education: {
    output: [
      { text: 'Education', color: '#F59E0B' },
      { text: '' },
      ...education.flatMap((edu) => [
        { text: `  ${edu.degree}`, color: '#E2E8F0' },
        { text: `  ${edu.institution}`, color: '#00D9FF' },
        { text: `  ${edu.duration} · ${edu.status}`, color: '#94A3B8' },
        { text: '' },
      ]),
    ],
  },
  contact: {
    output: [
      { text: 'Contact', color: '#00D9FF' },
      { text: '' },
      { text: `  Email     ${profile.email}`, color: '#E2E8F0' },
      { text: `  Location  ${profile.location}`, color: '#E2E8F0' },
      { text: profile.available ? '  Status    Open to opportunities' : '  Status    Currently focused', color: '#10B981' },
    ],
  },
  social: {
    output: [
      { text: 'Social', color: '#00D9FF' },
      { text: '' },
      { text: `  GitHub    ${profile.social.github.url}`, color: '#E2E8F0' },
      { text: `  LinkedIn  ${profile.social.linkedin.url}`, color: '#E2E8F0' },
    ],
  },
}

const WELCOME_LINES = [
  { text: '╔══════════════════════════════════════════╗', color: '#00D9FF' },
  { text: `║      ${profile.fullName.toUpperCase()} · TERMINAL          ║`, color: '#00D9FF' },
  { text: '╚══════════════════════════════════════════╝', color: '#00D9FF' },
  { text: '' },
  { text: 'Type "help" to see what I can do.', color: '#94A3B8' },
  { text: '' },
]

export default function Terminal() {
  const { terminalOpen, setTerminalOpen } = useStore()
  const [history, setHistory] = useState([...WELCOME_LINES])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const inputRef = useRef(null)
  const outputRef = useRef(null)

  useEffect(() => {
    if (terminalOpen) setTimeout(() => inputRef.current?.focus(), 80)
  }, [terminalOpen])

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [history])

  const executeCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    const next = [...history, { text: `nikhil@portfolio:~$ ${cmd}`, color: '#7B2FFF' }]

    if (!trimmed) return setHistory([...next, { text: '' }])
    if (trimmed === 'clear') return setHistory([...WELCOME_LINES])
    if (trimmed === 'exit') return setTerminalOpen(false)

    if (COMMANDS[trimmed]) {
      setHistory([...next, ...COMMANDS[trimmed].output, { text: '' }])
    } else {
      setHistory([
        ...next,
        { text: `Command not found: ${trimmed}`, color: '#FF2D78' },
        { text: 'Type "help" to see available commands.', color: '#94A3B8' },
        { text: '' },
      ])
    }

    setCmdHistory((prev) => [cmd, ...prev.slice(0, 49)])
    setHistIdx(-1)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const idx = Math.min(histIdx + 1, cmdHistory.length - 1)
      setHistIdx(idx)
      setInput(cmdHistory[idx] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const idx = Math.max(histIdx - 1, -1)
      setHistIdx(idx)
      setInput(idx === -1 ? '' : cmdHistory[idx])
    } else if (e.key === 'Escape') {
      setTerminalOpen(false)
    }
  }

  return (
    <AnimatePresence>
      {terminalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTerminalOpen(false)}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 md:left-1/2 md:-translate-x-1/2 top-16 bottom-16 md:w-[720px] z-[201] flex flex-col"
          >
            <div className="flex-1 rounded-2xl overflow-hidden border border-white/10 bg-[#050816]/95 backdrop-blur-xl flex flex-col">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5">
                <div className="flex items-center gap-2">
                  {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                    <button
                      key={i}
                      onClick={() => i === 0 && setTerminalOpen(false)}
                      className="w-3 h-3 rounded-full"
                      style={{ background: c }}
                      aria-label={i === 0 ? 'Close' : ''}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-mono tracking-[0.25em] text-white/40">~/{profile.shortName.toLowerCase()}</span>
                <button onClick={() => setTerminalOpen(false)} className="text-white/30 hover:text-white/60">✕</button>
              </div>
              <div
                ref={outputRef}
                onClick={() => inputRef.current?.focus()}
                className="flex-1 overflow-y-auto p-5 font-mono text-sm space-y-1"
              >
                {history.map((line, i) => (
                  <div key={i} className="whitespace-pre-wrap leading-relaxed" style={{ color: line.color || '#E2E8F0' }}>
                    {line.text}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 px-5 py-3.5 border-t border-white/5">
                <span className="font-mono text-cyber-cyan text-sm whitespace-nowrap">nikhil@portfolio:~$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command…"
                  autoComplete="off"
                  spellCheck={false}
                  className="flex-1 bg-transparent outline-none font-mono text-sm text-white placeholder-white/20"
                />
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-1.5 h-4 bg-cyber-cyan rounded-sm"
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
