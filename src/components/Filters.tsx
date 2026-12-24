'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Filters({ options, target }: { options: string[]; target: string }) {
  const [active, setActive] = useState('All')
  const motion = useRef<gsap.MatchMedia | null>(null)
  useEffect(() => () => motion.current?.revert(), [])

  function filter(option: string) {
    const group = document.getElementById(target)
    if (!group || option === active) return
    setActive(option)
    motion.current?.revert()
    const items = Array.from(group.querySelectorAll<HTMLElement>('[data-kind]'))
    const before = new Map(items.filter(item => !item.hidden).map(item => [item, item.getBoundingClientRect()]))

    // Update the accessible list immediately. Only the visual reflow is animated.
    for (const item of items) item.hidden = option !== 'All' && item.dataset.kind !== option
    group.querySelectorAll<HTMLElement>('[data-collection]').forEach(collection => {
      collection.hidden = !collection.querySelector('[data-kind]:not([hidden])')
    })

    const media = gsap.matchMedia()
    motion.current = media
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const visible = items.filter(item => !item.hidden).map(item => {
        const rect = item.getBoundingClientRect()
        const prev = before.get(item)
        return { item, x: prev ? prev.left - rect.left : 0, y: prev ? prev.top - rect.top : 10, entering: !prev }
      })
      visible.forEach(({ item, x, y, entering }, index) => {
        if (!entering && !x && !y) return
        const slide = !entering && Math.abs(y) < 320
        gsap.from(item, {
          x: slide ? x : 0, y: slide ? y : 10, opacity: slide ? 1 : .35,
          duration: .32, delay: slide ? 0 : Math.min(index, 6) * .025,
          ease: 'power3.out', clearProps: 'transform,opacity',
        })
      })
    })
  }

  return <div className="preferences" role="group" aria-label="Filter by category">
    {['All', ...options].map(option => (
      <button type="button" key={option} aria-pressed={option === active} onClick={() => filter(option)}>{option}</button>
    ))}
  </div>
}
