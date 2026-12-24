'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Command, Menu, Search, X } from 'lucide-react'
import { SoundButton } from './InteractionAudio'
import { projects } from '@/data/projects'
import { socialUrls } from '@/data/site'

const navigation = [
  { name: 'Work', href: '/projects' },
  { name: 'Notes', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Résumé', href: '/resume' },
  { name: 'Contact', href: '/contact' },
]

const destinations = [
  { name: 'Home', href: '/' },
  { name: 'All pages', href: '/sitemap' },
  ...navigation,
  { name: 'Experience', href: '/experience' },
  { name: 'Tools and skills', href: '/#skills' },
  { name: 'Education and community', href: '/#education' },
  ...projects.map(project => ({ name: project.title, href: '/projects/' + project.slug })),
  { name: 'GitHub', href: socialUrls.github },
  { name: 'LinkedIn', href: socialUrls.linkedin },
]

export function Mark() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" fill="currentColor">
      {Array.from({ length: 12 }, (_, index) => (
        <path key={index} d="M18 1h5l-1 14h-4z" transform={`rotate(${index * 30} 20 20)`} />
      ))}
    </svg>
  )
}

export default function Header() {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [pages, setPages] = useState<{ title: string; path: string; text: string }[]>([])
  const words = query.toLowerCase().trim().split(/\s+/)
  const contains = (text: string) => words.every(word => text.toLowerCase().includes(word))
  const matches = destinations.filter(item => contains(item.name))
  if (query.trim()) {
    const hits = pages.filter(p => contains(p.title + ' ' + p.text))
      .sort((a, b) => Number(contains(b.title)) - Number(contains(a.title)))
    for (const hit of hits) {
      if (!matches.some(m => m.href === hit.path)) matches.push({ name: hit.title, href: hit.path })
    }
  }

  useEffect(() => {
    if (!query || pages.length) return
    const controller = new AbortController()
    fetch('/palette.json', { signal: controller.signal }).then(r => r.json()).then(setPages).catch(() => {})
    return () => controller.abort()
  }, [query, pages.length])

  useEffect(() => {
    const panel = dialog.current
    if (!panel) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = gsap.fromTo(panel, { scale: .97, y: -10, opacity: .55 },
        { scale: 1, y: 0, opacity: 1, duration: .28, ease: 'power3.out', paused: true, immediateRender: false })
      const onOpen = () => { if (panel.open) reveal.restart() }
      panel.addEventListener('toggle', onOpen)
      return () => panel.removeEventListener('toggle', onOpen)
    })
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (panel.open) panel.close()
        else panel.showModal()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => {
      document.removeEventListener('keydown', shortcut)
      media.revert()
    }
  }, [])

  return (
    <header className="site-header wrap">
      <Link href="/" id="top" className="signature" aria-label="Kevish Sewliya, home"><Mark />kevish.dev</Link>
      <nav aria-label="Main">
        {navigation.map(({ name, href }) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
            {name}{href === '/contact' && <ArrowUpRight size={15} />}
          </Link>
        ))}
        <SoundButton compact />
        <button type="button" id="quick-links" aria-label="Open quick links" aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}>
          <Command size={14} /><span>K</span><Menu size={22} />
        </button>
      </nav>
      <dialog ref={dialog} aria-label="Quick links" className="quick-links"
        onClose={() => { setQuery(''); setSelected(0) }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div>
          <div className="search-row">
            <Search size={19} />
            <input autoFocus aria-label="Find a page or project" placeholder="Find a page or project…"
              value={query} onChange={event => { setQuery(event.target.value); setSelected(0) }}
              onKeyDown={event => {
                if (!matches.length) return
                if (event.key === 'Enter') dialog.current?.querySelector<HTMLAnchorElement>('[data-selected]')?.click()
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault()
                  const step = event.key === 'ArrowDown' ? 1 : -1
                  const next = (selected + step + matches.length) % matches.length
                  setSelected(next)
                  dialog.current?.querySelectorAll('a')[next].scrollIntoView({ block: 'nearest' })
                }
              }} />
            <button aria-label="Close quick links" onClick={() => dialog.current?.close()}><X size={18} /></button>
          </div>
          <div className="destinations">
            {matches.map((item, index) => (
              <Link prefetch={false} key={item.href} href={item.href} data-selected={selected === index || undefined}
                onClick={() => dialog.current?.close()} onPointerMove={() => setSelected(index)}>
                {item.name}<ArrowUpRight size={16} />
              </Link>
            ))}
            {!matches.length && <p>No matching pages or projects.</p>}
          </div>
        </div>
      </dialog>
    </header>
  )
}
