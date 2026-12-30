import { useEffect, useRef, useState } from 'react'
import './App.css'
import Horizon from './components/Horizon.jsx'
import Arches from './components/Arches.jsx'
import { Lettering, Mark, Wordmark } from './components/Insignia.jsx'
import ComingSoon from './components/ComingSoon.jsx'
import Committees from './Committees.jsx'
import PrizePool from './components/PrizePool.jsx'

const startTime = import.meta.env.VITE_CONFERENCE_START || '2027-01-23T09:00:00+05:30'
const conferenceDates = import.meta.env.VITE_CONFERENCE_DATES || '23–24 January 2027'
const photos = [
  ['banner.jpg', 'LNM MUN 26 banner above the conference entrance'],
  ['DSC07079.jpg', 'A panelist raises a card at the committee table'],
  ['DSC07588-2.jpg', 'Speaker at the LNMIIT lectern beneath the AIPPM screens'],
  ['DSC06812.jpg', 'Conference attendees queue near the entrance'],
  ['DSC06916.jpg', 'Delegates raise their LNMIIT MUN placards'],
  ['DSC07747.jpg', 'Participants celebrate with trophies on stage'],
  ['DSC07573.jpg', 'Attendees seated in the lecture hall'],
  ['DSC07550.jpg', 'Conference awards including the Best Delegation trophy'],
]
const moreLinks = [
  ['About LNMMUN', 'about'], ['Prize Pool', 'prize-pool'], ['Partners', 'partners'],
  ['Details', 'details'], ['Country Matrix', 'country-matrix'],
]
const footerLinks = [
  ['Home', 'home'], ['Snapshots', 'snapshots'], ['Committees', 'committees'],
  ['About LNMMUN', 'about'], ['Prize Pool', 'prize-pool'], ['Details', 'details'],
]

function Arrow({ direction = 'up-right' }) {
  return (
    <svg className={`arrow ${direction}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  )
}

function RegisterDropdown({ label = 'Register', inHeader = false }) {
  const dropdown = useRef(null)

  useEffect(() => {
    function dismiss(event) {
      if (dropdown.current && !dropdown.current.contains(event.target)) dropdown.current.open = false
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])

  return (
    <details ref={dropdown} className={`register-dropdown${inHeader ? ' register-dropdown-header' : ''}`} onKeyDown={event => {
      if (event.key === 'Escape' && dropdown.current.open) {
        event.stopPropagation()
        dropdown.current.open = false
        dropdown.current.querySelector('summary').focus()
      }
    }}>
      <summary className={`button${inHeader ? ' register' : ''}`}>{label}</summary>
      <div className="menu register-menu">
        <a href="https://forms.gle/BeZhy6ADMik3BWXa8" target="_blank" rel="noopener noreferrer">Register</a>
        <a href="https://forms.gle/G8hYGYE4e91rmQgeA" target="_blank" rel="noopener noreferrer">Register (LNMIIT Students)</a>
      </div>
    </details>
  )
}
function Header() {
  const more = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef(null)
  const header = useRef(null)

  function closeMenu() {
    setExpanded(false)
    more.current.open = false
  }

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    function highlight() {
      const section = sections.findLast(el => el.getBoundingClientRect().top <= window.innerHeight * .35)
      setActive(section?.id ?? 'home')
    }
    function dismiss(event) {
      if (!header.current.contains(event.target)) closeMenu()
      else if (!more.current.contains(event.target)) more.current.open = false
    }
    highlight()
    window.addEventListener('scroll', highlight, { passive: true })
    window.addEventListener('resize', highlight)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      window.removeEventListener('scroll', highlight)
      window.removeEventListener('resize', highlight)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])

  return (
    <header className="site-header" ref={header} onKeyDown={event => {
      if (event.key !== 'Escape') return
      if (more.current.open) {
        more.current.querySelector('summary').focus()
        more.current.open = false
      } else if (expanded) {
        closeMenu()
        toggle.current.focus()
      }
    }}>
      <div className="masthead">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="LNM MUN’27 Home"><Mark name="society" label="Debate Society LNMIIT" /><Wordmark /></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={expanded}
          aria-controls="navigation" aria-label={expanded ? 'Close menu' : 'Open menu'}
          onClick={() => setExpanded(!expanded)}><span /><span /></button>
        <nav id="navigation" className={expanded ? 'expanded' : ''} aria-label="Main navigation"
          onClick={event => { if (event.target.closest('a')) closeMenu() }}>
          {['Home', 'Snapshots', 'Committees'].map(label => (
            <a key={label} href={`#${label.toLowerCase()}`}
              aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>
          ))}
          <a href="/contact">Contact</a>
          <details className="more" ref={more}>
            <summary>More</summary>
            <div className="menu">{moreLinks.map(([label, id]) =>
              id === 'country-matrix'
                ? <span key={id} role="link" aria-disabled="true">{label}</span>
                : <a key={id} href={id === 'partners' ? '/partners' : `#${id}`}>{label}</a>
            )}</div>
          </details>
        </nav>
        <RegisterDropdown inHeader />
      </div>
    </header>
  )
}

