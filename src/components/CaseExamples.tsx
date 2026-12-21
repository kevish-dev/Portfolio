'use client'

import { useState, type ReactNode } from 'react'
import { ArrowRight, Check, FileText, Folder, Monitor, Server, UserRound } from 'lucide-react'
import { CheckpointArt, SessionArt, slots } from './ProjectArt'

function Example({ title, children }: { title: string, children: ReactNode }) {
  return <section className="sync-demo case-example" aria-label={title}>
    <small>Interactive example · Sample data only</small>
    <h2>{title}</h2>
    {children}
  </section>
}

function Checkpoint() {
  const [step, setStep] = useState(0)
  return <Example title="Pick up a task after a new chat">
    <CheckpointArt step={step}/>
    <p role="status">{[
      'The form is connected. Run the desktop tests and save the remaining work.',
      'Desktop tests passed. The checkpoint records one remaining check on mobile.',
      'A new session reads the saved task. Next, verify the checkout form on a small screen.'
    ][step]}</p>
    <button className="solid" onClick={() => setStep((step + 1) % 3)}>
      {['Test and save checkpoint', 'Resume in a new chat', 'Start over'][step]} <ArrowRight size={16}/>
    </button>
    <p className="caption">This walkthrough stays in the page. It doesn’t access your chat history or write to disk.</p>
  </Example>
}

function Mentoring() {
  const [slot, setSlot] = useState(1)
  const [confirmed, confirm] = useState(false)
  return <Example title="Choose a mentor’s time slot">
    <SessionArt slot={slot} confirmed={confirmed}/>
    <div className="choices" role="group" aria-label="Available times">
      {slots.map((time,i) => <button key={time} aria-pressed={i === slot}
        onClick={() => { setSlot(i); confirm(false) }}>{time}</button>)}
      <button onClick={() => confirm(!confirmed)}>{confirmed ? 'Reset booking' : 'Simulate payment'}</button>
    </div>
    <p role="status">{confirmed ? 'Confirmed' : 'Payment pending'} · {slots[slot]} · {confirmed
      ? 'The student and mentor now see the same appointment.'
      : 'The time is selected. The booking still needs payment.'}</p>
  </Example>
}

function Manifest() {
  const [count, setCount] = useState(3)
  return <Example title="One checkout, how many travelers?">
    <div className="sample-stage manifest" aria-hidden="true">
      <div className="trip-ticket"><strong>HT / 024</strong><span>1 booking</span></div>
      <ArrowRight/>
      <div className="passengers">{Array.from({length:count},(_,i) =>
        <span key={i}><UserRound size={18}/>{String(i+1).padStart(2,'0')}</span>)}</div>
    </div>
    <label>Group size · {count}<input type="range" min={1} max={6} value={count} onChange={e=>setCount(+e.target.value)}/></label>
    <p role="status">The booking reference stays the same. The trip manifest lists {count} {count === 1 ? 'traveler' : 'travelers'}.</p>
  </Example>
}

function Bill() {
  const [people, setPeople] = useState(4)
  const share = 1200 / people
  return <Example title="Split a ₹1,200 dinner">
    <div className="sample-stage bill">
      <div className="shares" aria-hidden="true">{Array.from({length:people},(_,i)=>
        <span key={i}>{i === 0 ? 'You' : '₹'+share}</span>)}</div>
      <strong key={share}>₹{share} each</strong>
    </div>
    <label>People including you · {people}<input type="range" min={2} max={6} value={people} onChange={e=>setPeople(+e.target.value)}/></label>
    <p role="status">You paid the bill. Your share is ₹{share}. The others owe you ₹{1200-share} in total.</p>
  </Example>
}

function Cutover() {
  const [seconds, setSeconds] = useState(12)
  const expired = seconds >= 30
  return <Example title="When does a DNS change reach the browser?">
    <div className="sample-stage dns" aria-hidden="true">
      <div><Monitor/>Client</div>
      <svg viewBox="0 0 200 120" fill="none" preserveAspectRatio="none">
        {[false,true].map((standby,i) => <path key={i} d={`M0 60 C100 60 100 ${i ? 96 : 24} 200 ${i ? 96 : 24}`} data-used={expired === standby}/>)}
      </svg>
      <div><span data-used={!expired}><Server/>Primary</span><span data-used={expired}><Server/>Standby</span></div>
    </div>
    <label>Time since the record changed · {seconds} s<input type="range" min={0} max={45} value={seconds} onChange={e=>setSeconds(+e.target.value)}/></label>
    <p role="status">{expired ? 'The cached record expired. A fresh lookup sends this client to standby.' :
      `New lookups point to standby. This client can reuse the primary address for another ${30-seconds} seconds.`}</p>
    <p className="caption">This model starts with 30 seconds left in the cache and assumes a lookup on expiry. The actual lab timing is below.</p>
  </Example>
}

