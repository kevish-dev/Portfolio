import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Work from '@/components/Work'
import Education from '@/components/Education'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <Analytics />
      <Header />
      <main className="wrap">
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Education />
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
            <path d="M0 156C76 211 200 112 154 81C111 53 68 196 222 120L259 99"
              stroke="#ed8547" strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round" />
            <g className="plane" strokeLinejoin="round">
              <path d="M203 66L339 23L277 97Z" fill="#ff8a42" />
              <path d="M250 86L339 23L264 130Z" fill="#c44200" />
              <path d="M264 130L267 97L288 105Z" fill="#e85a04" />
              <path d="M267 97L339 23L315 120Z" fill="#ff670d" />
            </g>
          </svg>
        </section>
      </main>
      <Footer home />
    </>
  )
}
