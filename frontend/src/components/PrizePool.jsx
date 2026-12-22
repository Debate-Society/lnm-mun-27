import './PrizePool.css'
import Arches from './Arches.jsx'
import useSeen from '../useSeen.js'

const awards = [
  {
    number: '01',
    title: 'Best Delegate',
    description: 'For outstanding diplomacy and leadership.',
    prize: '₹10,000',
    label: 'THE HIGHEST HONOUR',
  },
  {
    number: '02',
    title: 'High Commendation',
    description: 'For exceptional performance and research.',
    prize: '₹5,000',
    label: 'DISTINCTION',
  },
  {
    number: '03',
    title: 'Special Mention',
    description: 'For impactful participation and debate.',
    prize: '₹3,000',
    label: 'RECOGNITION',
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
          <strong><span>INR</span> 18,000</strong>
        </div>
      </div>
      <div className="honours" ref={honours}>
        <div className="awards-intro">The awards <span>01 — 03</span></div>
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
        <footer className="prize-footer">
          <span>Debate · Diplomacy · Distinction</span>
          <span>LNMIIT Jaipur / 2027</span>
        </footer>
      </div>
    </section>
  )
}
