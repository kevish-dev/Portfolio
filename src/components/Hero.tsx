import Link from 'next/link'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import Keycaps from './Keycaps'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="intro">
        <h1>Kevish Sewliya</h1>
        <p className="role">Software Engineer</p>
        <p className="bio">I build backend systems, native Mac apps, and tools for developers. I like figuring out how things work under the hood.</p>
        <div className="actions">
          <Link className="solid" href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
          <Link className="quiet" href="#work">View work <ArrowDown size={16} /></Link>
        </div>
      </div>
      <Keycaps />
    </section>
  )
}
