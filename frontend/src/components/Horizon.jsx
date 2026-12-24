import { createWater, layer, size, useScene } from './scene.js'

// The poster's scene, drawn live. The palace is measured from theme.png:
// origin at the centre of its waterline, x outward, y up, 2570 units wide.
const HALF = 1285
const SUN = 510
const TOP = 905 // crown of the sun above the water
// Sampled from the lit parts of theme.png and the inks of Element.png
const c = {
  wall: '#fbb03f', lit: '#ffd071', shade: '#f08a2c', clay: '#f4742a', clayDark: '#d4501a',
  trim: '#fff0cd', recess: '#0b5a66', gold: '#f69f24', sun: '#fa7422', leaf: '#5f8f35', leafLit: '#96b443', bank: '#3d8f73',
}
const hills = [
  { fill: '#b4d3a0', height: 900, seed: 1.3, drift: 5 },
  { fill: '#6bb8a6', height: 660, seed: 4.1, drift: 10 },
  { fill: '#2b969a', height: 410, seed: 7.7, drift: 16 },
]

function drawPalace(ctx) {
  const rect = (x, y, w, h, fill) => { ctx.fillStyle = fill; ctx.fillRect(x, -y - h, w, h) }
  const arch = (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.moveTo(x - w / 2, -y)
    ctx.lineTo(x - w / 2, -y - h + w * .55)
    // a shallow cusp at the crown gives the Rajput profile
    ctx.bezierCurveTo(x - w / 2, -y - h + w * .12, x - w * .2, -y - h + w * .06, x, -y - h)
    ctx.bezierCurveTo(x + w * .2, -y - h + w * .06, x + w / 2, -y - h + w * .12, x + w / 2, -y - h + w * .55)
    ctx.lineTo(x + w / 2, -y)
    ctx.fill()
  }
  const opening = (x, y, w, h) => { arch(x, y, w + 18, h + 11, c.trim); arch(x, y, w, h, c.recess) }
  const finial = (x, y, s) => {
    ctx.fillStyle = c.gold
    ctx.beginPath()
    ctx.ellipse(x, -y - 8 * s, 13 * s, 8 * s, 0, 0, 7)
    ctx.ellipse(x, -y - 24 * s, 7 * s, 7 * s, 0, 0, 7)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(x - 3.5 * s, -y - 26 * s)
    ctx.lineTo(x, -y - 70 * s)
    ctx.lineTo(x + 3.5 * s, -y - 26 * s)
    ctx.fill()
  }
  const dome = (x, y, w, h) => {
    const shape = inset => {
      const r = w / 2 - inset
      ctx.beginPath()
      ctx.moveTo(x - r * .93, -y)
      ctx.bezierCurveTo(x - r * 1.16, -y - h * .5, x - r * .72, -y - h * .86, x, -y - h)
      ctx.bezierCurveTo(x + r * .72, -y - h * .86, x + r * 1.16, -y - h * .5, x + r * .93, -y)
      ctx.fill()
    }
    ctx.fillStyle = c.gold
    shape(0)
    ctx.save()
    ctx.beginPath()
    ctx.rect(x - w, -y - h, w * .92, h)
    ctx.clip()
    ctx.fillStyle = c.lit
    shape(w * .07)
    ctx.restore()
    rect(x - w * .5, y - 2, w, 12, c.trim)
    finial(x, y + h - 4, w / 210)
  }
  const chhatri = (x, y, w, open, h) => {
    rect(x - w / 2, y, w, open, c.clay)
    for (const side of [-1, 0, 1]) opening(x + side * w * .315, y + 22, w * .2, open - 34)
    rect(x - w / 2, y, w, 22, c.lit)
    rect(x - w * .6, y + open, w * 1.2, 11, c.trim)
    rect(x - w * .55, y + open - 7, w * 1.1, 7, c.clayDark)
    dome(x, y + open + 11, w * .92, h)
  }
  const tree = (x, y, r) => {
    const puffs = [[-.62, .1, .5], [.62, .08, .5], [-.3, .52, .55], [.34, .5, .54], [0, .05, .62]]
    for (const [fill, dx, dy, k] of [[c.leaf, 0, 0, 1], [c.leafLit, -.1, .13, .72]]) {
      ctx.fillStyle = fill
      for (const [px, py, pr] of puffs) {
        ctx.beginPath()
        ctx.arc(x + (px * k + dx) * r, -y - (py * k + dy) * r, pr * r * k, 0, 7)
        ctx.fill()
      }
    }
  }

  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side, 1)

    tree(750, 455, 150)
    tree(395, 465, 145)
    tree(235, 450, 135)
    tree(560, 420, 84)
    chhatri(905, 398, 128, 92, 82)

    // Main range: upper wall, lower arcade, terrace balustrade
    rect(0, 0, 1022, 366, c.wall)
    rect(905, 0, 117, 366, c.clay)
    rect(462, 0, 443, 176, c.clay)
    rect(160, 0, 302, 176, c.lit)
    rect(0, 174, 1022, 10, c.trim)
    rect(0, 362, 1022, 9, c.trim)
    rect(150, 398, 872, 7, c.trim)
    for (let x = 160; x < 1020; x += 27) rect(x, 368, 7, 32, x % 4 ? c.trim : c.lit)
    for (let x = 160; x < 1022; x += 135) rect(x - 5, 364, 17, 48, c.lit)
    for (const x of [290, 410, 525, 670]) opening(x, 10, 74, 112)
    opening(790, 10, 54, 80)
    for (const [x, y, w, h] of [[280, 208, 46, 78], [425, 208, 46, 78], [625, 262, 36, 46], [800, 232, 40, 50], [978, 204, 42, 70], [978, 14, 42, 78]]) {
      rect(x - w / 2 - 7, y - 7, w + 14, h + 14, c.trim)
      rect(x - w / 2, y, w, h, c.recess)
      rect(x - 2, y, 4, h, c.trim)
    }
    // Stair
    ctx.fillStyle = c.trim
    ctx.beginPath()
    ctx.moveTo(372, -372); ctx.lineTo(735, -184); ctx.lineTo(940, -184)
    ctx.lineTo(940, -212); ctx.lineTo(742, -212); ctx.lineTo(372, -404)
    ctx.fill()
    ctx.strokeStyle = c.shade
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(376, -380); ctx.lineTo(738, -193); ctx.lineTo(940, -193)
    ctx.stroke()

    // Corner tower
    rect(1022, 0, 248, 392, c.wall)
    rect(1022, 0, 66, 392, c.shade)
    rect(1205, 0, 65, 392, c.lit)
    for (const x of [1055, 1147, 1238]) {
      opening(x, 14, 34, 102)
      opening(x, 198, 34, 90)
    }
    for (const y of [184, 384]) rect(1012, y, 268, 10, c.trim)
    chhatri(1146, 394, 212, 116, 138)
    rect(1010, -6, 275, 14, c.trim)
    ctx.restore()
  }

  // Central pavilion
  rect(-160, 0, 320, 556, c.wall)
  rect(-160, 0, 40, 556, c.shade)
  rect(120, 0, 40, 556, c.lit)
  for (const x of [-94, 0, 94]) {
    opening(x, 10, 74, 112)
    opening(x, 190, 66, 104)
    opening(x, 398, 66, 96)
  }
  rect(-172, 172, 344, 26, c.lit)
  rect(-172, 166, 344, 8, c.clayDark)
  rect(-182, 314, 364, 11, c.trim)
  rect(-170, 372, 340, 24, c.lit)
  rect(-160, 364, 320, 9, c.clayDark)
  ctx.fillStyle = c.gold // the curved bangla roof
  ctx.beginPath()
  ctx.moveTo(-190, -512)
  ctx.bezierCurveTo(-150, -650, -70, -690, 0, -692)
  ctx.bezierCurveTo(70, -690, 150, -650, 190, -512)
  ctx.quadraticCurveTo(0, -585, -190, -512)
  ctx.fill()
  ctx.fillStyle = c.lit
  ctx.beginPath()
  ctx.moveTo(-168, -520)
  ctx.bezierCurveTo(-130, -622, -60, -652, 0, -654)
  ctx.bezierCurveTo(60, -652, 130, -622, 168, -520)
  ctx.quadraticCurveTo(0, -588, -168, -520)
  ctx.fill()
  ctx.strokeStyle = c.trim
  ctx.lineWidth = 11
  ctx.beginPath()
  ctx.moveTo(-196, -508)
  ctx.quadraticCurveTo(0, -584, 196, -508)
  ctx.stroke()
  for (const [x, y, s] of [[-140, 610, .7], [-74, 664, .8], [0, 686, 1], [74, 664, .8], [140, 610, .7]]) finial(x, y, s)
  rect(-HALF, -6, HALF * 2, 12, c.trim)
}

