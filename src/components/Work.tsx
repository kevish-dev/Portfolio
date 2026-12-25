import Filters from './Filters'
import { projects as catalog } from '@/library/content.mjs'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/data/projects'
import ListenPreview from './ListenPreview'
import FeaturedPreview from './FeaturedPreview'
import { CheckpointArt, SessionArt } from './ProjectArt'

const category = (slug: string) => catalog.find(p => p.slug === slug)?.type

function Featured({ project }: { project: Project }) {
  const { preview } = project
  return (
    <article className="featured" data-kind={category(project.slug)}>
      <Link href={`/projects/${project.slug}`}>
        <h3>{project.title} <ArrowUpRight size={18} /></h3>
        <p>{project.summary}</p>
      </Link>
      {preview && project.image && project.imageAlt && project.liveDemo && (
        <FeaturedPreview title={project.title} href={project.liveDemo}
          image={project.image} alt={project.imageAlt} preview={preview}>
          {preview === 'checkpoint' ? <CheckpointArt /> : <ListenPreview />}
        </FeaturedPreview>
      )}
      {project.slug === 'peersupport' && <SessionArt />}
    </article>
  )
}

export default function Work({ archive = false }: { archive?: boolean }) {
  const featured = projects.slice(0, 3)
  return (
    <section id="work">
      {archive ? <><h1>Projects</h1><p className="about-bio max-w-2xl">How I save unfinished work, keep music in sync across Macs and connect a mentor’s calendar to a live call. Explore the working examples in the featured case studies.</p></> : (
        <div className="section-head">
          <h2>Selected work</h2>
          <Link href="/projects">All projects <ArrowRight size={16} /></Link>
        </div>
      )}
      {archive && <Filters target="work" options={Array.from(new Set(catalog.map(p => p.type)))} />}
      <div className="work-grid" data-collection>
        {featured.map(project => <Featured key={project.slug} project={project} />)}
      </div>
      {archive && (
        <div className="rows" data-collection>
          <h2>More projects</h2>
          {projects.slice(featured.length).map(project => (
            <Link className="row" data-kind={category(project.slug)} key={project.slug} href={`/projects/${project.slug}`}>
              <h3>{project.title} <ArrowUpRight size={16} /></h3>
              <p>{project.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
