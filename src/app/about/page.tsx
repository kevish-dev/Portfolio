import { projects } from '@/library/content.mjs'
import StructuredData from '@/components/StructuredData'
import Banner from '@/components/Banner'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import Education from '@/components/Education'
import GitHubContributions from '@/components/GitHubContributions'
import about from '@/generated/about.json'
import Library from '@/components/Library'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About Kevish Sewliya — Software Engineer',
  description: 'Kevish Sewliya, software engineer and student at Newton School of Technology, Rishihood University. My work in backend systems, Mac apps and open source.',
  path: '/about',
  type: 'profile',
})

export default function AboutPage() {
  return (
    <PageShell>
      <StructuredData page="About" />
      <Banner />
      <div className="about-bio flex max-w-2xl flex-col gap-5">
        <p>I’m Kevish Sewliya, a software engineer in India. I build backend systems, native Mac apps and developer tools. I’ve also worked on booking platforms for clients, pricing at Kixar and document processing at SortMyPrep.</p>
        <p>I built <Link href="/projects/context-portal">Context-Portal</Link> to keep track of unfinished coding tasks and <Link href="/projects/unchartedos">UnchartedOS</Link> to share audio across Macs. For <Link href="/projects/peersupport">PeerSupport</Link>, I connected mentor bookings to payments and video sessions.</p>
      </div>
      <Library html={about} />
      <Education />
      <section className="rows">
        <h2>Open source</h2>
        <p className="about-bio mb-6">During Hacktoberfest 2024, I opened six pull requests across four repositories. Two were merged.</p>
        <div className="resources">
          <a href="https://github.com/DCODE-HQ/DCODE-platform/pull/17">DCODE data model changes ↗</a>
          <a href="https://github.com/DCODE-HQ/DCODE-platform/pull/31">Contact page styling fix ↗</a>
        </div>
        <GitHubContributions order={projects.map(p => p.repositoryName || p.repo?.split('/').pop() || p.slug)} />
      </section>
    </PageShell>
  )
}
