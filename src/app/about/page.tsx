import Link from 'next/link'
import PageShell from '@/components/PageShell'
import Education from '@/components/Education'
import GitHubContributions from '@/components/GitHubContributions'
import { SITE_NAME, SITE_URL } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About',
  description: 'Kevish Sewliya, software engineer and student at Newton School of Technology, Rishihood University. My work in backend systems, Mac apps and open source.',
  path: '/about',
  type: 'profile',
})

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
}

export default function AboutPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>About me</h1>
      <div className="about-bio flex max-w-2xl flex-col gap-5">
        <p>I’m Kevish Sewliya, a software engineer. I got interested in native Mac development because I wanted to see what else the lock screen could do. That question turned into <Link href="/projects/unchartedos">UnchartedOS</Link>, a music app that can also play audio across nearby Macs.</p>
        <p>I work with clients on booking platforms and the tools their teams use to manage payments and day-to-day operations. During my internships I worked on pricing at Kixar and academic document processing at SortMyPrep.</p>
        <p>I built <Link href="/projects/love-leetcode">Love LeetCode</Link> for people practicing algorithms. More than 200 people have registered. I also helped build <Link href="/projects/dcode">DCODE</Link> with a fellow developer at DevClub so students could keep contributing to open source throughout the year.</p>
      </div>
      <Education />
      <section className="rows">
        <h2>Open source</h2>
        <p className="about-bio mb-6">During Hacktoberfest 2024, I opened six pull requests across four repositories. Two were merged.</p>
        <GitHubContributions />
      </section>
    </PageShell>
  )
}
