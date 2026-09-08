import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../../data/profile'
import { aiApi } from '../../utils/api'
import useStore from '../../store/useStore'

const QUICK_QUESTIONS = [
  'What are your top skills?',
  'Tell me about your experience',
  'Are you available for hire?',
  'How can I contact you?',
]

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    content: `Hi! I'm ${profile.shortName}'s portfolio assistant. Ask me about his skills, experience, education, or how to get in touch.`,
  },
]

function getLocalResponse(message) {
  const m = message.toLowerCase()
  if (m.includes('skill') || m.includes('tech') || m.includes('stack')) {
    return `${profile.shortName} works mainly with Python on the backend — Django/DRF and FastAPI with SQLAlchemy 2 — and React/TypeScript with Tailwind on the frontend, on PostgreSQL. He's an MCA student in ${profile.location} actively shipping projects.`
  }
  if (m.includes('experience') || m.includes('intern') || m.includes('work') || m.includes('job')) {
    return `${profile.shortName} worked as a Web Developer at Mentorica Technology Pvt. Ltd. in Gurgaon (Apr–Oct 2024), building Django + React applications — cutting page load times by 50% and lifting user engagement by 20%.`
  }
  if (m.includes('hire') || m.includes('available') || m.includes('open')) {
    return profile.available
      ? `Yes — ${profile.shortName} is ${profile.availabilityText.toLowerCase()}. Email him at ${profile.email} to chat.`
      : `${profile.shortName} is currently focused on existing commitments.`
  }
  if (m.includes('contact') || m.includes('email') || m.includes('reach')) {
    return `You can reach ${profile.shortName} at ${profile.email}, on LinkedIn (${profile.social.linkedin.handle}), or on GitHub (@${profile.social.github.handle}).`
  }
  if (m.includes('education') || m.includes('mca') || m.includes('bca') || m.includes('study')) {
    return `${profile.shortName} is currently pursuing his MCA at GNIOT (2025–2027), after completing his BCA there (2022–2025) with a 7.1 GPA.`
  }
  return `${profile.shortName} is a Full Stack Developer (Django + React) and MCA student in ${profile.location}. Ask about his skills, experience, education, or contact info.`
}

export default function AIAssistant() {
  const { aiOpen, setAiOpen } = useStore()
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef()
  const inputRef = useRef()

  useEffect(() => {
    if (aiOpen) setTimeout(() => inputRef.current?.focus(), 80)
  }, [aiOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text) => {
    const userMessage = text.trim()
    if (!userMessage || loading) return
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setInput('')
    setLoading(true)

    try {
      const { data } = await aiApi.chat(userMessage, messages.slice(-6))
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.response || data.message },
      ])
    } catch {
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'assistant', content: getLocalResponse(userMessage) }])
      }, 400)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <>
      <AnimatePresence>
        {!aiOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            onClick={() => setAiOpen(true)}
            className="fixed bottom-6 right-6 z-[150] w-13 h-13 w-13 rounded-full flex items-center justify-center"
            style={{ width: 52, height: 52, background: '#00D9FF', boxShadow: '0 0 24px rgba(0,217,255,0.35)' }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Open AI assistant"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-cyber-dark">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-cyber-dark animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {aiOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAiOpen(false)}
              className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="fixed bottom-6 right-6 z-[201] w-[360px] max-h-[580px] flex flex-col"
              style={{ maxWidth: 'calc(100vw - 2.5rem)' }}
            >
              <div className="glass rounded-2xl overflow-hidden border border-white/10 flex flex-col" style={{ maxHeight: '560px' }}>
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="relative w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: '#00D9FF' }}
                    >
                      <span className="text-cyber-dark font-display text-xs font-bold">
                        {profile.shortName.charAt(0)}
                      </span>
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border border-cyber-dark" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-white">{profile.shortName}&apos;s Assistant</div>
                      <div className="text-[10px] font-mono text-green-400/80">● Online</div>
                    </div>
                  </div>
                  <button onClick={() => setAiOpen(false)} aria-label="Close" className="text-white/35 hover:text-white/70 p-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px]">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'rounded-br-sm text-cyber-dark bg-cyber-cyan'
                            : 'rounded-bl-sm text-white/80 bg-white/[0.05] border border-white/5'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}

                  {loading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                      <div className="rounded-xl rounded-bl-sm bg-white/[0.05] border border-white/5 px-4 py-3 flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ y: [0, -3, 0] }}
                            transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/70"
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="px-4 pb-2 flex gap-1.5 flex-wrap">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-cyber-cyan/20 text-cyber-cyan/60 hover:text-cyber-cyan hover:border-cyber-cyan/45 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 px-4 py-3 border-t border-white/5">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything…"
                    className="flex-1 bg-transparent outline-none text-sm text-white/85 placeholder-white/25 font-sans"
                  />
                  <button
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || loading}
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-cyber-cyan text-cyber-dark disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Send"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
