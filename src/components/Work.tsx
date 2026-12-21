import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/data/projects'
import ListenPreview from './ListenPreview'

function ProjectArt({ slug }: { slug: string }) {
  if (slug === 'unchartedos') return <ListenPreview />
  if (slug === 'dcode') {
    return (
      <div className="art branches" aria-hidden="true">
        <svg viewBox="0 0 400 210" fill="none">
          <g strokeWidth="2.5">
            <path d="M-10 140H410" stroke="#bebfbc"/>
            <path d="M50 140C115 140 96 68 156 68H229C291 68 271 140 345 140" stroke="#ff670d"/>
          </g>
          {[50, 182, 345].map(x => <circle cx={x} cy="140" r="9" fill="white" stroke="#babbb8" strokeWidth="4" key={x}/>)}
          <g className="commits" fill="white" stroke="#ff670d" strokeWidth="5">
            <circle cx="156" cy="68" r="11"/><circle cx="229" cy="68" r="11"/>
          </g>
        </svg>
      </div>
    )
  }
  return (
    <div className="art code" aria-hidden="true">
      <div><span>function</span> solve(input) {'{'}<br />&nbsp;&nbsp;<span>return</span> input.sort()<br />{'}'}<i /></div>
    </div>
  )
}

function Featured({ project }: { project: Project }) {
  return (
    <article className="featured">
      <ProjectArt slug={project.slug} />
      <Link href={`/projects/${project.slug}`}>
        <h3>{project.title} <ArrowUpRight size={18} /></h3>
        <p>{project.summary}</p>
      </Link>
    </article>
  )
}

export default function Work({ archive = false }: { archive?: boolean }) {
  const featured = projects.slice(0, 3)
  return (
    <section id="work">
      {archive ? <h1>Projects</h1> : (
        <div className="section-head">
          <h2>Selected work</h2>
          <Link href="/projects">All projects <ArrowRight size={16} /></Link>
        </div>
      )}
      <div className="work-grid">
        {featured.map(project => <Featured key={project.slug} project={project} />)}
      </div>
      {archive && (
        <div className="rows">
          <h2>More projects</h2>
          {projects.slice(featured.length).map(project => (
            <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
              <h3>{project.title} <ArrowUpRight size={16} /></h3>
              <p>{project.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
