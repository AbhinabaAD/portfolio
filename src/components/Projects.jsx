import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, ShieldAlert, Gamepad2, ChevronDown, Check } from 'lucide-react'
import { projects } from '../data/portfolio'
import { Reveal, SectionHeading, GithubIcon } from './ui'

const icons = { Building2, ShieldAlert, Gamepad2 }

function ProjectCard({ p, i }) {
  const [open, setOpen] = useState(false)
  const Icon = icons[p.icon] || Building2
  const id = `details-${i}`
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-accent/50">
        {/* CSS illustration */}
        <div className="relative grid h-36 place-items-center overflow-hidden border-b border-line bg-ink" aria-hidden="true">
          <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(#ffffff0d 1px,transparent 1px),linear-gradient(90deg,#ffffff0d 1px,transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="absolute -bottom-10 h-24 w-48 rounded-full bg-accent/20 blur-2xl transition group-hover:bg-accent/30" />
          <div className="relative grid h-14 w-14 place-items-center rounded-xl border border-line bg-panel text-accentHi"><Icon size={26} /></div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
          <p className="mt-1 text-sm text-accentHi">{p.status}</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>

          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}
            className="mt-5 flex items-center gap-1 self-start text-sm text-zinc-300 transition hover:text-white">
            {open ? 'Hide details' : 'Project details'}
            <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accentHi" />{f}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto pt-6">
            <a href={p.repo.replace(/\.git$/, '')} target="_blank" rel="noreferrer" className="btn btn-ghost w-full">
              <GithubIcon className="h-4 w-4" />View on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section border-t border-line">
      <SectionHeading title="Projects">Things I've built while learning. Each links to its source code.</SectionHeading>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</div>
    </section>
  )
}
