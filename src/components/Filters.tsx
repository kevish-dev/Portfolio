'use client'

import { useState } from 'react'

export default function Filters({ options, target }: { options: string[]; target: string }) {
  const [active, setActive] = useState('All')
  return <div className="preferences" role="group" aria-label="Filter by category">
    {['All', ...options].map(option => (
      <button type="button" key={option} aria-pressed={option === active} onClick={() => {
        setActive(option)
        const group = document.getElementById(target)
        group?.querySelectorAll<HTMLElement>('[data-kind]').forEach(el => {
          el.hidden = option !== 'All' && el.dataset.kind !== option
        })
        group?.querySelectorAll<HTMLElement>('[data-collection]').forEach(el => {
          el.hidden = !el.querySelector('[data-kind]:not([hidden])')
        })
      }}>{option}</button>
    ))}
  </div>
}
