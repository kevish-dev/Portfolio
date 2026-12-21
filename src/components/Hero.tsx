import LocalTime from './LocalTime'
import Link from 'next/link'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import Keycaps from './Keycaps'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="intro">
        <h1>Kevish Sewliya</h1>
        <p className="role">Software Engineer</p>
        <LocalTime />
        <p className="bio">I build backend systems and native macOS apps. My app <Link href="/projects/unchartedos">UnchartedOS</Link> keeps audio in sync across Macs. Over 200 people have registered on my coding practice platform, <Link href="/projects/love-leetcode">Love LeetCode</Link>.</p>
        <div className="actions">
          <Link className="solid" href="#work">View projects <ArrowDown size={16} /></Link>
          <Link className="quiet" href="/resume">Résumé <ArrowUpRight size={16} /></Link>
          <Link className="quiet" href="/contact">Get in touch</Link>
        </div>
      </div>
      <Keycaps />
    </section>
  )
}
