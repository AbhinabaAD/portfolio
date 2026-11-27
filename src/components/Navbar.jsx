import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile, navLinks } from '../data/portfolio'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach(([, h]) => { const el = document.querySelector(h); el && obs.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect() }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-line bg-ink/80 backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel font-display text-sm font-bold text-accentHi" aria-label="Home">
          {profile.initials}
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <a href={href} aria-current={active === href ? 'page' : undefined}
                className={`rounded-md px-3 py-2 text-sm transition ${active === href ? 'bg-white/5 text-white' : 'text-zinc-400 hover:text-white'}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button className="rounded-md p-2 text-zinc-200 lg:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-ink px-5 pb-4 pt-2 lg:hidden">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-zinc-300 hover:bg-white/5 hover:text-white">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
