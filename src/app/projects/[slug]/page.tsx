import CaseExample from '@/components/CaseExamples'
import StructuredData from '@/components/StructuredData'
import { cases } from '@/library/cases.mjs'
import { label, absolute } from '@/library/catalog.mjs'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { PracticeExample, SyncTimeline, WorkoutExample } from '@/components/ProjectDemos'
import PageShell from '@/components/PageShell'
import { projects, getProject } from '@/data/projects'
import { SITE_URL, SITE_NAME } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

type Props = { params: { slug: string } }

export function generateMetadata({ params }: Props) {
  const project = getProject(params.slug)
  if (!project) return {}
  const study = cases[project.slug as keyof typeof cases]
  return pageMetadata({
    title: study.title, description: study.description,
    path: '/projects/' + project.slug, type: 'article', card: project.slug,
  })
}

const mac = 'https://github.com/kevish-dev/UnchartedOS'
const dcode = 'https://github.com/DCODE-HQ/DCODE-platform'

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug)
  if (!project) notFound()
  const { slug, title, sourceCode, liveDemo } = project
  const study = cases[slug as keyof typeof cases]
  const next = projects[projects.indexOf(project) + 1]
  const isMac = slug === 'unchartedos'
  const festival = slug === 'neutron-2025'
  const screenshot = project.image && project.imageAlt && slug !== 'love-leetcode' && (
    <Image src={project.image} alt={project.imageAlt} width={project.preview ? 1440 : 1024}
      height={project.preview ? 900 : slug === 'dcode' ? 560 : slug === 'health-up' ? 578 : 576}
      priority sizes="(max-width: 800px) 90vw, 740px" />
  )

  return <PageShell>
    <StructuredData page={slug} />
    <article className="case-study">
      <Link href="/projects" className="back-link">← Projects</Link>
      <h1>{title}</h1>
      <p className="byline"><Link href="/about">{SITE_NAME}</Link> · {study.role}</p>
      <p className="case-lead">{project.description}</p>
      {isMac && <p className="caption">Release 1.2.0 requires Apple silicon and macOS 26.5 or later. Hosting needs system audio recording permission. Both Macs need local network access.</p>}
      {slug === 'love-leetcode' && <p><strong>200+ registrations by December 2026.</strong> The hosted problem list was unavailable when I checked. Try the local exercise below.</p>}
      {slug === 'health-up' && <p>The public landing page uses sample figures, including the 2M+ user count. Workouts and personal progress require sign-in.</p>}
      <div className="resources case-links">
        {liveDemo && <a className="solid" href={liveDemo}>{festival ? 'Windows 95 design' : slug === 'health-up' ? 'View landing page' : 'Visit ' + title} <ArrowUpRight size={16}/></a>}
        {isMac && <a data-action="release" href={mac + '/releases/latest'}>Get UnchartedOS <ArrowUpRight size={16}/></a>}
        {sourceCode && <a href={sourceCode} data-action="repository">Source on GitHub ↗</a>}
        {slug === 'love-leetcode' && <a href="https://github.com/kevish-dev/love-leetcode-backend" data-action="repository">Backend ↗</a>}
        {isMac && <a href="#sync">See how sync works ↓</a>}
        {festival && <a href="https://neutron2-0-retro.vercel.app/">Retro design ↗</a>}
        {slug === 'dcode' && <a href={dcode + '/pull/17'}>My data model changes ↗</a>}
      </div>
      {!project.preview && <CaseExample slug={slug} />}
      {screenshot && (
        <figure>
          {project.preview && liveDemo
            ? <a href={liveDemo} aria-label={`Visit ${title} website`}>{screenshot}</a>
            : screenshot}
          <figcaption>{festival ? 'Neutron 2.0 · Windows 95 design with desktop-style navigation.' : project.imageAlt}</figcaption>
        </figure>
      )}
      {project.preview && <CaseExample slug={slug} />}
      {slug === 'love-leetcode' && <PracticeExample />}
      {isMac && <>
        <figure>
          <Image src="/images/unchartedos-lyrics.png" width={3024} height={1964} alt="UnchartedOS expanded lyrics beside the music controls" sizes="(max-width: 800px) 90vw, 740px" />
          <figcaption>Synced lyrics follow the track position. Selecting a timed line seeks in the original app.</figcaption>
        </figure>
        <SyncTimeline />
        <div className="resources">
          <Link href="/blog/listen-together">Why the host waits →</Link>
          <a href={mac + '#sync-and-troubleshooting'}>Setup and troubleshooting ↗</a>
          <a href={mac + '/blob/v1.2.0/UnchartedOS/ListeningSession/ListeningAudio.swift#L252-L255'}>Scheduling code ↗</a>
        </div>
      </>}
      {slug === 'health-up' && <WorkoutExample />}
      {festival && <figure>
        <Image src="/images/university-fest.webp" width={1024} height={577} alt="Retro Neutron 2.0 site with countdown and registration" sizes="(max-width: 800px) 90vw, 740px" />
        <figcaption>The retro version puts the countdown and registration first. Both designs cover the same festival.</figcaption>
      </figure>}
      {project.problem && <section><h2>The problem</h2><p>{project.problem}</p></section>}
      {study.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <section><h2>Tools I used</h2><p>{project.technologies.join(' · ')}</p></section>
      <section><h2>Related reading</h2><div className="resources">
        {study.related.map(key => <Link key={key} href={absolute(key).slice(SITE_URL.length)}>{label(key)} →</Link>)}
        {slug === 'neutron-2025' && <Link href="/before-after">Compare both designs →</Link>}
      </div></section>
      {next && <Link className="next-study" href={'/projects/' + next.slug}>
        <span>Next project</span><strong>{next.title} →</strong>
      </Link>}
    </article>
  </PageShell>
}
