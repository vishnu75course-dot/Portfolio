import { BrainCircuit, ChartNoAxesCombined, Code2, Database, Wrench, Users } from 'lucide-react'
import { SiPython, SiHtml5, SiJavascript, SiMysql, SiPostgresql, SiSupabase, SiGit, SiGithub, SiLangchain } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa6'
import { skills } from '../data/portfolio'
import { SectionHeading } from '../components/Shared'

const icons = { code: Code2, brain: BrainCircuit, database: Database, chart: ChartNoAxesCombined, tools: Wrench, people: Users }
const technologyIcons: Record<string, typeof SiPython> = {
  Python: SiPython, HTML5: SiHtml5, CSS3: FaCss3Alt, JavaScript: SiJavascript,
  MySQL: SiMysql, PostgreSQL: SiPostgresql, Supabase: SiSupabase,
  Git: SiGit, GitHub: SiGithub, LangChain: SiLangchain,
}

export function Skills() {
  return <section id="skills" className="section section-band">
    <div className="shell">
      <SectionHeading index="02" label="TECHNICAL SKILLS" title="Tech Stack & Expertise" />
      <div className="skills-grid">{skills.map(skill => {
        const Icon = icons[skill.icon as keyof typeof icons]
        return <article className="skill-card card reveal" key={skill.category}>
          <div className="card-icon"><Icon size={22} /></div><h3>{skill.category}</h3>
          <div className="tags">{skill.items.map(item => {
            const TechnologyIcon = technologyIcons[item]
            return <span key={item}>{TechnologyIcon && <TechnologyIcon aria-hidden="true" />} {item}</span>
          })}</div>
        </article>
      })}</div>
    </div>
  </section>
}
