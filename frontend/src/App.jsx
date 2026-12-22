import { useEffect, useRef, useState } from 'react'
import './App.css'
import PrizePool from './components/PrizePool'

const startTime = import.meta.env.VITE_CONFERENCE_START || '2027-01-23T09:00:00+05:30'
const conferenceDates = import.meta.env.VITE_CONFERENCE_DATES || '23–24 January 2027'
const heroVersion = new URLSearchParams(window.location.search).get('hero')
const isInvitation = !heroVersion
const isFormal = heroVersion === 'formal'
const isProgramme = !heroVersion
const artVersion = new URLSearchParams(window.location.search).get('art')
const showAssemblyArt = isProgramme && artVersion === 'assembly'
const showEngraving = isProgramme && artVersion === 'engraving'
const showDesert = isProgramme && !artVersion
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
  ['About LNMUN', 'about'], ['Partners', 'partners'],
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
    <section className={heroVersion === 'heritage' ? 'countdown boxed-countdown' : heroVersion === 'editorial' || heroVersion === 'assembly' ? 'countdown boxed-countdown editorial-countdown' : isInvitation || isFormal ? 'countdown boxed-countdown formal-countdown' : 'countdown'} aria-labelledby="countdown-title">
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
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#snapshots">Snapshots</a>
          <a href="#committees">Committees</a>
          <a href="#prize-pool">Prize Pool</a>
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
        <section id="home" className={heroVersion === 'classic' ? 'hero' : heroVersion === 'heritage' ? 'hero diplomatic-hero heritage-hero' : heroVersion === 'turquoise' ? 'hero diplomatic-hero' : heroVersion === 'editorial' ? 'hero diplomatic-hero editorial-hero' : heroVersion === 'assembly' ? 'hero diplomatic-hero assembly-hero' : heroVersion === 'softened' ? 'hero original-hero' : heroVersion === 'skyline' ? 'hero original-hero skyline-hero' : heroVersion === 'unframed' ? 'hero unframed-hero' : isFormal ? 'hero formal-hero' : showDesert ? 'hero programme-hero realistic-desert' : isProgramme ? 'hero programme-hero' : 'hero invitation-hero'} aria-labelledby="title">
          <img className="caravan" src="/images/caravan.png" alt="" />
          <div className="diplomatic-globe" aria-hidden="true">
            {showAssemblyArt && <svg className="globe-land" viewBox="0 0 240 240">
              <path d="M29 58L48 40 73 42 81 51 95 53 87 69 70 77 66 91 53 96 48 116 37 107 33 91 17 80ZM55 116L69 109 86 122 92 143 80 165 78 185 66 202 59 182 61 165 48 147 43 129ZM116 49L133 36 156 39 166 51 186 45 206 54 224 75 211 87 192 84 181 100 167 96 159 113 146 105 138 85 120 84 108 74ZM117 98L138 100 152 113 147 136 136 158 128 170 118 151 112 130 103 118ZM190 151L207 145 224 156 224 176 208 186 190 178 181 163Z" />
            </svg>}
            <span /><i /><b />
          </div>
          <div className="hero-content">
            {(isFormal || (isProgramme && artVersion)) && <p className="hero-host">The Debate Society, LNMIIT</p>}
            <h1 id="title"><img className="hero-wordmark" src="/images/conference-wordmark.png" alt="LNM MUN’27" width="1490" height="282" /></h1>
            <p className="subtitle">Model United Nations</p>
            <p className="tagline">The world takes the floor in Jaipur.</p>
            <div className="event"><p>{conferenceDates}</p><p>LNMIIT, Jaipur</p></div>
            <div className="hero-actions">
              {isInvitation || isFormal ? <>
                <a className="button" href="/register">Register Now <span aria-hidden="true">↗</span></a>
                <a className="button outline" href="#snapshots">Explore the conference <span aria-hidden="true">↓</span></a>
              </> : <>
                <a className="button" href="#committees">Explore Committees <span aria-hidden="true">↓</span></a>
                <a className="button outline" href="#about">About LNMMUN <span aria-hidden="true">↓</span></a>
              </>}
            </div>
            {showEngraving && <img className="programme-engraving" src="/images/delegate-engraving.png" alt="" />}
          </div>
          {showAssemblyArt && <svg className="programme-assembly" viewBox="0 0 320 104" fill="none" aria-hidden="true">
            <path d="M23 94A137 137 0 0 1 297 94M49 94A111 111 0 0 1 271 94M75 94A85 85 0 0 1 245 94M101 94A59 59 0 0 1 219 94M22 94H298" />
            <path d="M52 21L68 39M89 7L99 30M132 0L137 23M188 0L183 23M231 7L221 30M268 21L252 39M24 55L46 65M296 55L274 65M83 45L100 58M237 45L220 58M122 38L129 59M198 38L191 59M65 78L91 85M255 78L229 85" />
            <path d="M145 84H175V94H145ZM152 76H168V84H152Z" />
          </svg>}
          {!isInvitation && <figure className="hero-conference-photo">
            <img src="/images/DSC06916.jpg" alt="Delegates raising their placards during LNM MUN 2026" width="1440" height="960" />
            <figcaption>In committee · LNM MUN’26</figcaption>
          </figure>}
        </section>
        <Countdown />
        <Snapshots />
        <section id="registration" className="registration" aria-labelledby="registration-title">
          <h2 id="registration-title">Be part of <em>LNM MUN’27</em></h2>
          <p>Registrations are now open for the conference. Join us on {conferenceDates} at LNMIIT, Jaipur.</p>
          <a className="button" href="/register">Register Now</a>
          <a className="registration-social" href="https://www.instagram.com/thedebatesocietylnmiit?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==">
            Follow Debate Society LNMIIT on Instagram <span aria-hidden="true">↗</span>
          </a>
        </section>
        <PrizePool />
      </main>
    </>
  )
}
