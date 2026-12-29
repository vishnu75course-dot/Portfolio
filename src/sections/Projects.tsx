import { useState } from 'react'
import { ArrowUpRight, ExternalLink, FileText, MessageSquare, Send, Database, BarChart3, LayoutDashboard } from 'lucide-react'
import { Github } from '../components/BrandIcons'
import { projects, type Project } from '../data/portfolio'
import { Modal, SectionHeading } from '../components/Shared'

function ProjectPreview({ type }: { type: Project['type'] }) {
  return <div className={`project-preview preview-${type}`} aria-label="Conceptual interface illustration" role="img">
    <div className="preview-grid" />
    {type === 'chat' ? <>
      <div className="preview-float float-document"><FileText size={20} /><span /><span /></div>
      <div className="preview-window chat-window">
        <div className="preview-toolbar"><MessageSquare size={14} /> RAG Assistant <i /></div>
        <div className="chat-bubble">Ask a question</div>
        <div className="chat-answer"><b>Context retrieved</b><span /><span /><span /></div>
        <div className="chat-input">Message <Send size={12} /></div>
      </div>
    </> : type === 'finance' ? <>
      <div className="preview-window finance-window">
        <div className="preview-toolbar"><BarChart3 size={15} /> Finance overview <i /></div>
        <div className="chart-title">Spending insights</div>
        <div className="preview-bars">{[40, 67, 52, 78, 62, 92, 72].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
      <div className="preview-float float-chart"><BarChart3 size={25} /></div>
    </> : <>
      <div className="preview-window web-window">
        <div className="preview-toolbar"><LayoutDashboard size={14} /> Admin dashboard <i /></div>
        <div className="web-layout"><div><span /><span /><span /></div><div><b>Content</b><span /><span /><span /></div></div>
      </div>
      <div className="preview-float float-database"><Database size={23} /></div>
    </>}
    <span className="preview-label">INTERFACE CONCEPT</span>
  </div>
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  return <section id="projects" className="section shell">
    <SectionHeading index="03" label="FEATURED PROJECTS" title="Building Technology That Solves Real Problems." />
    <div className="projects-grid">{projects.map((project, index) => <article className="project-card card reveal" key={project.title}>
      <ProjectPreview type={project.type} />
      <div className="project-body">
        <div className="project-number">PROJECT / 0{index + 1}</div>
        <h3>{project.title}</h3><p>{project.description}</p>
        <div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-actions">
          <button className="detail-button" onClick={() => setSelected(project)}>View Details <ArrowUpRight size={16} /></button>
          {project.repository ? <a className="small-action" href={project.repository} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a> : <button className="small-action" disabled title="Repository link not provided"><Github size={15} /> GitHub</button>}
          {project.demo ? <a className="small-action" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Demo</a> : <button className="small-action" disabled title="Live demo link not provided"><ExternalLink size={15} /> Demo</button>}
        </div>
        {(!project.repository || !project.demo) && <div className="unavailable-note">Unavailable links are disabled.</div>}
      </div>
    </article>)}</div>
    {selected && <Modal title={selected.title} onClose={() => setSelected(null)}>
      <ProjectPreview type={selected.type} />
      <div className="modal-copy">
        <h3>Problem</h3><p>{selected.problem}</p>
        <h3>Objective</h3><p>{selected.objective}</p>
        <h3>Implementation</h3><p>{selected.implementation}</p>
        <h3>Technologies</h3><div className="tags">{selected.technologies.map(t => <span key={t}>{t}</span>)}</div>
        <h3>Key features</h3><ul>{selected.features.map(f => <li key={f}>{f}</li>)}</ul>
        <h3>Architecture overview</h3><div className="architecture">{selected.architecture.map((step, i) => <span key={step}>{i > 0 && <b>→</b>} {step}</span>)}</div>
        <p className="muted">The interface illustration and architecture overview are conceptual. Project screenshots were not supplied.</p>
      </div>
    </Modal>}
  </section>
}
