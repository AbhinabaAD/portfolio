import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-zinc-500">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md p-2 text-zinc-400 hover:text-white"><GithubIcon className="h-5 w-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md p-2 text-zinc-400 hover:text-white"><LinkedinIcon className="h-5 w-5" /></a>
          <a href="#home" className="btn btn-ghost ml-2 !py-2"><ArrowUp size={16} />Back to top</a>
        </div>
      </div>
    </footer>
  )
}
