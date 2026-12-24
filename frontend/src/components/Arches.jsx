import useSeen from '../useSeen.js'

// Element.png, cut into its own frames and flowers so each can move. At rest it is the
// original artwork pixel for pixel. One repeat is 1003 x 373.
const repeats = 9
const parts = [
  { name: 'big', x: -1, width: 621, flower: [233, 168, 155, 202] },
  { name: 'small', x: 618, width: 386, flower: [773, 209, 73, 108] },
]

export default function Arches({ vertical = false }) {
  const ref = useSeen()
  const length = repeats * 1003
  // Start on a small arch's far side so a big arch sits dead centre.
  const start = length / 2 - 309.5 - 1003 * Math.floor(repeats / 2) - 1003
  return (
    <svg ref={ref} className="arches" aria-hidden="true"
      viewBox={vertical ? `0 0 373 ${length}` : `0 0 ${length} 373`}
      preserveAspectRatio={vertical ? 'xMaxYMid slice' : 'xMidYMax slice'}>
      <g transform={vertical ? `translate(0 ${length}) rotate(-90)` : undefined}>
        {Array.from({ length: repeats + 2 }, (_, i) => parts.map(({ name, x, width, flower }, j) => {
          const left = start + i * 1003
          const middle = left + x + width / 2
          return (
            <g key={`${i}${name}`} className="arch" style={{ '--order': Math.round(Math.abs(middle - length / 2) / 501) }}>
              <image href={`/element/arch-${name}.webp`} x={left + x} width={width} height="373" />
              <image className="flower" href={`/element/flower-${name}.webp`}
                x={left + flower[0]} y={flower[1]} width={flower[2]} height={flower[3]} />
            </g>
          )
        }))}
      </g>
    </svg>
  )
}
