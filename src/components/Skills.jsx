import { skills } from '../data/portfolio'
import { Reveal, SectionHeading } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <SectionHeading title="Technical skills" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.05} className="rounded-xl border border-line bg-panel p-6">
            <h3 className="font-display text-base font-medium text-white">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{items.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
