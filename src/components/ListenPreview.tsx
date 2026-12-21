'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Interpolate the ridge outline and add small, deterministic variations at each scale.
function ridge(heights: number[], seed: number) {
  let path = 'M0 360'
  for (let x = 0; x <= 1000; x += 2) {
    const position = x / 1000 * (heights.length - 1)
    const index = Math.min(Math.floor(position), heights.length - 2)
    const slope = heights[index + 1] - heights[index]
    const offset = x + seed
    const noise = Math.sin(offset / 15) * 4 + Math.sin(offset * .4) * 1.7 + Math.sin(offset * 2.31) * 1.4
    path += `L${x} ${(heights[index] + slope * (position - index) + noise).toFixed(1)}`
  }
  return path + 'V360Z'
}

const hills = [
  ridge([145, 125, 169, 132, 145, 170, 178, 140, 170, 129, 156, 120, 132], 15),
  ridge([112, 144, 163, 188, 174, 202, 229, 200, 190, 182, 157, 170, 145], 68),
  ridge([157, 170, 190, 216, 227, 245, 238, 225, 210, 228, 190, 181, 195], 208),
  ridge([184, 219, 227, 277, 284, 300, 281, 258, 265, 241, 207, 221, 182], 90),
  ridge([231, 235, 266, 291, 315, 345, 324, 312, 300, 270, 264, 240, 208], 52),
]

function Landscape() {
  return (
    <svg className="landscape" viewBox="0 0 1000 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ffc697"/><stop offset=".45" stopColor="#ffe2b9"/><stop offset="1" stopColor="#ff955e"/>
        </linearGradient>
        <radialGradient id="light">
          <stop stopColor="#fffcd8"/><stop offset="1" stopColor="#fff7be" stopOpacity="0"/>
        </radialGradient>
        <filter id="paper">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
      </defs>
      <path fill="url(#sky)" d="M0 0H1000V360H0Z"/>
      <circle cx="710" cy="112" r="220" fill="url(#light)"/>
      <circle cx="710" cy="112" r="46" fill="#fffbe4"/>
      <path d="M181 84q6 -2 10 3q4 -6 10 -5M213 70q5 -1 8 3q4 -5 9 -4M213 95q4 -1 7 2q2 -4 6 -4" fill="none" stroke="#9f522d" strokeWidth="1.6"/>
      {hills.map((d, i) => <path key={i} d={d} fill={['#ffbb87','#ff9659','#f67439','#d75120','#9b3519'][i]} />)}
      <path filter="url(#paper)" opacity=".25" style={{mixBlendMode:'multiply'}} d="M0 0H1000V360H0Z"/>
    </svg>
  )
}

// Generate a short, original loop locally. Audio only starts on a button press.
function createLoop(context: AudioContext) {
  const duration = 16
  const buffer = context.createBuffer(1, duration * context.sampleRate, context.sampleRate)
  const samples = buffer.getChannelData(0)
  const melody = [62, 69, 73, 76, 74, 69, 66, 64, 59, 66, 69, 73, 71, 66, 64, 62,
    55, 62, 66, 69, 71, 69, 66, 62, 57, 64, 69, 71, 73, 69, 64, 61]
  melody.forEach((note, beat) => {
    const frequency = 440 * 2 ** ((note - 69) / 12)
    const start = Math.round(beat * context.sampleRate / 2)
    for (let i = 0; i < context.sampleRate * 3; i++) {
      const t = i / context.sampleRate
      const tone = Math.sin(2 * Math.PI * frequency * t)
      const envelope = Math.min(t * 35, 1) * Math.exp(-2.6 * t)
      samples[(start + i) % samples.length] += .14 * tone * envelope
    }
  })
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.connect(context.destination)
  source.start()
}

export default function ListenPreview() {
  const audio = useRef<AudioContext | null>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => () => { audio.current?.close() }, [])

  async function toggle() {
    try {
      if (!audio.current) {
        audio.current = new AudioContext()
        createLoop(audio.current)
      }
      if (playing) await audio.current.suspend()
      else await audio.current.resume()
      setPlaying(audio.current.state === 'running')
    } catch {
      setFailed(true)
    }
  }

  return (
    <div className="music-scene">
      <Landscape />
      <div className="player" data-playing={playing}>
        <div className="record" aria-hidden="true" />
        <div className="track">
          <strong>Listen Together</strong>
          <span>{failed ? 'Audio unavailable' : playing ? 'Pause audio sample' : 'Play audio sample'}</span>
          <div className="levels" aria-hidden="true">
            {Array.from({ length: 38 }, (_, i) => (
              <i key={i} style={{ height: 3 + Math.round(Math.sin(i * 4.1) ** 2 * 10), animationDelay: `-${i * 130}ms` }} />
            ))}
          </div>
        </div>
        <button onClick={toggle} disabled={failed} aria-label={playing ? 'Pause audio sample' : 'Play audio sample'}>
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
      </div>
    </div>
  )
}
