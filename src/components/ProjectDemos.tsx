'use client'

import { useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'

export function PracticeExample() {
  const [operator, setOperator] = useState('>')
  const [ran, setRan] = useState(false)
  const cases = [[0, true], [4, true], [-3, false]] as const
  const tests = cases.map(([input, expected]) => ({
    input, expected, actual: operator === '>=' ? input >= 0 : input > 0,
  }))
  const passed = tests.filter(test => test.expected === test.actual).length
  return <section className="practice-demo" aria-label="Coding practice example">
    <small>Interactive example · Runs locally</small>
    <h2>Is the number nonnegative?</h2>
    <p>Choose the comparison that includes zero. Run the tests to check your answer.</p>
    <div className="example-editor">
      <code>function isNonnegative(n) {'{'}<br />  return n <select aria-label="Comparison operator" value={operator}
        onChange={event => { setOperator(event.target.value); setRan(false) }}>
        <option value=">">&gt;</option><option value=">=">&gt;=</option>
      </select> 0<br />{'}'}</code>
    </div>
    <div className="entry-line">
      <button className="solid" onClick={() => setRan(true)}><Play size={15} /> Run tests</button>
      <span role="status">{ran ? passed + '/3 passed · ' + (passed === 3 ? 'Solved' : 'Check zero') : '3 test cases'}</span>
    </div>
    {ran && <ul>{tests.map(test => <li key={test.input}>
      <code>n = {test.input}</code>
      <span>Expected {String(test.expected)}</span>
      <strong>{test.actual === test.expected ? 'Pass' : 'Got ' + test.actual}</strong>
    </li>)}</ul>}
    <p className="caption">This example checks three fixed inputs in your browser. It doesn’t contact Judge0 or save progress to an account.</p>
  </section>
}

export function SyncTimeline() {
  const [scheduled, setScheduled] = useState(true)
  const [delay, setDelay] = useState(180)
  const late = scheduled && delay > 435
  const host = scheduled ? 500 : 35
  const guest = scheduled ? 500 : delay + 65
  return <section className="sync-demo" id="sync" aria-labelledby="sync-heading">
    <small>Interactive simulation · Illustrative timings</small>
    <h2 id="sync-heading">See how sync works</h2>
    <div className="choices" role="group" aria-label="Playback mode">
      {['Immediate','Scheduled'].map((mode,i) => <button type="button" key={mode}
        aria-pressed={scheduled === Boolean(i)} onClick={() => setScheduled(Boolean(i))}>{mode}</button>)}
    </div>
    <label>Network delay · {delay} ms
      <input type="range" min="0" max="520" step="5" value={delay} onChange={e=>setDelay(Number(e.target.value))} />
    </label>
    {([['Host',host],['Guest',guest]] as const).map(([name,ms]) => {
      const missed = name === 'Guest' && late
      return <div className="sync-line" key={name}><strong>{name}</strong>
        <div><i className={missed ? 'missed' : ''} style={{width: (missed ? delay : ms)/6 + '%'}} /></div>
        <span>{missed ? 'Missed' : ms + ' ms'}</span>
      </div>
    })}
    <p role="status">{late ? 'The packet arrived after the 435 ms render deadline. The guest misses this chunk.' :
      scheduled ? 'Both speakers target 500 ms after capture. The guest queues its audio at 435 ms.' :
        'The host plays first. The guest follows ' + (guest-host) + ' ms later, producing an echo.'}</p>
    <p className="caption">Assumed output latencies are 35 ms on the host and 65 ms on the guest. The bars show predicted timing, not measurements from physical speakers.</p>
    <button className="reset-simulation" onClick={() => {setScheduled(true);setDelay(180)}}><RotateCcw size={14} /> Reset simulation</button>
  </section>
}

export function WorkoutExample() {
  const [done, setDone] = useState(['Warm-up'])
  const steps = ['Warm-up', 'Bodyweight squats', 'Cool-down']
  return <section className="workout-demo">
    <h2>From workout plan to progress</h2>
    <small>Interactive example · Sample workout, no account needed</small>
    {steps.map(step => <label key={step}>
      <input type="checkbox" checked={done.includes(step)}
        onChange={event => setDone(event.target.checked ? [...done, step] : done.filter(item => item !== step))} />
      {step}
    </label>)}
    <div role="status" className="mt-4">{done.length} of {steps.length} completed</div>
    <progress aria-label="Workout progress" max={steps.length} value={done.length} />
  </section>
}
