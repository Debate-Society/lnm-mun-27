import border from './border.json'

// The repeating unit from Element.png, separated into five ink layers.
const inks = ['ink', 'orange', 'saffron', 'gold', 'teal']

export default function Borders() {
  return ['left', 'right'].map(side => (
    <div className={`border-${side}`} aria-hidden="true" key={side}>
      <svg className="border-art" viewBox="0 0 375 2005">
        {side === 'left' && (
          <defs>
            <g id="ornament">
              {border.map((d, i) => (
                <path key={inks[i]} d={d} fillRule="evenodd" fill={`var(--${inks[i]})`} />
              ))}
            </g>
          </defs>
        )}
        <use href="#ornament" />
        <use href="#ornament" y="1002" />
      </svg>
    </div>
  ))
}
