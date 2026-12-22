import { useId } from 'react'
import marks from './marks.json'

const blueInk = '-1.7 0 1.7 0 -0.05'
const cutouts = {
  society: { file: 'debate-society.jpg', width: 200, height: 200, viewBox: '0 0 200 200', ink: '-0.26 -0.88 -0.09 0 1.2' },
  UNGA: { file: 'unga.png', width: 726, height: 461, viewBox: '162 67 402 342', ink: blueInk },
  IP: { file: 'international-press.png', width: 920, height: 763, viewBox: '0 0 920 763', ink: blueInk },
  UNSC: { file: 'unsc.png', width: 563, height: 563, viewBox: '0 0 563 478', ink: blueInk },
}

function CutoutMark({ name, label }) {
  const id = useId()
  const { file, width, height, viewBox, ink } = cutouts[name]
  return (
    <svg className={`mark mark-${name}`} viewBox={viewBox} style={{ overflow: 'hidden' }}
      aria-hidden={!label} role={label ? 'img' : undefined} aria-label={label}>
      <defs>
        <filter id={id + '-ink'} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${ink}`} />
        </filter>
        <mask id={id}>
          <image href={`/images/${file}`} width={width} height={height} filter={`url(#${id}-ink)`} />
        </mask>
      </defs>
      <rect width={width} height={height} fill="currentColor" mask={`url(#${id})`} />
    </svg>
  )
}

export function Mark({ name, label }) {
  if (cutouts[name]) {
    return <CutoutMark name={name} label={label} />
  }
  const { viewBox, d } = marks[name]
  return (
    <svg className={`mark mark-${name}`} viewBox={viewBox} fill="currentColor"
      aria-hidden={!label} role={label ? 'img' : undefined} aria-label={label}>
      <path fillRule="evenodd" d={d} />
    </svg>
  )
}

// The poster's own lettering, drawn from theme.png. Both words share one height.
const lnm = 'M0 0H158C137 12 130 32 130 62V290C212 290 287 243 294 153C294 200 290 258 283 300H0C25 281 33 262 33 236V60C33 28 23 12 0 0Z M293 0H406L569 197V150C569 70 555 20 522 0H611C587 12 580 35 580 65V300H525L335 50V165C335 240 352 278 393 300H294C318 282 326 255 326 215V70C326 35 317 14 293 0Z M628 0H742L836 171 911 0H1041C1018 14 1010 32 1010 62V232C1010 262 1020 284 1043 300H881C902 284 910 262 910 236V44L797 298 663 46V170C663 242 680 280 713 300H617C643 284 653 258 653 215V60C653 28 645 10 628 0Z'
const mun = 'M5 4H119L200 167 270 4H369C350 15 345 35 345 62V235C345 262 356 285 377 299H235C256 285 264 262 264 236V52L165 296 45 50V172C45 242 62 280 103 299H0C25 282 35 258 35 215V62C35 30 27 14 5 4Z M376 4H511C490 16 485 36 485 64V200C485 252 506 281 542 281C582 281 608 245 608 165C608 80 597 25 562 4H647C628 16 622 36 622 66V190C622 265 580 302 512 302C440 302 398 265 398 195V64C398 32 392 14 376 4Z M654 4H754L897 197V150C897 75 885 25 851 4H938C916 16 908 38 908 75V299H854L687 54V170C687 242 707 280 746 299H641C667 282 677 255 677 215V64C677 32 671 14 654 4Z M999 124C1024 104 1036 84 1036 65C1032 66 1030 66 1026 66C1008 66 997 52 997 34C997 14 1012 0 1031 0C1052 0 1066 16 1066 40C1066 76 1040 108 999 124Z M1044 299C1130 205 1188 160 1188 85C1188 45 1170 20 1141 20C1120 20 1101 36 1101 57C1124 57 1136 71 1136 88C1136 105 1122 118 1105 118C1086 118 1074 104 1074 82C1074 36 1114 0 1170 0C1222 0 1260 34 1260 82C1260 165 1175 185 1114 239H1206C1244 239 1264 222 1278 185C1278 215 1273 262 1267 299Z M1281 4H1474C1440 88 1414 150 1414 218C1414 252 1420 278 1432 299H1304C1325 225 1370 150 1438 56H1335C1305 56 1290 74 1278 110C1276 80 1279 40 1281 4Z'

export function Lettering() {
  return (
    <span className="lettering" aria-hidden="true">
      <svg viewBox="0 0 1043 302" fill="currentColor"><path d={lnm} /></svg>
      <svg viewBox="0 0 1474 302" fill="currentColor"><path d={mun} /></svg>
    </span>
  )
}

export function Wordmark() {
  return <span className="nameplate" role="img" aria-label="LNM MUN’27"><Lettering /></span>
}
