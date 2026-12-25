import './PrizePool.css'
import Arches from './Arches.jsx'
import useSeen from '../useSeen.js'

const awards = [
  {
    number: '01',
    title: 'Best Delegation',
    description: 'For teamwork and diplomacy across committees.',
    prize: '₹12,000',
    label: 'DELEGATION',
  },
  {
    number: '02',
    title: 'Best Delegate',
    description: 'For outstanding diplomacy and leadership.',
    prize: '₹8,000',
    label: 'THE HIGHEST HONOUR',
  },
  {
    number: '03',
    title: 'High Commendation',
    description: 'For exceptional performance and research.',
    prize: '₹5,000',
    label: 'DISTINCTION',
  },
  {
    number: '04',
    title: 'Special Mention',
    description: 'For impactful participation and debate.',
    prize: '₹3,000',
    label: 'RECOGNITION',
  },
  {
    number: '05',
    title: 'Best Photographer',
    description: 'For capturing the defining moments of debate.',
    prize: '₹2,000',
    label: 'INTERNATIONAL PRESS',
  },
  {
    number: '06',
    title: 'Best Caricaturist',
    description: 'For wit and insight in political caricature.',
    prize: '₹2,000',
    label: 'INTERNATIONAL PRESS',
  },
]

export default function PrizePool() {
  const honours = useSeen()
  return (
    <section id="prize-pool" className="roofline prize-section" aria-labelledby="prize-title">
      <Arches />
      <div className="prize-heading">
        <div className="prize-topline">
          <span>LNM MUN ’27</span><span>23 — 24 January</span>
        </div>
        <h2 id="prize-title">Prize Pool</h2>
        <div className="prize-total">
          <p>Prizes worth</p>
          <strong><span>INR</span> 1,20,000+</strong>
        </div>
      </div>
      <div className="honours" ref={honours}>
        <div className="awards-intro">The awards <span>01 — 06</span></div>
        {awards.map(award => (
          <article className="award" key={award.number}>
            <span className="award-number">{award.number}</span>
            <div>
              <span className="award-label">{award.label}</span>
              <h3>{award.title}</h3>
            </div>
            <p>{award.description}</p>
            <div className="award-prize">
              <span>Cash prize</span>
              <strong>{award.prize}</strong>
            </div>
          </article>
        ))}
        <section className="prize-perks" aria-labelledby="perks-title">
          <h3 id="perks-title">Special Perks</h3>
          <ul>
            <li>Trophy</li>
            <li>Cash Prize</li>
            <li>Certificate</li>
            <li>Gifts &amp; Hampers</li>
          </ul>
        </section>
        <footer className="prize-footer">
          <span>Debate · Diplomacy · Distinction</span>
          <span>LNMIIT Jaipur / 2027</span>
        </footer>
      </div>
    </section>
  )
}