function Countdown() {
  const [now, setNow] = useState(Date.now)
  const start = Date.parse(startTime)
  useEffect(() => {
    if (!Number.isFinite(start)) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [start])
  const seconds = Math.max(0, Math.ceil((start - now) / 1000))
  const units = [
    [Math.floor(seconds / 86400), 'Days'],
    [Math.floor(seconds / 3600) % 24, 'Hours'],
    [Math.floor(seconds / 60) % 60, 'Minutes'],
    [seconds % 60, 'Seconds'],
  ]
  return (
    <div className="countdown" aria-labelledby="countdown-title">
      <h2 id="countdown-title">{seconds === 0 ? 'The conference has begun' : 'Conference begins in'}</h2>
      <div className="time">
        {units.map(([value, label]) => (
          <span key={label}><strong key={value}>{Number.isFinite(start) ? String(value).padStart(2, '0') : '—'}</strong> {label}</span>
        ))}
      </div>
    </div>
  )
}

function Snapshots() {
  const strip = useRef(null)
  const [index, setIndex] = useState(1)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const touch = useRef(null)
  const playing = visible && !paused && !hovered

  function step(direction) {
    setIndex(i => (i + direction + photos.length) % photos.length)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(strip.current)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => { if (motion.matches) setPaused(true) }
    motion.addEventListener('change', stop)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', stop)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => step(1), 5800)
    return () => clearTimeout(timer)
  }, [playing, index])

  return (
    <section id="snapshots" className="snapshots" aria-labelledby="snapshots-title">
      <div className="gallery-header">
        <h2 id="snapshots-title">Snapshots</h2>
        <div className="gallery-buttons">
          <span className="photo-counter">{String(index + 1).padStart(2, '0')} <i>/</i> {String(photos.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Previous snapshots" aria-controls="gallery" onClick={() => step(-1)}><Arrow direction="left" /></button>
          <button type="button" aria-label={paused ? 'Play snapshots' : 'Pause snapshots'} aria-controls="gallery" onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paused ? 'M6 4 20 12 6 20Z' : 'M6 5h4v14H6zm8 0h4v14h-4z'} />
            </svg>
          </button>
          <button type="button" aria-label="Next snapshots" aria-controls="gallery" onClick={() => step(1)}><Arrow direction="right" /></button>
        </div>
      </div>
      <div id="gallery" className={`filmstrip ${playing ? 'playing' : ''}`} ref={strip} tabIndex={0}
        aria-label="Conference preview gallery" role="group" aria-live={playing ? 'off' : 'polite'}
        onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
        onPointerLeave={()=>setHovered(false)}
        onPointerDown={event => { touch.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId) }}
        onPointerCancel={()=>{ touch.current = null }}
        onPointerUp={event => {
          if (touch.current === null) return
          const delta = event.clientX - touch.current
          if (Math.abs(delta)>36) step(delta < 0 ? 1 : -1)
          else {
            const pressed = [...event.currentTarget.children].findIndex(figure => {
              const box = figure.getBoundingClientRect()
              return event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom
            })
            if (pressed === index) setPaused(value => !value)
            else if (pressed >= 0) setIndex(pressed)
          }
          touch.current = null
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1)
          if (event.key === 'ArrowRight') step(1)
        }}>
        {photos.map(([file, alt], i) => (
          <figure key={file} className={i === index ? 'open' : undefined} aria-hidden={i !== index}>
            <img src={`/images/${file}`} alt={alt} width="1440" height="960" loading="lazy" draggable="false" />
          </figure>
        ))}
      </div>
      <div className="progress" aria-hidden="true">
        <span key={index} />
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/register') {
    return (
      <ComingSoon>
        <h1>Register</h1>
        <RegisterDropdown />
      </ComingSoon>
    )
  }
  if (path === '/partners') {
    return (
      <ComingSoon>
        <h1>Partners</h1>
        <div className="partner-sections">
          <section aria-labelledby="current-partners"><h2 id="current-partners">Current Partners</h2></section>
          <section aria-labelledby="past-partners">
            <h2 id="past-partners">Past Partners</h2>
            <div className="partner-marks">
              {[
                ['hss', 'Department of Humanities and Social Sciences, LNMIIT Jaipur'],
                ['cce', 'Department of Computer and Communication Engineering, LNMIIT Jaipur'],
                ['l-csi', 'The LNMIIT Centre for Sustainability and Innovation'],
                ['plinth', 'Plinth'],
                ['cwph', 'CWPH'],
                ['r-shield', 'R shield'],
              ].map(([file, name]) => (
                <span key={file} role="img" aria-label={name}
                  data-mark={file} style={{ maskImage: `url(/images/partner-${file}.png)` }} />
              ))}
            </div>
            <div className="past-partner-logos">
              <img src="/images/partner-jackpott.png" alt="JACKPOTT" />
              <svg viewBox="315 172 268 85" role="img" aria-label="T.I.M.E.">
                  <defs>
                    <filter id="time-ink" colorInterpolationFilters="sRGB">
                      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2 7.2 0 0 -.48" />
                    </filter>
                  </defs>
                  <image href="/images/past-partners.png" width="627" height="302" filter="url(#time-ink)" />
                </svg>
            </div>
          </section>
        </div>
      </ComingSoon>
    )
  }
  if (path === '/contact') {
    return (
      <ComingSoon>
        <h1>Contact</h1>
        <ul className="contact-directory" aria-label="Conference team contacts">
          {Array.from({ length: 8 }, (_, index) => {
            const contacts = [
              ['Akshat Singh', 'General Secretary', '86999 98684'],
              ['Aalekh Narain', 'Coordinator', '88513 41701'],
              ['Akansh Saxena', 'Coordinator', '76680 10687'],
              ['Ruhani Sukhija', 'Coordinator', '70145 31991'],
              ['Anshul Sharma', 'Chief Advisor', '94134 14620'],
              ['Abhinav Sharma', 'Chief Advisor', '94545 14735'],
              ['Dhruv Yadav', 'Director General', '63783 42912'],
              ['Daiwik Maheshwari', 'Social Media Head', '734 062 1501'],
            ]
            const contact = contacts[index]
            const photos = ['/images/akshat-singh.jpg', '/images/aalekh-narain.png', '/images/akansh-saxena.jpg', '/images/ruhani-sukhija.jpg', '/images/anshul-sharma.jpg', '/images/abhinav-sharma.jpg', '/images/dhruv-yadav.jpg', '/images/daiwik-maheshwari.jpg']
            return (
            <li key={index}>
              {photos[index] ? <img className={`contact-portrait contact-photo contact-photo-${index}`} src={photos[index]} alt={contact[0]} /> : <svg className="contact-portrait" viewBox="0 0 60 60" role="img" aria-label="Photo placeholder">
                <circle cx="30" cy="22" r="9" />
                <path d="M12 51c0-10 8-17 18-17s18 7 18 17" />
              </svg>}
              <div>
                <h2>{contact ? contact[0] : `Team member ${index + 1}`}</h2>
                <p>{contact ? contact[1] : 'Designation'}</p>
                <p>{contact ? <a href={`tel:${contact[2].replace(/\s/g, '')}`}>{contact[2]}</a> : 'Contact number'}</p>
              </div>
            </li>
          )})}
        </ul>
      </ComingSoon>
    )
  }
  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero" aria-labelledby="title">
          <div className="hero-content">
            <h1 id="title"><span className="visually-hidden">LNM MUN ’27</span><Lettering /></h1>
            <div className="hero-standfirst">
              <p className="subtitle">Model United Nations</p>
              <p className="tagline">The world takes the floor in Jaipur.</p>
              <div className="hero-actions">
                <a className="button" href="#committees">Explore Committees <Arrow direction="down" /></a>
                <a className="text-link" href="#about">About LNMMUN <Arrow direction="down" /></a>
              </div>
            </div>
          </div>
          <Horizon />
          <div className="conference-bar">
            <div className="event" id="details">
              <p>{conferenceDates}</p>
              <p>LNMIIT, Jaipur</p>
            </div>
            <Countdown />
          </div>
        </section>
        <div id="about">
          <Snapshots />
        </div>
        <Committees />
        <PrizePool />
        <section id="registration" className="registration" aria-labelledby="registration-title">
          <h2 id="registration-title">Be part of <span className="visually-hidden">LNM MUN’27</span><Lettering /></h2>
          <p>Registrations are now open for the conference. Join us on <span>{conferenceDates}</span> at <span>LNMIIT, Jaipur.</span></p>
          <RegisterDropdown label="Register Now" />
        </section>
      </main>
      <footer className="site-footer roofline" id="contact">
        <Arches />
        <Mark name="society" label="Debate Society LNMIIT" />
        <p>{conferenceDates}<br />LNMIIT, Jaipur</p>
        <nav aria-label="Footer navigation">
          {footerLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="footer-contact">
          <a className="registration-social" href="https://www.instagram.com/thedebatesocietylnmiit?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==">
            Follow Debate Society LNMIIT on Instagram <Arrow />
          </a>
          <a className="registration-social" href="mailto:debsoc@lnmiit.ac.in">Email us <Arrow /></a>
        </div>
      </footer>
    </>
  )
}
