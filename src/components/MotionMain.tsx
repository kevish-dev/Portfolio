'use client'

import { useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

function animateKeyboard(board: HTMLElement, signal: AbortSignal) {
  const keys = board.querySelectorAll<HTMLElement>('.key')
  const hint = board.querySelector<HTMLElement>('.key-hint')!
  const wave = board.querySelector<SVGPathElement>('.key-wave')!
  const pulse = gsap.timeline({ paused: true })
    .fromTo(wave, { scale: .82, opacity: .85, svgOrigin: '200 171' },
      { scale: 1.13, opacity: 0, duration: .65, ease: 'power2.out', immediateRender: false })
  const label = gsap.fromTo(hint, { y: 4, opacity: 0 },
    { y: 0, opacity: 1, duration: .18, ease: 'power2.out', paused: true })

  gsap.timeline()
    .from(keys, { y: -32, opacity: .4, stagger: .075, ease: 'back.out(2)', duration: .57, clearProps: 'transform,opacity' })
    .call(() => pulse.restart(), [], .45)

  for (const key of keys) {
    // Use the shared label instead of also showing a delayed native tooltip.
    const title = key.title
    key.removeAttribute('title')
    signal.addEventListener('abort', () => { key.title = title })
    const show = () => {
      hint.textContent = key.getAttribute('aria-label')
      label.restart()
      pulse.restart()
    }
    const hide = () => label.reverse()
    key.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show()
    }, { signal })
    key.addEventListener('pointerleave', hide, { signal })
    key.addEventListener('focus', () => { if (key.matches(':focus-visible')) show() }, { signal })
    key.addEventListener('blur', hide, { signal })
    key.addEventListener('pointerdown', () => pulse.restart(), { signal })
  }
  signal.addEventListener('abort', () => { hint.textContent = '' })
}

// Sample the same curve as the dashed trail so the fold stays on the line at every size.
function flyPlane(svg: Element) {
  const trace = svg.querySelector<SVGPathElement>('.flight-trace')!
  const plane = svg.querySelector<SVGGElement>('.flight-position')!
  const length = trace.getTotalLength()
  const end = trace.getPointAtLength(length)
  const heading = (distance: number) => {
    const a = trace.getPointAtLength(Math.max(0, distance - 1))
    const b = trace.getPointAtLength(Math.min(length, distance + 1))
    return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
  }
  const restingAngle = heading(length)
  const flight = { progress: 0 }
  gsap.to(flight, {
    progress: 1, duration: 1.45, ease: 'power1.inOut',
    onUpdate() {
      const t = flight.progress
      const point = trace.getPointAtLength(t * length)
      const angle = heading(t * length) - restingAngle
      const size = .22 + .78 * t ** 4
      trace.setAttribute('stroke-dashoffset', String(1 - t))
      plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle}) scale(${size}) translate(${-end.x} ${-end.y})`)
    },
  })
}

function checkpointPulse(scene: Element) {
  return gsap.fromTo(scene.querySelectorAll('.checkpoint-signals path'),
    { attr: { 'stroke-dashoffset': .045 } },
    { attr: { 'stroke-dashoffset': -1 }, duration: .94, stagger: .07, ease: 'power1.inOut', overwrite: 'auto' })
}

function enterView(element: Element) {
  if (element.matches('.flight')) return flyPlane(element)
  const select = gsap.utils.selector(element)
  const timeline = gsap.timeline({ defaults: { duration: .45, ease: 'power3.out' } })
  if (element.matches('.checkpoint-scene')) {
    timeline.add(checkpointPulse(element), 0)
      .from(select('.checkpoint-page > div'), { x: -12, opacity: .3, stagger: .08 }, .12)
      .from(select('.checkpoint-page footer b'), { scale: .6, opacity: 0, ease: 'back.out(2.5)' }, .57)
  } else if (element.matches('.music-scene')) {
    timeline.from(select('.landscape circle'), { y: 42, duration: .9 }, 0)
      .from(select('.player'), { y: 16, scale: .96, opacity: .6, clearProps: 'transform,opacity' }, .08)
      .from(select('.levels i'), { scaleY: .1, stagger: .012, ease: 'back.out(2)' }, .14)
  } else if (element.matches('.session-scene')) {
    timeline.from(select('.session-ticket div span'), { y: 10, opacity: .3, stagger: .065 })
      .from(select('[data-active=true]'), { scale: .85, ease: 'back.out(3)' }, .19)
      .from(select('footer'), { x: -8, opacity: .3 }, .3)
  } else {
    timeline.from(element, { y: 12, opacity: .55, clearProps: 'transform,opacity' })
  }
}

export default function MotionMain({ children, className }: { children: React.ReactNode; className: string }) {
  const root = useRef<HTMLElement>(null)
  const path = usePathname()
  useLayoutEffect(() => {
    const main = root.current!
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', context => {
      const events = new AbortController()
      const board = main.querySelector<HTMLElement>('.keyboard')
      if (board) animateKeyboard(board, events.signal)
      const demo = main.querySelector('.case-example .checkpoint-scene')
      if (demo) {
        const pulse = checkpointPulse(demo).pause()
        const changes = new MutationObserver(() => {
          if (demo.getAttribute('data-step') !== '0') pulse.restart()
          else pulse.pause(0)
        })
        changes.observe(demo, { attributes: true, attributeFilter: ['data-step'] })
        events.signal.addEventListener('abort', () => changes.disconnect())
      }
      const intro = main.querySelectorAll('.hero .intro > *, .case-study > :is(h1,.byline,.case-lead), .library .intro, .contact-content > h1, #work > h1')
      if (intro.length) gsap.from(intro, {
        y: 10, opacity: .65, stagger: .045, duration: .45, ease: 'power3.out', clearProps: 'transform,opacity',
      })

      // Only animate at entry. Offscreen content never depends on JS to be readable.
      if (!('IntersectionObserver' in window)) return () => events.abort()
      context.add('enter', enterView)
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (events.signal.aborted || !entry.isIntersecting) continue
          observer.unobserve(entry.target)
          context.enter(entry.target)
        }
      }, { threshold: .12 })
      main.querySelectorAll('.featured > :is(.checkpoint-scene,.music-scene,.session-scene), .flight, .rows:not([data-collection]) > .row, .tool-list > div, .case-study > section, .library .post')
        .forEach(element => observer.observe(element))
      return () => {
        observer.disconnect()
        events.abort()
        main.querySelector('.flight-position')?.removeAttribute('transform')
        main.querySelector('.flight-trace')?.removeAttribute('stroke-dashoffset')
      }
    })
    return () => media.revert()
  }, [path])
  return <main className={className} ref={root}>{children}</main>
}
