import { useState } from 'react'
import toast from 'react-hot-toast'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../common/SocialIcons'
import Tile, { ArrowUpRight } from './Tile'

// "botcheck" is a honeypot: hidden from people, filled in by spam bots.
const EMPTY_FORM = { name: '', email: '', subject: '', message: '', botcheck: '' }

// Sends straight from the browser to Web3Forms, which emails it to me.
async function sendViaWeb3Forms(form) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: profile.contactFormKey,
      from_name: 'cookedbynikhil.com',
      subject: `Website: ${form.subject}`,
      name: form.name,
      email: form.email,
      message: `${form.subject}\n\n${form.message}`,
      botcheck: form.botcheck,
    }),
  })
  const body = await res.json().catch(() => null)
  if (!res.ok || !body?.success) throw new Error(body?.message || `HTTP ${res.status}`)
}

// Fallback while no form key is set: open the visitor's own email app with
// the message already filled in.
function openMailDraft(form) {
  const subject = encodeURIComponent(form.subject)
  const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
}

const LINKS = [
  { label: 'Email', value: profile.email, url: profile.social.email.url, Icon: MailIcon },
  { label: 'LinkedIn', value: 'Nikhil Kumar', url: profile.social.linkedin.url, Icon: LinkedInIcon },
  { label: 'GitHub', value: profile.social.github.handle, url: profile.social.github.url, Icon: GitHubIcon },
]

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sending, setSending] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.botcheck) return
    if (!profile.contactFormKey) {
      openMailDraft(form)
      return
    }
    setSending(true)
    try {
      await sendViaWeb3Forms(form)
      toast.success("Thanks, got it. I'll reply within a day.")
      setForm(EMPTY_FORM)
    } catch {
      toast.error(`That didn't send. Please email me at ${profile.email}`, { duration: 8000 })
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="bento">
      <Tile tone="ink" className="p-7 sm:p-10 flex flex-col justify-between gap-12 md:col-span-6 lg:col-span-5">
        <div>
          <p className="label">Contact</p>
          <h2 id="contact-title" className="font-display font-medium text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em] mt-4">
            Got something that needs cooking?
          </h2>
          <p className="text-ink-onDark text-[17px] leading-relaxed mt-6 max-w-[44ch]">
            Tell me what's slowing your business down, or about the role you're hiring for. I reply within a day.
          </p>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {LINKS.map(({ label, value, url, Icon }) => (
            <li key={label}>
              <a
                href={url}
                target={url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 hover:text-spice-tint transition-colors"
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline text-ink-onDark text-sm w-20 shrink-0">{label}</span>
                <span className="sr-only sm:hidden">{label}: </span>
                <span className="truncate">{value}</span>
                <ArrowUpRight className="w-4 h-4 ml-auto shrink-0 opacity-60 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile tone="paper" delay={0.08} className="p-7 sm:p-10 md:col-span-6 lg:col-span-7">
        <form onSubmit={handleSubmit} className="grid gap-5">
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.botcheck}
            onChange={set('botcheck')}
            className="hidden"
          />
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-medium">Your name</span>
              <input type="text" required autoComplete="name" value={form.name} onChange={set('name')} className="field" placeholder="Priya Sharma" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium">Email</span>
              <input type="email" required autoComplete="email" value={form.email} onChange={set('email')} className="field" placeholder="priya@company.com" />
            </label>
          </div>
          <label className="grid gap-2">
            <span className="text-sm font-medium">What's it about?</span>
            <input type="text" required value={form.subject} onChange={set('subject')} className="field" placeholder="A billing system for my shop" />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium">Message</span>
            <textarea required rows={6} value={form.message} onChange={set('message')} className="field resize-y" placeholder="What you need, and by when." />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-sm text-ink-muted">Goes straight to my inbox.</p>
            <button type="submit" disabled={sending} className="btn btn-primary disabled:opacity-60 disabled:cursor-wait">
              {sending ? 'Sending…' : 'Send message'}
            </button>
          </div>
        </form>
      </Tile>
    </div>
  )
}
