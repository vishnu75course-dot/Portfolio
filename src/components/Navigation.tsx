import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Education', 'education'], ['Certifications', 'certifications'],
] as const

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const ids = [...links.map(l => l[1]), 'contact']
      let current = 'home'
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top < 150) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
    <div className="nav-inner shell">
      <a className="logo" href="#home" onClick={() => setOpen(false)} aria-label="Vishnu Prasath S, home"><span className="logo-mark">VP</span><span>Vishnu<span className="logo-muted"> Prasath</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav">{open ? <X /> : <Menu />}</button>
      <nav id="main-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={15} /></a>
      </nav>
    </div>
  </header>
}
