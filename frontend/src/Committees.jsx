import { useEffect, useRef, useState } from 'react'
import './Committees.css'

const committees = [
  { code: 'UNGA', logo: 'unga.jpeg', name: 'United Nations General Assembly', agenda: null },
  { code: 'UNSC', logo: 'unsc.png', name: 'United Nations Security Council', agenda: null },
  { code: 'AIPPM', logo: 'aippm.png', name: 'All India Political Parties Meet', agenda: null },
  { code: 'ECOSOC', logo: 'ecosoc.png', name: 'United Nations Economic and Social Council', agenda: null },
  { code: 'IP', logo: 'ip.jpeg', name: 'International Press', agenda: null },
]

export default function Committees() {
  const [active, setActive] = useState(0)
  const section = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [touchStart, setTouchStart] = useState(null)
  const playing = visible && !reducedMotion && !hovered && !focused && !touchStart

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
    const direction = dx < 0 ? 1 : -1
    setActive(index => (index + direction + committees.length) % committees.length)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4)
    }, { threshold: 0.4 })
    observer.observe(section.current)
    return () => observer.disconnect()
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
      {/* Map gold and blue ink to black while dropping white and grey backgrounds. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="gold-to-black" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 0
                                 0 0 0 0 0
                                 0 0 0 0 0
                                 3.5 0 -3.5 0 -0.12" />
        </filter>
        <filter id="blue-to-black" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 0
                                 0 0 0 0 0
                                 0 0 0 0 0
                                 -2.4 0 2.4 0 -0.08" />
        </filter>
      </svg>
      <div className="committee-stage">
        <div className="committee-header">
          <h2 id="committees-title">Committees</h2>
          <div className="committee-index" role="group" aria-label="Select a committee">
            {committees.map(({ code }, index) => (
              <button key={code} type="button" aria-current={index === active ? 'step' : undefined}
                onClick={() => setActive(index)}>
                {code}
              </button>
            ))}
          </div>

        </div>
        <div className="committee-layout">
          <div className="committee-slides" aria-live={playing ? 'off' : 'polite'} aria-atomic="true"
            onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => setTouchStart(null)}>
            {committees.map(({ code, logo, name, agenda }, index) => (
              <article key={code} aria-hidden={index !== active}
                className={index === active ? 'current' : undefined}>
                <div className="committee-seal">
                  <img className={code} src={`/images/committees/${logo}`} alt="" draggable="false" />
                </div>
                <div className="committee-copy">
                  <h3>{code}<span>{name}</span></h3>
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