function Profile() {
  const [cm, setCm] = useState(172)
  const [metric, setMetric] = useState(true)
  const inches = Math.round(cm/2.54)
  const value = metric ? cm+' cm' : Math.floor(inches/12)+' ft '+inches%12+' in'
  return <Example title="One height, two units">
    <div className="sample-stage ruler" aria-hidden="true">
      <strong key={value}>{value}</strong>
      <div style={{backgroundPositionX: (172-cm)*8}}/>
    </div>
    <div className="choices" role="group" aria-label="Display unit">
      <button aria-pressed={metric} onClick={()=>setMetric(true)}>Centimeters</button>
      <button aria-pressed={!metric} onClick={()=>setMetric(false)}>Feet and inches</button>
    </div>
    <label>Sample height<input type="range" min={120} max={210} value={cm} aria-valuetext={value} onChange={e=>setCm(+e.target.value)}/></label>
    <p role="status">Showing {value}. The stored value stays at {cm} cm when you switch units.</p>
  </Example>
}

function Counter() {
  const [count, setCount] = useState(999)
  const [preview, setPreview] = useState(false)
  return <Example title="Preview a seven-digit counter">
    <div className="sample-stage digits" key={count + String(preview)} aria-hidden="true">
      {String(count).padStart(7,'0').split('').map((digit,i) =>
        <span key={i} style={{animationDelay:i*35+'ms'}}>{digit}<i/></span>)}
    </div>
    <div className="choices">
      <button onClick={()=>{setCount(count+1);setPreview(false)}}>Simulate a visit</button>
      <button onClick={()=>setPreview(true)}>Preview only</button>
      <button onClick={()=>{setCount(999);setPreview(false)}}>Reset</button>
    </div>
    <p role="status">{preview ? 'Preview mode reads the value without incrementing it.' : 'Each simulated visit adds one.'} Local count · {count}</p>
  </Example>
}

function Carpet() {
  const [lift, setLift] = useState(42)
  const x = 350 - lift * 2.5
  const y = 20 + lift * 1.65
  return <Example title="Lift the corner of the rug">
    <div className="sample-stage desktop" aria-hidden="true">
      <svg viewBox="0 0 400 210">
        <defs>
          <pattern id="weave" width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="#ac4123"/>
            <path d="M0 16 16 0 32 16 16 32Z" stroke="#ffcd87" fill="#d35c24" strokeWidth="2"/>
            <path d="M8 16 16 8 24 16 16 24Z" fill="#57271c"/>
            <path d="M16 12v8M12 16h8" stroke="#ffd7a2" strokeWidth="2"/>
          </pattern>
          <linearGradient id="hem" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#ffc788"/><stop offset=".53" stopColor="#f4a067"/><stop offset="1" stopColor="#783321"/>
          </linearGradient>
        </defs>
        <Folder x={288} y={34} width={42} height={42} color="#306698" fill="#8acaed"/>
        <FileText x={230} y={42} width={32} height={32} color="#8c8178" fill="white"/>
        <FileText x={290} y={97} width={32} height={32} color="#8c8178" fill="white"/>
        <path d={`M40 20 H${x} L350 ${y} V190 H40Z`} fill="url(#weave)" stroke="#6d2917" strokeWidth="6"/>
        <path d={`M31 20V190 M359 ${y}V190`} stroke="#b77346" strokeWidth="13" strokeDasharray="2 3"/>
        <path d={`M${x} 20 Q${x+lift*.24} ${y-8} 350 ${y}Z`} fill="url(#hem)" className="rug-fold"/>
      </svg>
    </div>
    <label>Corner lift · {lift}%<input type="range" min={0} max={100} value={lift} onChange={e=>setLift(+e.target.value)}/></label>
    <div className="choices"><button onClick={()=>setLift(lift ? 0 : 100)}>{lift ? 'Lay flat' : 'Peek underneath'}</button></div>
    <p className="caption">The fold moves over three stationary icons in this browser illustration.</p>
  </Example>
}

const examples: Record<string, () => JSX.Element> = {
  'context-portal': Checkpoint, peersupport: Mentoring, 'hangover-trails': Manifest,
  moneyiq: Bill, 'computer-networks': Cutover, fitout: Profile, herocount: Counter, 'carpet-studio': Carpet,
}

export default function CaseExample({ slug }: { slug: string }) {
  const Demo = examples[slug]
  return Demo ? <Demo /> : null
}
