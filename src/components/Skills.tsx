import Filters from './Filters'
import { stack } from '@/library/content.mjs'
import { AudioLines, Braces, ScanText, Server, ChevronDown } from 'lucide-react'

const tools = [
  { area: 'Backend & infrastructure', icon: Server, technologies: 'Node.js, Python, Go, PostgreSQL, Redis, Docker, AWS' },
  { area: 'Native Mac apps', icon: AudioLines, technologies: 'Swift, SwiftUI, AppKit, Core Audio' },
  { area: 'Web products', icon: Braces, technologies: 'TypeScript, React, Next.js, Tailwind CSS' },
  { area: 'Document processing', icon: ScanText, technologies: 'Django REST Framework, PaddleOCR, Google Cloud Vision' },
]

export default function Skills() {
  return (
    <section className="rows" id="skills">
      <h2>Tools I use</h2>
      <div className="tool-list">
        {tools.map(({ area, icon: Icon, technologies }) => (
          <div key={area}>
            <Icon size={21} aria-hidden="true" />
            <div><h3>{area}</h3><p>{technologies}</p></div>
          </div>
        ))}
      </div>
      <details className="skill-details">
        <summary>Full skills list <ChevronDown size={16} aria-hidden="true" /></summary>
        <div className="mt-4">
          <p className="mt-3 text-sm leading-6 text-neutral-600"><strong>Core</strong> · JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, Tailwind CSS, HTML, CSS, Git, GitHub</p>
          <p className="mt-3 text-sm leading-6 text-neutral-600"><strong>Working knowledge</strong> · Python, MongoDB, PostgreSQL, Prisma, Supabase, Firebase, Appwrite, Redis, Zustand, Axios, Chart.js, Jest, GraphQL, Django, FastAPI, Docker, GitHub Actions, Nginx, Postman, Linux, Ubuntu, NPM, Yarn, Bun, Heroku, DigitalOcean, C++, Java</p>
          <p className="mt-3 text-sm leading-6 text-neutral-600"><strong>Learning</strong> · Go, Rust, AWS, Google Cloud, Azure, Kubernetes, Helm, Grafana, Prometheus, TensorFlow, NumPy, Pandas, Kaggle</p>
        </div>
        <Filters target="technology-links" options={Object.keys(stack)} />
        <div id="technology-links" className="tech resources">
          {Object.entries(stack).flatMap(([kind, entries]) => Object.entries(entries).map(([name, url]) =>
            <a key={name} data-kind={kind} href={'https://' + url}>{name} ↗</a>
          ))}
        </div>
      </details>
    </section>
  )
}
