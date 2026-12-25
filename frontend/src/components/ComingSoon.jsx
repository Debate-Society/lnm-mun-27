import { useState } from 'react'
import { Wordmark, Mark } from './Insignia.jsx'
import Arches from './Arches.jsx'
import './ComingSoon.css'

export default function ComingSoon({ children }) {
  const [replay, setReplay] = useState(0)
  return (
    <main className="coming-soon">
      <div className="arrival-nav">
        <a href="/" className="wordmark" aria-label="LNM MUN’27 Home">
          <Mark name="society"/><Wordmark />
        </a>
        <button type="button" onClick={()=>setReplay(n=>n+1)} aria-label="Replay animation">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 4v6h6M3 10a9 9 0 1 1 1.6 7" />
          </svg>
        </button>
      </div>
      <div className="arrival" key={replay}>
        <div className="gate gate-left"><Arches vertical /></div>
        <div className="gate gate-right"><Arches vertical /></div>
        {children ?? <h1>Coming <i>soon</i></h1>}
        <a href="/" className="text-link">← Home</a>
      </div>
    </main>
  )
}
