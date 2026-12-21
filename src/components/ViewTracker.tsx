'use client'

import { Analytics } from '@vercel/analytics/next'
import { track } from '@vercel/analytics'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

let firstView = true

// Sends one anonymous page view per route change. No cookies, no IDs stored in the browser.
export default function ViewTracker({ countHomepage, analytics }: { countHomepage: boolean; analytics: boolean }) {
  const pathname = usePathname()

  useEffect(() => {
    if (!analytics || !pathname || pathname.startsWith('/admin')) return
    const project = pathname.match(/^\/projects\/([a-z0-9-]+)$/)?.[1]
    if (project) track('Case study opened', { project })
    function record(event: MouseEvent) {
      if (!event.isTrusted || !(event.target instanceof Element)) return
      const action = event.target.closest<HTMLAnchorElement>('a[data-action]')?.dataset.action
      if (action === 'resume') track('Resume downloaded')
      if (project && action === 'release') track('Release opened', { project })
      if (project && action === 'repository') track('Repository opened', { project })
    }
    document.addEventListener('click', record, true)
    return () => document.removeEventListener('click', record, true)
  }, [pathname, analytics])

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return
    // The external referrer only applies to the first page of a visit.
    if (pathname === '/' && countHomepage) {
      fetch('/api/views', {method: 'POST'}).catch(() => {})
    }
    const referrer = firstView ? document.referrer : ''
    firstView = false
    const body = JSON.stringify({ path: pathname, referrer })
    if (navigator.sendBeacon?.('/api/track', new Blob([body], { type: 'application/json' }))) return
    fetch('/api/track', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(() => {})
  }, [pathname, countHomepage])

  return !analytics || pathname?.startsWith('/admin') ? null : <Analytics />
}
