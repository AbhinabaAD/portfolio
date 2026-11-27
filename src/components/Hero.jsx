import { motion, useReducedMotion } from 'framer-motion'
import { Download, FolderGit2 } from 'lucide-react'
import { profile, focus } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="section relative grid items-center gap-12 pt-32 sm:pt-40 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">Hi, I'm {profile.name}</h1>
          <p className="mt-5 max-w-xl text-base font-medium text-accentHi sm:text-lg">{profile.title}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary"><FolderGit2 size={16} />View my projects</a>
            <a href={profile.resume} download className="btn btn-ghost"><Download size={16} />Download resume</a>
          </div>
          <div className="mt-6 flex gap-2">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="btn btn-ghost !px-3"><GithubIcon className="h-5 w-5" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="btn btn-ghost !px-3"><LinkedinIcon className="h-5 w-5" /></a>
          </div>
        </motion.div>

        {/* The one memorable element: the developer as a Java class. */}
        <motion.figure initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="overflow-hidden rounded-xl border border-line bg-panel/80 shadow-2xl shadow-black/50 backdrop-blur" aria-label="Code snippet describing the developer">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="ml-3 font-mono text-xs text-zinc-500">Developer.java</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-zinc-400"><code>
{`public class Developer {
  String name = "${profile.name}";
  String degree = "B.E. Computer Science";
  String[] focus = {
${focus.map((f) => `    "${f}"`).join(',\n')}
  };
  boolean openToInternships = true;
}`}
          </code></pre>
        </motion.figure>
      </div>
    </section>
  )
}
