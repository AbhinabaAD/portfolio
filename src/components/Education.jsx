import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolio'
import { Reveal, SectionHeading } from './ui'

export default function Education() {
  return (
    <section id="education" className="section border-t border-line">
      <SectionHeading title="Education" />
      <ol className="relative space-y-6 border-l border-line pl-8">
        {education.map((e) => (
          <li key={e.degree} className="relative">
            <span className="absolute -left-[41px] top-6 grid h-5 w-5 place-items-center rounded-full border border-accent bg-ink" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-accentHi" /></span>
            <Reveal className="rounded-xl border border-line bg-panel p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{e.degree}</h3>
                  <p className="mt-1 text-zinc-300">{e.branch}</p>
                </div>
                <GraduationCap className="text-accentHi" aria-hidden="true" />
              </div>
              <p className="mt-4 text-white">{e.institution}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-400"><MapPin size={14} aria-hidden="true" />{e.location}</p>
              <div className="mt-5 flex flex-wrap gap-2"><span className="tag">{e.graduation}</span><span className="tag">{e.cgpa}</span></div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
