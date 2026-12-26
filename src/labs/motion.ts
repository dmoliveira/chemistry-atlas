export function shells(electrons: number) {
  return [Math.min(electrons, 2), Math.max(0, Math.min(electrons - 2, 8)), Math.max(0, electrons - 10)]
}
export const cellVoltage = (zinc: number, copper: number) =>
  1.1 - (0.05916 / 2) * Math.log10(zinc / copper)

// Fixed random streams let students compare the same paths at different times.
function stream(seed: number) {
  let x = seed | 0
  return () => {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    return (x >>> 0) / 4294967296
  }
}
export function paths(seed: number, n = 256, steps = 200) {
  const rand = stream(seed)
  return Array.from({ length: n }, () => {
    let p = 0
    const xs = [p]
    for (let i = 0; i < steps; i++) {
      p += rand() < 0.5 ? -1 : 1
      xs.push(p)
    }
    return xs
  })
}
export function spread(values: number[]) {
  const mean = values.reduce((s, v) => s + v, 0) / values.length
  const msd = values.reduce((s, v) => s + v * v, 0) / values.length
  return { mean, msd, rms: Math.sqrt(msd) }
}
export type Particle = { x: number; y: number; vx: number; vy: number }
export type Phase = 'Solid' | 'Liquid' | 'Gas'
export function particles(phase: Phase) {
  const rand = stream(142857)
  const dx = phase === 'Gas' ? 49 : 27,
    dy = phase === 'Gas' ? 42 : 26
  return Array.from({ length: 48 }, (_, i) => {
    const theta = rand() * Math.PI * 2
    const speed = (phase === 'Gas' ? 88 : 35) * (0.72 + rand() * 0.56)
    return {
      x: 300 + ((i % 8) - 3.5) * dx,
      y: 285 - Math.floor(i / 8) * dy,
      vx: speed * Math.cos(theta),
      vy: speed * Math.sin(theta),
    }
  })
}
export function region(phase: Phase) {
  const compressed = phase !== 'Gas'
  return {
    left: compressed ? 184 : 42,
    right: compressed ? 416 : 558,
    top: compressed ? 135 : 42,
    bottom: 302,
  }
}
export const radius = 10
/** Equal-mass hard disks in a reflecting rectangle. Use small time steps. */
export function advance(p: Particle[], phase: Phase, dt: number) {
  const { left, right, top, bottom } = region(phase)
  for (const a of p) {
    a.x += dt * a.vx
    a.y += dt * a.vy
  }
  for (let i = 0; i < p.length; i++)
    for (let j = 0; j < i; j++) {
      const a = p[i],
        b = p[j]
      const dx = a.x - b.x,
        dy = a.y - b.y
      const d2 = dx * dx + dy * dy
      if (d2 >= 4 * radius * radius || d2 < 1e-12) continue
      const dist = Math.sqrt(d2),
        ux = dx / dist,
        uy = dy / dist
      const penetration = radius - dist / 2
      a.x += penetration * ux
      a.y += penetration * uy
      b.x -= penetration * ux
      b.y -= penetration * uy
      const normal = (a.vx - b.vx) * ux + (a.vy - b.vy) * uy
      if (normal < 0) {
        a.vx -= normal * ux
        a.vy -= normal * uy
        b.vx += normal * ux
        b.vy += normal * uy
      }
    }
  for (const a of p) {
    if (a.x < left + radius) {
      a.x = left + radius
      a.vx = Math.abs(a.vx)
    }
    if (a.x > right - radius) {
      a.x = right - radius
      a.vx = -Math.abs(a.vx)
    }
    if (a.y < top + radius) {
      a.y = top + radius
      a.vy = Math.abs(a.vy)
    }
    if (a.y > bottom - radius) {
      a.y = bottom - radius
      a.vy = -Math.abs(a.vy)
    }
  }
}