function create(ctx, hero) {
  const land = layer() // everything above the waterline, re-composed each frame so the water can mirror it
  const palace = layer()
  let W, H, ratio, shore, unit, ridges, water, lean = 0

  function measure(width, height, density) {
    [W, H, ratio] = [width, height, density]
    const top = hero.getBoundingClientRect().top
    const bar = hero.querySelector('.conference-bar')
    const type = hero.querySelector('.hero-content').getBoundingClientRect().bottom - top
    shore = Math.round(bar.getBoundingClientRect().top - top)
    const calm = Math.min(...[...bar.children].map(child => child.getBoundingClientRect().top)) - top
    // A landmark on the horizon, never a rival to the nameplate: under a quarter of a wide screen,
    // and never crowding the type above it.
    // The floor matters: the loops below step by it, so zero (measured before the styles land) would never end.
    unit = Math.max(.02, Math.min(W > 1240 ? W * .23 : Math.max(W * .31, Math.min(W * .76, 390)), (shore - type - 24) / TOP * HALF * 2) / (HALF * 2))
    size(ctx, W, H, ratio)
    size(land, W, shore, ratio)
    size(palace, HALF * 2 * unit + 8, 800 * unit, ratio)
    palace.setTransform(unit * ratio, 0, 0, unit * ratio, palace.canvas.width / 2, palace.canvas.height)
    drawPalace(palace)

    ridges = hills.map(({ height: peak, seed }) => {
      const path = new Path2D()
      path.moveTo(-40, shore)
      for (let x = -40; x <= W + 40; x += 6) {
        const far = Math.min(1, Math.abs(x - W / 2) / Math.max(W / 2, HALF * unit * 1.25))
        const u = (x - W / 2) / (unit * 1900)
        const roll = .74 + .17 * Math.sin(u * 1.9 + seed) + .09 * Math.sin(u * 4.3 + seed * 2.1)
        path.lineTo(x, shore - peak * unit * roll * (.3 + .7 * far * far * (3 - 2 * far)))
      }
      path.lineTo(W + 40, shore)
      return path
    })
    const bank = new Path2D() // the line of trees along the far bank
    for (let x = -40, i = 0; x < W + 40; x += 38 * unit, i++) {
      const crown = (34 + 15 * Math.sin(i * 2.4) + 13 * Math.sin(i * .71)) * unit
      bank.moveTo(x, shore)
      bank.arc(x, shore - 30 * unit - crown * .5, crown, 0, 7)
    }
    bank.rect(-40, shore - 34 * unit, W + 80, 34 * unit)
    ridges.push(bank)
    water = createWater(W, H, ratio, { shore, calm: calm + 14, squash: 1.15, shallow: '#268d90', deep: '#12767a' })
  }

  function paint({ t, age, pointer }) {
    const risen = 1 - (1 - Math.min(1, age / 2200)) ** 3
    const scrolled = Math.min(1, scrollY / H)
    lean += (pointer.x - lean) * .05

    land.setTransform(ratio, 0, 0, ratio, 0, 0)
    land.clearRect(0, 0, W, shore)
    const glow = land.createLinearGradient(0, shore - TOP * unit * 1.5, 0, shore)
    glow.addColorStop(0, '#fbcf7e00')
    glow.addColorStop(1, '#fbc46c')
    land.fillStyle = glow
    land.fillRect(0, 0, W, shore)
    land.fillStyle = c.sun
    land.beginPath()
    land.arc(W / 2 - lean * 3, shore - (TOP - SUN - (1 - risen) * 620 - scrolled * 520) * unit, SUN * unit, 0, 7)
    land.fill()
    ridges.forEach((ridge, i) => {
      land.save()
      land.translate(-lean * (hills[i]?.drift ?? 18), 0)
      land.fillStyle = hills[i]?.fill ?? (W > 1240 ? c.bank : c.leaf) // a full-width hedge pulls the eye off the name on wide screens
      land.fill(ridge)
      land.restore()
    })
    const pw = palace.canvas.width / ratio
    const ph = palace.canvas.height / ratio
    land.drawImage(palace.canvas, W / 2 - pw / 2, shore - ph, pw, ph)

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, W, H)
    ctx.drawImage(land.canvas, 0, 0, W, shore)
    water(ctx, land, shore, t, pointer)
  }

  return { measure, paint }
}

export default function Horizon() {
  return <canvas className="horizon" ref={useScene(create, '.hero-content')} aria-hidden="true" />
}
