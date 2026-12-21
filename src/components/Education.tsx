import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function Education() {
  return (
    <section className="rows" id="education">
      <h2>Education & community</h2>
      <div className="row">
        <div><h3>Newton School of Technology</h3><small>Rishihood University · 2024 – 2028</small></div>
        <p>I study artificial intelligence and help lead DevClub, where I mentor developers and coordinate open-source, web and mobile projects.</p>
      </div>
      <Link className="row" href="/projects/neutron-2025">
        <h3>Neutron Fest <ArrowUpRight size={16} /></h3>
        <p>I worked on the festival website, including schedules for events, workshops and competitions.</p>
      </Link>
    </section>
  )
}
