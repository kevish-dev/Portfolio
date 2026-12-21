'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import Image from 'next/image'

export default function Banner() {
  const [moving, setMoving] = useState(false)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      try { setMoving(!motion.matches && localStorage.getItem('banner') !== 'paused') } catch {}
    }
    update()
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])

  return <>
    <div className="banner" data-moving={moving}>
      <Image priority src="/images/sunset.webp" alt="" width={2172} height={724} sizes="(max-width:1024px) 90vw, 924px" />
      {Array.from({ length: 32 }, (_, i) => <i key={i} aria-hidden="true" style={{
        left: (i * 31 % 100) + '%', top: (i * 53 % 100) + '%', animationDelay: -i * 0.7 + 's',
      }} />)}
      <button aria-label={moving ? 'Pause animation' : 'Play animation'} onClick={() => {
        setMoving(!moving)
        try { localStorage.setItem('banner', moving ? 'paused' : 'playing') } catch {}
      }}>{moving ? <Pause size={16} /> : <Play size={16} />}</button>
    </div>
    <div className="profile">
      <Image src="/images/avatar.webp" width={104} height={104} alt="Kevish Sewliya" />
      <h1>About me</h1>
    </div>
  </>
}
