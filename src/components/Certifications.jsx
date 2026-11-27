import { Award, ExternalLink } from 'lucide-react'
import { certifications, learning } from '../data/portfolio'
import { Reveal, SectionHeading } from './ui'

export default function Certifications() {
  return (
    <section id="certifications" className="section border-t border-line">
      <SectionHeading title="Certifications" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <Reveal key={c.name} className="flex items-start gap-4 rounded-xl border border-line bg-panel p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-ink text-accentHi"><Award size={20} aria-hidden="true" /></span>
            <div>
              <h3 className="font-display font-medium text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{c.issuer}</p>
              {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-accentHi hover:underline">View credential <ExternalLink size={14} aria-hidden="true" /></a>}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <SectionHeading title="Currently learning" />
        <Reveal><ul className="flex flex-wrap gap-2.5">{learning.map((l) => <li key={l} className="rounded-full border border-line bg-panel px-4 py-2 text-sm text-zinc-300">{l}</li>)}</ul></Reveal>
      </div>
    </section>
  )
}
