import { feeds, publicRobots } from '@/lib/seo'
import { posts } from '@/library/catalog.mjs'
import StructuredData from '@/components/StructuredData'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import MotionMain from '@/components/MotionMain'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Work from '@/components/Work'
import Education from '@/components/Education'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

const flightPath = 'M0 156C76 211 200 112 154 81C111 53 68 196 222 120L259 99'

export const metadata: Metadata = { robots: publicRobots, alternates: { canonical: '/', types: { ...feeds, 'text/markdown': '/index.md' } } }

export default function Home() {
  return (
    <>
      <StructuredData page="Home" />
      <Header />
      <MotionMain className="wrap">
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <section className="rows">
          <div className="section-head"><h2>Engineering notes</h2><Link href="/blog">All notes ↗</Link></div>
          {Object.values(posts).slice(0, 2).map(post => (
            <Link className="row" href={'/' + post.path.slice(0,-1)} key={post.path}>
              <h3>{post.title}</h3><p>{post.description}</p>
            </Link>
          ))}
          <div className="resources">
            <Link href="/sync">Try audio sync</Link><Link href="/architecture">Explore architecture</Link>
            <Link href="/ask">Ask about my work</Link><Link href="/terminal">Terminal</Link>
            <Link href="/sitemap">All pages ↗</Link>
          </div>
        </section>
        <section className="contact-invite" aria-labelledby="invite-title">
          <div>
            <h2 id="invite-title">Let’s talk.</h2>
            <p>Have a project in mind or a question about my work?</p>
            <div className="actions">
              <Link className="solid" href="/contact">Send a message <ArrowUpRight size={17} /></Link>
              <Link className="quiet" href="/resume">Résumé <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <svg className="flight" viewBox="0 0 370 200" fill="none" aria-hidden="true">
            <defs>
              <mask id="flight-trail" maskUnits="userSpaceOnUse" x="-4" y="0" width="380" height="200">
                <path d={flightPath} className="flight-trace" pathLength="1" stroke="white" strokeWidth="5" strokeDasharray="1" />
              </mask>
            </defs>
            <path d={flightPath} mask="url(#flight-trail)"
              stroke="#ed8547" strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round" />
            <g className="flight-position">
              <g className="plane" strokeLinejoin="round">
                <path d="M203 66L339 23L277 97Z" fill="#ff8a42" />
                <path d="M250 86L339 23L264 130Z" fill="#c44200" />
                <path d="M264 130L267 97L288 105Z" fill="#e85a04" />
                <path d="M267 97L339 23L315 120Z" fill="#ff670d" />
              </g>
            </g>
          </svg>
        </section>
      </MotionMain>
      <Footer home />
    </>
  )
}
