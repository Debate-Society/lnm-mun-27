import { useEffect, useRef } from 'react'

export const layer = () => document.createElement('canvas').getContext('2d')

export function size(context, width, height, ratio) {
  context.canvas.width = Math.ceil(width * ratio)
  context.canvas.height = Math.ceil(height * ratio)
}

// Runs a canvas that fills its parent: measures on resize, paints while on screen,
// and paints a single still frame for visitors who prefer reduced motion.
// `create` returns { measure(W, H, ratio), paint({ t, age, pointer }) } and must be a stable function.
export function useScene(create, watch) {
  const canvas = useRef(null)
  useEffect(() => {
    const host = canvas.current.parentElement
    const scene = create(canvas.current.getContext('2d'), host)
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: -1, wake: 0 }
    let frame, born, visible = true

    function loop(now) {
      born ??= now
      pointer.wake *= .96
      scene.paint(still.matches ? { t: 0, age: Infinity, pointer } : { t: now / 1000, age: now - born, pointer })
      frame = visible && !still.matches ? requestAnimationFrame(loop) : undefined
    }
    function wakeUp() {
      if (frame === undefined) frame = requestAnimationFrame(loop)
    }
    function move(event) {
      pointer.x = event.clientX / host.clientWidth * 2 - 1
      pointer.y = event.clientY - host.getBoundingClientRect().top
      pointer.wake = Math.min(1, pointer.wake + .08)
    }

    const resize = new ResizeObserver(() => {
      scene.measure(host.clientWidth, host.clientHeight, Math.min(devicePixelRatio || 1, 2))
      wakeUp()
    })
    resize.observe(host)
    if (watch) resize.observe(document.querySelector(watch))
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wakeUp() })
    seen.observe(host)
    host.addEventListener('pointermove', move)
    still.addEventListener('change', wakeUp)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      host.removeEventListener('pointermove', move)
      still.removeEventListener('change', wakeUp)
    }
  }, [create, watch])
  return canvas
}

// Water from `shore` to the bottom of the canvas. Mirrors `land` in thin strips and lets each
// one sway; the reflection has settled into plain water by `calm`, where type begins.
export function createWater(W, H, ratio, { shore, calm, squash, shallow, deep }) {
  let seed = 7
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const glints = Array.from({ length: Math.round(W / 11) }, () => {
    const depth = random()
    return { x: random(), depth, width: (12 + 70 * random()) * (.4 + depth), phase: random() * 6.3 }
  })
  const strip = 1
  const bleed = 24 // drawn wider than the screen so a swaying strip never shows its end

  return (ctx, land, landHeight, t, pointer) => {
    const depth = H - shore
    const water = ctx.createLinearGradient(0, shore, 0, H)
    water.addColorStop(0, shallow)
    water.addColorStop(1, deep)
    ctx.fillStyle = water
    ctx.fillRect(0, shore, W, depth)
    const reach = calm - shore
    for (let y = 0; y < reach; y += strip) {
      const k = y / reach
      const source = landHeight - (y + strip) * squash
      if (source < 0) break
      const wake = pointer.wake * Math.exp(-(((shore + y - pointer.y) / 26) ** 2)) * 9
      const sway = Math.sin(y * .29 - t * 1.6) * (.8 + k * 3.4) + Math.sin(y * .47 + t * 2.3) * (.3 + k)
        + Math.sin(y * .07 + t * .8) * k * 4 + Math.sin(y * .5 - t * 5) * wake
      ctx.globalAlpha = .7 * (1 - k) ** .8
      ctx.drawImage(land.canvas, 0, source * ratio, land.canvas.width, strip * squash * ratio, sway - bleed, shore + y, W + bleed * 2, strip)
    }
    ctx.fillStyle = '#fbe9c6'
    for (const { x, depth: d, width, phase } of glints) {
      const y = shore + 4 + d * (depth - 6)
      ctx.globalAlpha = Math.max(0, Math.sin(t * .8 + phase)) * (y > calm - 8 ? .09 : .42)
      ctx.fillRect((x * (W + 160) + t * (3 + d * 9)) % (W + 160) - 80, y, width, 1 + d)
    }
    ctx.globalAlpha = 1
  }
}
