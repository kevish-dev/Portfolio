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
        <p className="bio">I build developer tools, native apps and backend systems. I made <Link href="/projects/context-portal">Context-Portal</Link> to resume interrupted Codex tasks and <Link href="/projects/unchartedos">UnchartedOS</Link> to play music in sync across Macs.</p>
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
