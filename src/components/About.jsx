import { about, focus } from '../data/portfolio'
import { Reveal, SectionHeading } from './ui'

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading title="About me" />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 leading-relaxed text-zinc-400">
          {about.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="rounded-xl border border-line bg-panel p-6">
          <h3 className="font-display text-lg font-medium text-white">Current focus</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{focus.map((f) => <li key={f} className="tag">{f}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}
