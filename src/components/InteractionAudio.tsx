'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Volume2, VolumeX, MousePointer2 } from 'lucide-react'

type Setting = 'sounds' | 'chips'
const settings = new Map<Setting, boolean>()
function enabled(key: Setting) {
  if (settings.has(key)) return settings.get(key)!
  try { return localStorage.getItem(key) !== 'off' } catch { return true }
}
function subscribe(update: () => void) {
  window.addEventListener('portfolio-sound', update)
  return () => window.removeEventListener('portfolio-sound', update)
}

export function SoundButton({ skills = false, compact = false }) {
  const key = skills ? 'chips' : 'sounds'
  const on = useSyncExternalStore(subscribe, () => enabled(key), () => true)
  const master = useSyncExternalStore(subscribe, () => enabled('sounds'), () => true)
  const Icon = skills ? MousePointer2 : on ? Volume2 : VolumeX
  const label = skills ? 'Skill sounds' : 'Interface sounds'
  return <button type="button" className="sound-toggle" data-sound={key} aria-label={label}
    title={label + (on ? ' on' : ' off')} aria-pressed={on} disabled={skills && !master}
    onClick={() => {
      settings.set(key, !on)
      try { localStorage.setItem(key, on ? 'off' : 'on') } catch {}
      window.dispatchEvent(new Event('portfolio-sound'))
    }}>
    <Icon size={compact ? 18 : 16} />
    {!compact && (skills ? 'Skill sounds' : 'Sounds')}
  </button>
}

// Keep the audio engine above route transitions so a key release can finish after navigation.
export default function InteractionAudio() {
  useEffect(() => {
    let context: AudioContext | undefined
    let noise: AudioBuffer | undefined

    function tone(ctx: AudioContext, hz: number, end: number, duration: number, level: number, delay = 0) {
      const start = ctx.currentTime + delay
      const voice = ctx.createOscillator()
      const gain = ctx.createGain()
      voice.frequency.setValueAtTime(hz, start)
      voice.frequency.exponentialRampToValueAtTime(end, start + duration)
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(level, start + 0.002)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      voice.connect(gain).connect(ctx.destination)
      voice.start(start)
      voice.stop(start + duration)
    }

    function keycap(ctx: AudioContext, pitch: number) {
      // Filtered switch noise, a low bottom-out and a quieter spring return.
      if (!noise) {
        noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.04), ctx.sampleRate)
        const samples = noise.getChannelData(0)
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      }
      for (const delay of [0, 0.059]) {
        const start = ctx.currentTime + delay
        const tap = ctx.createBufferSource()
        const filter = ctx.createBiquadFilter()
        const gain = ctx.createGain()
        tap.buffer = noise
        filter.type = 'bandpass'
        filter.frequency.value = (delay ? 3400 : 1850) * pitch
        filter.Q.value = 1.3
        gain.gain.setValueAtTime(delay ? 0.07 : 0.16, start)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.035)
        tap.connect(filter).connect(gain).connect(ctx.destination)
        tap.start(start)
      }
      tone(ctx, 390 * pitch, 108 * pitch, 0.06, 0.12)
      tone(ctx, 790 * pitch, 570 * pitch, 0.038, 0.039, 0.058)
    }

    function play(event: MouseEvent) {
      if (!event.isTrusted || !enabled('sounds') || !window.AudioContext || !(event.target instanceof Element)) return
      const el = event.target.closest('a,button,summary')
      if (!el || !document.querySelector('.site-header') || el.closest('.player,[data-sound],form')) return
      const skill = el.closest('#skills')
      if (skill && !enabled('chips')) return
      try {
        const ctx = context ??= new AudioContext()
        if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
        if (el.matches('.key')) {
          const pitch = el.matches('.top-key') ? 1.12 : el.matches('.left-key') ? 0.96 : el.matches('.right-key') ? 1.03 : 0.83
          keycap(ctx, pitch)
        } else if (skill || el.closest('.choices,.preferences') || el.matches('summary')) {
          tone(ctx, 1040, 685, 0.043, 0.037)
        } else if (el.matches('[download],a[href="/contact"]')) {
          tone(ctx, 660, 660, 0.09, 0.035)
          tone(ctx, 880, 880, 0.11, 0.028, 0.052)
        } else if (el.closest('.featured,.row,.post,.sync-demo,.practice-demo,.workout-demo,.tool') || el.matches('#quick-links,.signature')) {
          tone(ctx, 485, 215, 0.068, 0.055)
        }
      } catch { /* Sound is optional on restricted devices. */ }
    }
    const sync = () => {
      settings.clear()
      window.dispatchEvent(new Event('portfolio-sound'))
    }
    document.addEventListener('click', play, true)
    window.addEventListener('storage', sync)
    return () => {
      document.removeEventListener('click', play, true)
      window.removeEventListener('storage', sync)
      void context?.close()
    }
  }, [])
  return null
}
