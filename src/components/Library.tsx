'use client'

import { excludedRepo } from '@/library/repositories.mjs'
import { useEffect, useRef } from 'react'

// html is built exclusively from the checked-in public templates, never from form or API data.
export default function Library({ html }: { html: string }) {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scope = container.current
    if (!scope?.querySelector('#tool,#print,#pulls,#activity')) return
    const script = document.createElement('script')
    script.src = '/lab.js'
    script.dataset.excludedRepo = excludedRepo.source
    scope.append(script)
    return () => script.remove()
  }, [html])

  return <div ref={container} className="library"><div dangerouslySetInnerHTML={{ __html: html }} /></div>
}
