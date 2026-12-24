'use client'

import Link from 'next/link'
import { CodeXml, Command, Mail } from 'lucide-react'
import { Mark } from './Header'

function Key({ orange = false, children }: { orange?: boolean; children: React.ReactNode }) {
  const base = orange ? 'orange' : 'pearl'
  return (
    <svg viewBox="-85 -53 170 144" aria-hidden="true">
      <g className="cap">
        <path fill={`url(#${base}-side)`} stroke={orange ? '#d64700' : '#c5c4c1'} strokeWidth=".8"
          d="M-69 -4L-8 -42Q0 -47 8 -42L69 -4Q73 -1 74 6L79 30Q81 40 73 45L11 85Q0 92 -11 85L-73 45Q-81 40 -79 30L-74 6Q-73 -1 -69 -4Z" />
        <path fill="none" stroke="#fff" opacity=".4" strokeWidth="1.4" d="M-78 31Q-79 38 -72 42L-10 82Q0 89 10 82L72 42Q79 38 78 31"/>
        <path fill={`url(#${base}-top)`} stroke={orange ? '#ff9a5a' : '#fff'} strokeWidth="1.6"
          d="M-67 -6L-10 -42Q0 -48 10 -42L67 -6Q77 0 67 7L10 43Q0 49 -10 43L-67 7Q-77 0 -67 -6Z" />
        <path fill="none" stroke={orange ? '#ffb786' : '#fff'} strokeWidth="2" d="M-69 4L-10 41Q0 47 10 41L69 4" />
        <g transform="matrix(.85 .54 -.85 .54 0 -1)" color={orange ? 'white' : '#50504e'}>
          <g transform="translate(-17 -17)">{children}</g>
        </g>
      </g>
    </svg>
  )
}

export default function Keycaps() {
  return (
    <div className="keyboard" role="group" aria-label="Portfolio shortcuts">
      <svg className="construction" viewBox="0 0 400 320" aria-hidden="true">
        <defs>
          <linearGradient id="pearl-top" x2=".25" y2="1">
            <stop stopColor="#e0dfdc"/><stop offset=".7" stopColor="#f7f6f3"/><stop offset="1" stopColor="#fff"/>
          </linearGradient>
          <linearGradient id="orange-top" x2=".25" y2="1">
            <stop stopColor="#ff5705"/><stop offset="1" stopColor="#ff812f"/>
          </linearGradient>
          <linearGradient id="pearl-side">
            <stop stopColor="#dbdad5"/><stop offset=".06" stopColor="#f2f1ed"/><stop offset=".43" stopColor="#eeedea"/>
            <stop offset=".5" stopColor="#deddd8"/><stop offset=".57" stopColor="#c7c6c2"/><stop offset=".95" stopColor="#bdbcb8"/><stop offset="1" stopColor="#d5d4cf"/>
          </linearGradient>
          <linearGradient id="orange-side">
            <stop stopColor="#f05c08"/><stop offset=".07" stopColor="#ff8536"/><stop offset=".45" stopColor="#ff731d"/>
            <stop offset=".5" stopColor="#ff6815"/><stop offset=".57" stopColor="#ec4900"/><stop offset=".95" stopColor="#d63d00"/><stop offset="1" stopColor="#ff6410"/>
          </linearGradient>
          <pattern id="isometric" width="88" height="56" patternUnits="userSpaceOnUse" x="24" y="6">
            <path d="M0 0L88 56M88 0L0 56" fill="none" stroke="#d1ccc6" strokeDasharray="2 3"/>
          </pattern>
          <radialGradient id="fade-lines"><stop offset=".55" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
          <mask id="guide-mask"><rect width="400" height="320" fill="url(#fade-lines)"/></mask>
        </defs>
        <rect width="400" height="320" mask="url(#guide-mask)" fill="url(#isometric)"/>
        <path d="M62 62h12m-6 -6v12m258 162h12m-6 -6v12M62 230h12m-6 -6v12M326 62h12m-6 -6v12" stroke="#ff670d" strokeWidth="1.2"/>
        <path d="M200 62L354 160Q372 173 354 186L210 277Q200 283 190 277L46 186Q28 173 46 160Z" fill="#562804" opacity=".23" style={{filter:'blur(13px)'}}/>
        <path className="key-wave" d="M190 59Q200 53 210 59L367 159Q386 171 367 183L210 283Q200 289 190 283L33 183Q14 171 33 159Z"
          fill="none" stroke="var(--orange)" strokeWidth="1.5" opacity="0" />
      </svg>
      <Link href="/projects" className="key top-key" aria-label="All projects" title="All projects">
        <Key><CodeXml size={34} strokeWidth={2.6} /></Key>
      </Link>
      <button type="button" className="key left-key" aria-label="Quick links" title="Quick links"
        onClick={() => document.getElementById('quick-links')?.click()}>
        <Key><Command size={34} strokeWidth={2.5} /></Key>
      </button>
      <Link href="/contact" className="key right-key" aria-label="Contact" title="Contact">
        <Key><Mail size={34} strokeWidth={2.3} /></Key>
      </Link>
      <Link href="/about" className="key front-key" aria-label="About me" title="About me">
        <Key orange><Mark /></Key>
      </Link>
      <span className="key-hint" aria-hidden="true" />
    </div>
  )
}
