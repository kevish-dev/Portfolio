'use client'

import Image from 'next/image'
import { ArrowUpRight, AudioLines, GitBranch, ImageIcon } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { enterView } from './MotionMain'

type Props = {
  title: string
  href: string
  image: string
  alt: string
  preview: 'checkpoint' | 'audio'
  children: ReactNode
}

export default function FeaturedPreview({ title, href, image, alt, preview, children }: Props) {
  const [demo, setDemo] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const checkpoint = preview === 'checkpoint'
  const Icon = demo ? ImageIcon : checkpoint ? GitBranch : AudioLines

  useLayoutEffect(() => {
    const scene = stage.current?.firstElementChild
    if (!demo || !scene) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => enterView(scene))
    return () => media.revert()
  }, [demo])

  return <div className="featured-preview">
    <div className="preview-actions">
      <a href={href} aria-label={`Visit ${title} website`}>Live site <ArrowUpRight size={15}/></a>
      <button type="button" onClick={() => setDemo(!demo)}>
        <Icon size={15}/> {demo ? 'Show screenshot' : checkpoint ? 'Show checkpoint' : 'Audio preview'}
      </button>
    </div>
    <div className="preview-stage" ref={stage}>
      {demo ? children : (
        <Image src={image} alt={alt} width={1440} height={900}
          sizes={checkpoint ? '(max-width: 1050px) 88vw, 924px' : '(max-width: 760px) 88vw, 450px'} />
      )}
    </div>
  </div>
}
