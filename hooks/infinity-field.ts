// Plays on the desktop app's GPU and draws the whole backdrop itself: black
// ground, a breathing orange glow and a lattice of small infinity signs, each
// floating on its own. As the pointer passes, the signs under it spin and light
// up, then ease back to rest once it moves on.
//
// One texel of `spin` per lattice cell remembers that cell's angle (r) and glow
// (g) between frames. The lattice matches scene.ts, the picture shown where the
// shader doesn't play: a 1600 x 1000 viewBox drawn with "slice" (cover,
// centered), 40-unit cells from its origin. The shader's y runs up; the
// viewBox's runs down.

import {
  abs,
  clamp,
  cos,
  dot,
  exp,
  floor,
  fract,
  fwidth,
  length,
  max,
  min,
  mix,
  PI,
  picture,
  pointers,
  shader,
  sin,
  size,
  smoothstep,
  step,
  time,
  dt,
  vec2,
  vec3,
  vec4,
  buffer,
} from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'

const VIEW_W = 1600
const VIEW_H = 1000
const CELL = 40
const COLS = 40
const ROWS = 25

const HALF_WIDTH = 8
const STROKE = 0.9
const DRIFT = 2
const REACH = 150

// Slow enough that a spinning sign never reads as flashing.
const SPIN_SPEED = 2
const SETTLE_RATE = 1.5
const GLOW_RATE = 6

const spin: Buffer = buffer({ size: [COLS, ROWS], float: 16, filter: 'nearest' }, p => {
  const previous = spin.at(p.cell)
  const center = vec2((p.cell.x + 0.5) * CELL, (p.cell.y + 0.5) * CELL)
  const nearness = pointerNearness(center)

  // Spin while the pointer is near; otherwise settle to the nearest rest
  // angle (the sign looks the same every half turn).
  const turned = previous.r + dt * SPIN_SPEED * nearness
  const wrapped = turned - floor(turned / PI) * PI
  const rest = step(PI * 0.5, wrapped) * PI
  const settle = min(1, dt * SETTLE_RATE) * (1 - nearness)
  const angle = mix(wrapped, rest, settle)
  const glow = mix(previous.g, nearness, min(1, dt * GLOW_RATE))

  return vec4(angle, glow, 0, 1)
})

export default shader({
  fps: 60,
  passes: [
    spin,
    picture(p => {
      const here = toView(p.point)
      const cell = vec2(floor(here.x / CELL), floor(here.y / CELL))
      const center = vec2((cell.x + 0.5) * CELL, (cell.y + 0.5) * CELL)
      const state = spin.at(cell)

      const seed = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453)
      const driftX = sin(time * 0.5 + seed * 6.283) * DRIFT
      const driftY = cos(time * 0.4 + seed * 9.1) * DRIFT
      const localX = here.x - center.x - driftX
      const localY = here.y - center.y - driftY

      const c = cos(state.r)
      const s = sin(state.r)
      const x = c * localX + s * localY
      const y = -s * localX + c * localY

      const lemniscate = infinityDistance(x, y)
      const edge = fwidth(lemniscate) + 0.001
      const ink = smoothstep(STROKE + edge, STROKE - edge, abs(lemniscate))
      const halo = exp(-(lemniscate * lemniscate) / 18) * state.g

      const ground = vec3(0.012, 0.012, 0.012)
      const orange = vec3(0.886, 0.353, 0.235)
      const ember = emberGlow(here)
      const strength = mix(0.45, 1, state.g)
      const color = vec3(ground + orange * (ember + ink * strength + halo * 0.35))

      return vec4(color.r, color.g, color.b, 1)
    }),
  ],
})

// A point in points (y up) to the scene's viewBox units (y down).
function toView(point: vec2): vec2 {
  const scale = max(size.x / VIEW_W, size.y / VIEW_H)
  const originX = (size.x - VIEW_W * scale) * 0.5
  const originY = (size.y - VIEW_H * scale) * 0.5
  return vec2((point.x - originX) / scale, (size.y - point.y - originY) / scale)
}

// 1 under the pointer, falling off over REACH viewBox units; the strongest
// pointer wins, and one that lifted fades out over a second.
function pointerNearness(center: vec2): number {
  let nearness = 0
  for (const pointer of pointers) {
    const away = length(vec2(center - toView(pointer.at)))
    const fade = 1 - clamp(pointer.gone, 0, 1)
    nearness = max(nearness, exp(-(away / REACH) * (away / REACH)) * fade)
  }
  return nearness
}

// Approximate distance to a lemniscate of Bernoulli, half as wide as HALF_WIDTH:
// (x² + y²)² = a²(x² − y²), divided by its gradient.
function infinityDistance(x: number, y: number): number {
  const a2 = HALF_WIDTH * HALF_WIDTH
  const r2 = x * x + y * y
  const f = r2 * r2 - a2 * (x * x - y * y)
  const gx = 4 * x * r2 - 2 * a2 * x
  const gy = 4 * y * r2 + 2 * a2 * y
  return f / max(length(vec2(gx, gy)), 0.001)
}

// The soft orange glow, centered a little below the middle, breathing slowly.
function emberGlow(here: vec2): number {
  const reach = length(vec2((here.x - 800) / 960, (here.y - 600) / 600))
  const breathe = 0.85 + 0.15 * sin(time * 0.7)
  return 0.16 * (1 - smoothstep(0, 1, reach)) * breathe
}
