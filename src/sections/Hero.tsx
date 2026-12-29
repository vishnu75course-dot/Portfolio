import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import { Github, Linkedin } from '../components/BrandIcons'
import { motion } from 'framer-motion'
import { person } from '../data/portfolio'
import { RotatingTitle } from '../components/Shared'
import { SceneFrame } from '../components/SceneFrame'

export function SocialLinks() {
  return <div className="social-links">
    <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
    <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
    <a href={`mailto:${person.email}`} aria-label="Email"><Mail size={19} /></a>
  </div>
}

export function ResumeButton() {
  return <a className="button button-secondary" href={person.resume} download><Download size={17} /> Download Resume</a>
}

export function Hero() {
  return <section id="home" className="hero">
    <div className="hero-grid shell">
      <motion.div className="hero-content" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
        <div className="availability"><span /> Available for opportunities</div>
        <div className="hero-name"><span>HELLO, I’M</span><strong>VISHNU PRASATH S</strong></div>
        <h1>Building Intelligent<br className="desktop-break" /> Experiences <em>with AI.</em></h1>
        <div className="hero-role"><span className="role-line" /><RotatingTitle titles={person.titles} /></div>
        <p>I build practical AI solutions with Python, machine learning, and large language models.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={18} /></a>
          <ResumeButton />
        </div>
        <SocialLinks />
      </motion.div>
      <div className="hero-visual"
        onPointerMove={event => {
          if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--portrait-x', `${-(event.clientY - rect.top - rect.height / 2) / rect.height * 9}deg`)
          event.currentTarget.style.setProperty('--portrait-y', `${(event.clientX - rect.left - rect.width / 2) / rect.width * 12}deg`)
        }}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty('--portrait-x')
          event.currentTarget.style.removeProperty('--portrait-y')
        }}>
        <div className="visual-grid" />
        <div className="visual-halo" />
        <SceneFrame variant="hero" />
        <div className="hero-portrait-frame"><img src={person.portrait} alt="Vishnu Prasath S" width="1000" height="1000" fetchPriority="high" /></div>
        <span className="portrait-chip portrait-chip-ai" aria-hidden="true"><i /> AI / ML</span>
        <span className="portrait-chip portrait-chip-year" aria-hidden="true"><b>✳</b> Class of 2027</span>
      </div>
    </div>
    <div className="hero-footer shell"><a href="#about"><ArrowDown size={15} /> Scroll to explore</a><span>TIRUCHIRAPPALLI, INDIA <ArrowDownRight size={14} /></span></div>
  </section>
}
