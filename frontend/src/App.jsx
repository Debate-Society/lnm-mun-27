import { useEffect, useRef, useState } from 'react'
import './App.css'
import Committees from './Committees.jsx'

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
  ['About LNMUN', 'about'], ['Prize Pool', 'prize-pool'], ['Partners', 'partners'],
  ['Details', 'details'], ['Country Matrix', 'country-matrix'], ['Contact', 'contact'],
]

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
    <section className="countdown" aria-labelledby="countdown-title">
      <h2 id="countdown-title">{seconds === 0 ? 'The conference has begun' : 'Conference begins in'}</h2>
      <div className="time">
        {units.map(([value, label]) => (
          <span key={label}><strong>{Number.isFinite(start) ? String(value).padStart(2, '0') : '—'}</strong> {label}</span>
        ))}
      </div>
    </section>
  )
}

function Snapshots() {
  const strip = useRef(null)
  const [position, setPosition] = useState({ fraction: 0, visible: 1 })
  useEffect(() => {
    const gallery = strip.current
    function measure() {
      const range = gallery.scrollWidth - gallery.clientWidth
      setPosition({ fraction: range > 0 ? Math.min(1, Math.max(0, gallery.scrollLeft / range)) : 0, visible: gallery.clientWidth / gallery.scrollWidth })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(gallery)
    gallery.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      gallery.removeEventListener('scroll', measure)
    }
  }, [])
  function advance(direction) {
    const gallery = strip.current
    gallery.scrollBy({ left: direction * gallery.firstElementChild.offsetWidth, behavior: 'auto' })
  }
  return (
    <section id="snapshots" className="snapshots" aria-labelledby="snapshots-title">
      <div className="gallery-header">
        <h2 id="snapshots-title">Snapshots</h2>
        <div className="gallery-buttons">
          <button type="button" aria-label="Previous snapshots" aria-controls="gallery" disabled={position.fraction <= .001} onClick={() => advance(-1)}>←</button>
          <button type="button" aria-label="Next snapshots" aria-controls="gallery" disabled={position.visible >= 1 || position.fraction >= .999} onClick={() => advance(1)}>→</button>
        </div>
      </div>
      <div id="gallery" className="filmstrip" ref={strip} tabIndex={0} aria-label="Conference preview gallery">
        {photos.map(([file, alt]) => <img key={file} src={`/images/${file}`} alt={alt} loading="lazy" width="560" height="373" />)}
      </div>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${position.visible * 100}%`, left: `${position.fraction * (1 - position.visible) * 100}%` }} />
      </div>
    </section>
  )
}

export default function App() {
  const moreMenu = useRef(null)

  useEffect(() => {
    if (window.location.hash === '#committees') {
      document.getElementById('committees')?.scrollIntoView({ behavior: 'instant' })
    }

    function closeOnOutsideClick(event) {
      const menu = moreMenu.current
      if (menu?.open && !menu.contains(event.target)) menu.open = false
    }

    document.addEventListener('click', closeOnOutsideClick, true)
    return () => document.removeEventListener('click', closeOnOutsideClick, true)
  }, [])

  if (window.location.pathname === "/register") {
    return <main className="coming-soon"><h1>Coming soon</h1></main>
  }
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home">
          <img src="/images/debate-society.png" alt="Debate Society LNMIIT" width="48" height="48" />
          LNM MUN’27
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#snapshots">Snapshots</a>
          <a href="#committees">Committees</a>
          <details className="more" ref={moreMenu}>
            <summary>More</summary>
            <div className="menu">{moreLinks.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={event => { event.currentTarget.closest('details').open = false }}>{label}</a>
            ))}</div>
          </details>
        </nav>
        <a className="button register" href="/register">Register</a>
      </header>
      <main>
        <section id="home" className="hero" aria-labelledby="title">
          <img className="caravan" src="/images/caravan.png" alt="" />
          <div className="hero-content">
            <h1 id="title"><img className="hero-wordmark" src="/images/conference-wordmark.png" alt="LNM MUN’27" width="1490" height="282" /></h1>
            <p className="subtitle">Model United Nations</p>
            <p className="tagline">The world takes the floor in Jaipur.</p>
            <div className="event"><p>{conferenceDates}</p><p>LNMIIT, Jaipur</p></div>
            <div className="hero-actions">
              <a className="button" href="#committees">Explore Committees <span aria-hidden="true">↓</span></a>
              <a className="button outline" href="#about">About LNMUN <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <Countdown />
        <Snapshots />
        <Committees />
        <section id="registration" className="registration" aria-labelledby="registration-title">
          <h2 id="registration-title">Be part of <em>LNM MUN’27</em></h2>
          <p>Registrations are now open for the conference. Join us on {conferenceDates} at LNMIIT, Jaipur.</p>
          <a className="button" href="/register">Register Now</a>
          <a className="registration-social" href="https://www.instagram.com/thedebatesocietylnmiit?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==">
            Follow Debate Society LNMIIT on Instagram <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
    </>
  )
}
