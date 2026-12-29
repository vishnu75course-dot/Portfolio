import { ArrowUp, FileText } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { person } from '../data/portfolio'

const navigation = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Journey', '#journey'], ['Contact', '#contact'],
]

export function Footer() {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-columns">
        <div className="footer-brand">
          <a className="logo" href="#home"><span className="logo-mark">VP</span> {person.name}</a>
          <p>I build practical AI solutions with machine learning, LLMs, and modern web technology.</p>
        </div>
        <nav className="footer-navigation" aria-label="Footer navigation">
          <h2>Navigate</h2>
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-elsewhere">
          <h2>Elsewhere</h2>
          <a href={person.resume} download><FileText size={19} /> Resume</a>
          <a href={person.github} target="_blank" rel="noreferrer"><Github size={19} /> GitHub</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn</a>
          <a href="#home" className="back-top"><ArrowUp size={16} /> Back to top</a>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">{person.name}</div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {person.name}. All rights reserved.</span>
        <span>Built with React, Three.js and TypeScript.</span>
      </div>
    </div>
  </footer>
}
