import { Award, GraduationCap, BriefcaseBusiness, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { certifications, education, experience } from '../data/portfolio'
import { Modal, SectionHeading } from '../components/Shared'

export function Experience() {
  return <section id="experience" className="section section-band"><div className="shell">
    <SectionHeading index="04" label="PROFESSIONAL EXPERIENCE" title="Experience in Practice." />
    <div className="timeline"><div className="timeline-line" aria-hidden="true" />{experience.map(item => <article className="timeline-item reveal" key={item.company}>
      <div className="timeline-node"><BriefcaseBusiness size={17} /></div>
      <div className="timeline-card card"><span className="eyeline">{item.dates}</span><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.description}</p></div>
    </article>)}</div>
  </div></section>
}

export function Education() {
  return <section id="education" className="section shell">
    <SectionHeading index="05" label="EDUCATION" title="Academic Foundation." />
    <div className="education-grid">{education.map(item => <article className="education-card card reveal" key={item.degree}>
      <div className="card-icon"><GraduationCap size={23} /></div><span className="eyeline">{item.dates}</span>
      <h3>{item.degree}</h3><p>{item.institution}</p><strong className="result">{item.result}</strong>
    </article>)}</div>
  </section>
}

export function Certifications() {
  const [selected, setSelected] = useState<(typeof certifications)[number] | null>(null)
  return <section id="certifications" className="section section-band"><div className="shell">
    <SectionHeading index="06" label="CERTIFICATIONS & LEARNING" title="Continuous Learning." />
    <div className="cert-grid">{certifications.map(cert => <button className="cert-card card reveal" key={cert.title} onClick={() => setSelected(cert)}>
      <span className="card-icon"><Award size={22} /></span><span><strong>{cert.title}</strong><small>{cert.organization || 'Organization not specified'}</small></span><ArrowUpRight size={16} />
    </button>)}</div>
    {selected && <Modal title={selected.title} onClose={() => setSelected(null)}>
      <div className="certificate-preview"><Award size={35} /><strong>{selected.title}</strong><span>{selected.organization || 'Organization not specified'}</span><p>{selected.detail}</p></div>
      <p className="muted">Certificate image and verification link have not been provided.</p>
      <button className="small-action" disabled>Verification unavailable</button>
    </Modal>}
  </div></section>
}
