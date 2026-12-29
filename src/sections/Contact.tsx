import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Copy, Mail } from 'lucide-react'
import { Github, Linkedin } from '../components/BrandIcons'
import { person } from '../data/portfolio'

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const resetTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 3500)
  }

  return <section id="contact" className="section section-band contact-section">
    <div className="shell contact-showcase">
      <div className="contact-story reveal">
        <div className="section-label"><span>08</span><i />CONTACT</div>
        <h2>Let’s build<br />{' '}something<br />{' '}<em>intelligent</em> together.</h2>
        <p>Have a project, a role or an idea worth exploring? I’d love to hear about it.</p>
        <div className="contact-socials">
          <a href={person.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </div>
      <div className="mail-card reveal">
        <div className="mail-card-icon"><Mail size={24} /></div>
        <h3>Mail me</h3>
        <p>The quickest way to reach me — a project, a role or just an idea. I’d love to hear from you.</p>
        <a className="mail-address" href={`mailto:${person.email}`}>
          <span><strong>{person.email}</strong><small>Click to open your email app</small></span>
          <span className="mail-arrow"><ArrowUpRight size={22} /></span>
        </a>
        <div className="mail-card-actions">
          <button type="button" className="mail-copy" onClick={copyAddress}>
            {copyState === 'copied' ? <CheckCircle2 size={16} /> : <Copy size={16} />}
            {copyState === 'copied' ? 'Copied' : 'Copy address'}
          </button>
          <span className="copy-feedback" role="status">{copyState === 'failed' ? 'Copy unavailable. Select the email address above.' : ''}</span>
        </div>
      </div>
    </div>
  </section>
}
