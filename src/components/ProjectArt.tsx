import { Check, CircleDashed, GitBranch, Terminal, Video } from 'lucide-react'

const tasks = ['Connect the form', 'Run desktop tests', 'Check mobile layout']
const threads = [0, 1, 2, 3].map(i =>
  `M-10 ${65 + 52*i} H100 Q125 ${65 + 52*i} 176 150 T300 150 H510 Q605 150 645 ${60 + 54*i} T840 ${60 + 54*i}`
)

export function CheckpointArt({ step = 1 }: { step?: number }) {
  return <div className="checkpoint-scene" data-step={step} aria-hidden="true">
    <svg viewBox="0 0 820 300" preserveAspectRatio="xMidYMid slice" fill="none">
        {threads.map(d => <path key={d} d={d} />)}
        <g className="checkpoint-signals" stroke="#ed5800" strokeWidth="3" strokeLinecap="round">
          {threads.map(d => <path key={d} d={d} pathLength="1" strokeDasharray=".045 1" strokeDashoffset=".045" />)}
        </g>
    </svg>
    <div className="checkpoint-stack" key={step}>
      <div className="checkpoint-page">
        <div><Terminal size={17}/> checkout-form <span>0{Math.min(step + 1, 2)}</span></div>
        {tasks.map((task,i) => <div key={task}>{i <= Math.min(step, 1) ? <Check size={16}/> : <CircleDashed size={16}/>}{task}</div>)}
        <footer><GitBranch size={14}/> main <b>{step === 0 ? "In progress" : step === 1 ? "Saved" : "Resumed"}</b></footer>
      </div>
    </div>
  </div>
}

export const slots = ['10:00', '11:30', '15:00']

export function SessionArt({ slot = 1, confirmed = false }: { slot?: number, confirmed?: boolean }) {
  return <div className="session-scene" aria-hidden="true">
    <div className="session-ticket">
      <strong><Video size={19}/> Mentor call <span>30 min</span></strong>
      <div>{slots.map((time,i) => <span key={time} data-active={slot === i}>{time}</span>)}</div>
      <footer><i />{confirmed ? 'Confirmed' : 'Selected'} · {slots[slot]} – {['10:30','12:00','15:30'][slot]}</footer>
    </div>
  </div>
}
