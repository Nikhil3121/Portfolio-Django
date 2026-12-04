import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../common/SocialIcons'
import SectionHeader from '../common/SectionHeader'

const INFO = [
  {
    label: 'Email',
    value: profile.email,
    link: profile.social.email.url,
    Icon: MailIcon,
  },
  {
    label: 'GitHub',
    value: `github.com/${profile.social.github.handle}`,
    link: profile.social.github.url,
    Icon: GitHubIcon,
  },
  {
    label: 'LinkedIn',
    value: profile.social.linkedin.handle,
    link: profile.social.linkedin.url,
    Icon: LinkedInIcon,
  },
  {
    label: 'Location',
    value: profile.location,
    link: null,
    Icon: () => <span className="text-base">📍</span>,
  },
]

// "botcheck" is a honeypot: hidden from people, filled in by spam bots.
const EMPTY_FORM = { name: '', email: '', subject: '', message: '', botcheck: '' }

// Sends straight from the browser to Web3Forms, which emails it to me.
// No backend of my own is involved.
async function sendViaWeb3Forms(form) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: profile.contactFormKey,
      from_name: 'Portfolio contact form',
      subject: `Portfolio: ${form.subject}`,
      name: form.name,
      email: form.email,
      message: `${form.subject}\n\n${form.message}`,
      botcheck: form.botcheck,
    }),
  })
  const body = await res.json().catch(() => null)
  if (!res.ok || !body?.success) {
    throw new Error(body?.message || `HTTP ${res.status}`)
  }
}

// Fallback while no form key is set: hand the message to the visitor's own
// email app, already addressed and filled in.
function openMailDraft(form) {
  const subject = encodeURIComponent(form.subject)
  const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.botcheck) return

    if (!profile.contactFormKey) {
      openMailDraft(form)
      return
    }

    setLoading(true)
    try {
      await sendViaWeb3Forms(form)
      toast.success("Thanks, got it. I'll reply within a day.")
      setForm(EMPTY_FORM)
    } catch {
      toast.error(`Couldn't send that. Please email me at ${profile.email}`, { duration: 8000 })
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-2.5 text-white/85 text-sm placeholder-white/25 font-mono focus:outline-none focus:border-cyber-cyan/45 focus:bg-white/[0.05] transition-colors'

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Contact"
          title="Let's"
          accent="talk"
          description="Open to internships, full-time roles, and freelance work. I typically respond within 24 hours."
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4 mb-7">
              {INFO.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-md glass flex items-center justify-center text-white/65">
                    <info.Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/30 tracking-[0.25em] uppercase">
                      {info.label}
                    </div>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/70 hover:text-cyber-cyan font-mono transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-sm text-white/70 font-mono">{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {profile.available && (
              <div className="inline-flex items-center gap-3 glass-card rounded-md px-4 py-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                <span className="text-xs font-mono text-white/60">
                  <span className="text-green-400">Available</span> · {profile.availabilityText}
                </span>
              </div>
            )}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-xl p-6 space-y-4"
          >
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.botcheck}
              onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
              className="hidden"
            />
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-white/35 tracking-[0.2em] mb-1.5 uppercase">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-white/35 tracking-[0.2em] mb-1.5 uppercase">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-white/35 tracking-[0.2em] mb-1.5 uppercase">
                Subject
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={inputClass}
                placeholder="Internship opportunity, project, ..."
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-white/35 tracking-[0.2em] mb-1.5 uppercase">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`}
                placeholder="Tell me a bit about it…"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-md font-mono text-xs tracking-[0.2em] uppercase font-medium bg-cyber-cyan text-cyber-dark hover:bg-cyber-cyan/90 disabled:opacity-50 disabled:cursor-wait transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-3.5 h-3.5 border-2 border-cyber-dark border-t-transparent rounded-full"
                  />
                  Sending…
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </motion.form>
        </div>
      </div>

    </section>
  )
}
