import { useEffect, useState } from 'react'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { Github } from '../components/BrandIcons'
import { person } from '../data/portfolio'
import { SectionHeading } from '../components/Shared'

type Repository = { id: number; name: string; description: string | null; language: string | null; html_url: string; updated_at?: string; fork?: boolean }
// Public repositories verified on the profile. Used if the API is unavailable.
const snapshot: Repository[] = [
  { id: 1, name: 'GEN-AI-Chatbot', description: null, language: 'Python', html_url: 'https://github.com/vishnu75course-dot/GEN-AI-Chatbot' },
  { id: 2, name: 'finance-management', description: null, language: 'TypeScript', html_url: 'https://github.com/vishnu75course-dot/finance-management' },
  { id: 3, name: 'finflow', description: null, language: 'TypeScript', html_url: 'https://github.com/vishnu75course-dot/finflow' },
  { id: 4, name: 'techconnect-it-service-management', description: 'IT service management', language: 'JavaScript', html_url: 'https://github.com/vishnu75course-dot/techconnect-it-service-management' },
]

export function DeveloperJourney() {
  const [repos, setRepos] = useState<Repository[]>(snapshot)
  const [status, setStatus] = useState('Loading public activity')
  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 9000)
    fetch('https://api.github.com/users/vishnu75course-dot/repos?sort=updated&per_page=12', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('GitHub unavailable')
        return response.json() as Promise<Repository[]>
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('Unexpected response')
        setRepos(data.filter(repo => !repo.fork))
        setStatus('Live public repositories')
      })
      .catch(() => setStatus('Saved public repository snapshot'))
      .finally(() => window.clearTimeout(timer))
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [])
  return <section className="section shell" id="journey">
    <SectionHeading index="07" label="MY DEVELOPER JOURNEY" title="From Ideas to Repositories." />
    <div className="dashboard card reveal">
      <div className="dashboard-head"><div><Github size={23} /><span>{status}</span></div><a className="button button-secondary" href={person.github} target="_blank" rel="noreferrer">GitHub Profile <ArrowUpRight size={16} /></a></div>
      {repos.length ? <div className="repo-grid">{repos.map(repo => <a className="repo-card" key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer">
        <div><GitBranch size={17} /><ArrowUpRight size={16} /></div><h3>{repo.name}</h3>
        <p>{repo.description || 'No repository description provided.'}</p>
        <small>{repo.language || 'Language not specified'}{repo.updated_at && ` · Updated ${new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}`}</small>
      </a>)}</div> : <p className="muted">No public repositories are currently listed.</p>}
    </div>
  </section>
}
