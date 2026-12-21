'use client'

import { SoundButton } from './InteractionAudio'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { CodeXml, SunMoon } from 'lucide-react'

export default function Preferences() {
  const path = usePathname()
  useEffect(() => {
    const script = document.createElement('script')
    script.src = '/inspector.js'
    document.body.append(script)
    return () => {
      window.dispatchEvent(new Event('leaveportfolio'))
      script.remove()
    }
  }, [path])

  function toggleTheme() {
    const root = document.documentElement
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('theme', root.dataset.theme) } catch {}
  }

  return <div className="preferences">
    <button type="button" onClick={toggleTheme}><SunMoon size={16} /> Theme</button>
    <button type="button" data-inspect aria-pressed="false"><CodeXml size={16} /> X-Ray</button>
    <SoundButton />
    <SoundButton skills />
  </div>
}
