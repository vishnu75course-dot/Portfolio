import { BrainCircuit, Layers3, Code2 } from 'lucide-react'
import { person } from '../data/portfolio'
import { SectionHeading } from '../components/Shared'
import { SceneFrame } from '../components/SceneFrame'
import { ResumeButton } from './Hero'

export function About() {
  return <section id="about" className="section shell">
    <SectionHeading index="01" label="ABOUT ME" title="Turning Ideas Into Intelligent Solutions." />
    <div className="about-grid">
      <div className="about-copy reveal">
        <div className="profile-line"><div><strong>{person.name}</strong><span>AI & Data Science · Class of 2027</span></div></div>
        <p>{person.objective}</p>
        <ResumeButton />
      </div>
      <div className="about-visual reveal">
        <div className="about-portrait"><img src={person.portrait} alt="Vishnu Prasath S" width="1000" height="1000" loading="lazy" /></div>
        <SceneFrame variant="cube" />
        <span className="visual-caption"><i /> NETWORK MODEL</span>
      </div>
    </div>
    <div className="highlight-grid">
      {[
        [BrainCircuit, 'AI & Machine Learning', 'Predictive models and data-driven applications.'],
        [Layers3, 'Generative AI & LLMs', 'Retrieval-augmented applications with LangChain.'],
        [Code2, 'Full-Stack Development', 'Responsive interfaces with database-backed content.'],
      ].map(([Icon, title, description]) => {
        const HighlightIcon = Icon as typeof BrainCircuit
        return <article className="highlight card reveal" key={String(title)}><HighlightIcon size={24} /><h3>{String(title)}</h3><p>{String(description)}</p></article>
      })}
    </div>
  </section>
}
