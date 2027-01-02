import { useEffect, useRef, useState } from 'react'
import './Committees.css'
import { Mark } from './components/Insignia.jsx'
import useSeen from './useSeen.js'

const committees = [
  { code: 'UNGA', name: 'United Nations General Assembly', agenda: 'Strengthening International Governance on the Ethics of Artificial Intelligence, with Special Emphasis on Algorithmic and Quantum Accountability, Sovereign Jurisdiction, Equitable Access and Regulating Lethal Autonomous Weapons Systems (LAWS).' },
  { code: 'UNSC', name: 'United Nations Security Council', agenda: 'Deliberating on Emerging Threats to Global Maritime Security and the Protection of Strategic Sea Lanes, with emphasis on freedom of navigation and the safety of civilian seafarers.' },
  { code: 'AIPPM', name: 'All India Political Parties Meet', agenda: 'Deliberation on the Role of Central Investigative Agencies in Combating Corruption, with Special Emphasis on Allegations of Political Vendetta, Selective Investigations and the Centre–State Relationship.' },
  { code: 'ECOSOC', name: 'United Nations Economic and Social Council', agenda: 'Developing Innovative Financing Models for Sustainable Development: Addressing Investment Risks, Funding Gaps and Economic Viability in Renewable Energy Transitions.' },
  { code: 'IP', name: 'International Press', agenda: 'Photography and Caricature' },
]

export default function Committees() {
  const [active, setActive] = useState(0)
  const section = useRef(null)
  const stage = useSeen()
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [selected, setSelected] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [touchStart, setTouchStart] = useState(null)
  const playing = !selected && visible && !reducedMotion && !hovered && !focused && !touchStart

  function startSwipe(event) {
    if (event.pointerType !== 'touch') return
    setTouchStart(event.isPrimary ? { x: event.clientX, y: event.clientY } : null)
  }

  function finishSwipe(event) {
    if (!touchStart || event.pointerType !== 'touch') return
    const dx = event.clientX - touchStart.x
    const dy = event.clientY - touchStart.y
    setTouchStart(null)
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    setSelected(true)
    const direction = dx < 0 ? 1 : -1
    setActive(index => (index + direction + committees.length) % committees.length)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4)
    }, { threshold: 0.4 })
    observer.observe(section.current)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(motion.matches)
    motion.addEventListener('change', update)
    return () => {
      motion.removeEventListener('change', update)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setActive(index => (index + 1) % committees.length)
    }, 10_000)
    return () => window.clearTimeout(timer)
  }, [playing, active])

  return (
    <section id="committees" ref={section} aria-labelledby="committees-title"
      onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}>
      <h2 id="committees-title">Committees</h2>
      <div className="committee-stage" ref={stage}>
        <div className={`committee-index ${playing ? 'playing' : ''}`} style={{ '--active': active }} role="group" aria-label="Select a committee">
          {committees.map(({ code, name }, index) => (
            <button key={code} type="button" aria-current={index === active ? 'step' : undefined}
              onClick={() => { setActive(index); setSelected(true) }}>
              <span>{code}</span>
              <span>{name}</span>
              <svg viewBox="0 0 28 24" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true">
                <path d="M1 12h25m-9-9 9 9-9 9"/>
              </svg>
            </button>
          ))}
        </div>
        <div className="committee-layout">
          <div className="committee-slides" aria-live={playing ? 'off' : 'polite'} aria-atomic="true"
            onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => setTouchStart(null)}>
            {committees.map(({ code, name, agenda }, index) => (
              <article key={code} aria-hidden={index !== active}
                className={index === active ? 'current' : undefined}>
                <div className="committee-seal">
                  <Mark name={code} />
                </div>
                <div className="committee-copy">
                  <h3>{name}</h3>
                  <h4>Agenda</h4>
                  <p>{agenda || 'To be announced'}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
