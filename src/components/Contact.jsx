import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Reveal, SectionHeading, GithubIcon, LinkedinIcon } from './ui'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT
const field = 'mt-1.5 w-full rounded-lg border border-line bg-ink px-4 py-2.5 text-white placeholder:text-zinc-600 transition focus:border-accent focus:outline-none'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        if (res.ok) { form.reset(); setStatus('sent') } else setStatus('error')
      } catch { setStatus('error') }
    } else {
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
    }
  }

  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn profile', href: profile.linkedin },
    { icon: GithubIcon, label: 'github.com/AbhinabaAD', href: profile.github },
  ]
  return (
    <section id="contact" className="section border-t border-line">
      <SectionHeading title="Contact">I'm looking for SDE, backend and full-stack internships. Email me or connect on LinkedIn.</SectionHeading>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal><ul className="space-y-3">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-line bg-panel p-4 text-zinc-300 transition hover:border-accent/50 hover:text-white">
              <Icon className="h-5 w-5 shrink-0 text-accentHi" aria-hidden="true" /><span className="break-all">{label}</span></a></li>
          ))}
        </ul></Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-line bg-panel p-6 sm:p-8">
            <div><label htmlFor="name" className="text-sm text-zinc-300">Name</label><input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" /></div>
            <div><label htmlFor="email" className="text-sm text-zinc-300">Email</label><input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" /></div>
            <div><label htmlFor="message" className="text-sm text-zinc-300">Message</label><textarea id="message" name="message" rows="5" required className={field} placeholder="How can I help?" /></div>
            <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60"><Send size={16} />{status === 'sending' ? 'Sending' : 'Send message'}</button>
            <p role="status" className="text-sm text-zinc-400">
              {status === 'idle' && (endpoint ? 'Messages are sent through the configured form service.' : "This site has no backend, so this form opens your email app with the message ready to send. Nothing is sent until you send it from there.")}
              {status === 'mailto' && 'Your email app should have opened. If not, write to ' + profile.email + '.'}
              {status === 'sent' && 'Message sent. Thank you!'}
              {status === 'error' && 'The message could not be sent. Please email ' + profile.email + ' directly.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
