import { norm, minus, rotate, type V, type Site, type Edge } from './spatial'

/** Orthographic camera and software z-buffer. No browser GPU is required. */
type RGB = [number, number, number]
type Paint = { rgb: RGB; radius: number; light?: boolean }
export const palette: Record<string, Paint> = {
  H: { rgb: [230, 238, 244], radius: 0.215, light: true },
  C: { rgb: [48, 69, 87], radius: 0.335 },
  O: { rgb: [219, 65, 32], radius: 0.34 },
  N: { rgb: [43, 112, 191], radius: 0.345 },
  B: { rgb: [238, 169, 112], radius: 0.335, light: true },
  F: { rgb: [122, 184, 139], radius: 0.28, light: true },
  Cl: { rgb: [56, 149, 90], radius: 0.41 },
  P: { rgb: [224, 126, 28], radius: 0.4 },
  S: { rgb: [227, 181, 49], radius: 0.41, light: true },
  Corner: { rgb: [36, 101, 151], radius: 0.103 },
  Face: { rgb: [41, 144, 106], radius: 0.089 },
  Centre: { rgb: [215, 77, 38], radius: 0.112 },
  Interior: { rgb: [215, 77, 38], radius: 0.08 },
}
export type Camera = { yaw: number; pitch: number; zoom: number; solid: boolean; labels: boolean }
export type Projected = { x: number; y: number; z: number; r: number; site: Site; index: number }
export const width = 1200,
  height = 740
export function project(sites: Site[], cam: Camera) {
  const centre = [0, 1, 2].map((i) => {
    const coords = sites.map((s) => s.at[i])
    return (Math.min(...coords) + Math.max(...coords)) / 2
  }) as V
  const radii = sites.map(
    (s) => palette[s.label].radius * (cam.solid ? (s.label === 'H' ? 3.6 : 3.05) : 1),
  )
  const size = Math.max(...sites.map((s, i) => norm(minus(s.at, centre)) + radii[i]))
  const scale = (height * 0.445 * cam.zoom) / size
  const points = sites.map((site, index) => {
    const [x, y, z] = rotate(minus(site.at, centre), cam.yaw, cam.pitch)
    return {
      site,
      index,
      x: width / 2 + scale * x,
      y: height / 2 - scale * y,
      z: scale * z,
      r: radii[index] * scale,
    }
  })
  return { points, scale }
}
export function pick(points: Projected[], x: number, y: number) {
  let front = -Infinity,
    chosen = -1
  for (const p of points) {
    const remaining = p.r * p.r - (x - p.x) ** 2 - (y - p.y) ** 2
    if (remaining >= 0 && p.z + Math.sqrt(remaining) > front) {
      front = p.z + Math.sqrt(remaining)
      chosen = p.index
    }
  }
  return chosen
}
export function createRenderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const frame = ctx.createImageData(width, height)
  const rgba = frame.data
  const depth = new Float32Array(width * height)
  function fragment(i: number, z: number, nx: number, ny: number, nz: number, rgb: RGB) {
    if (z <= depth[i]) return
    depth[i] = z
    // Key light at upper left, cool fill and a small specular highlight.
    const intensity = Math.max(0, -0.46 * nx - 0.62 * ny + 0.63 * nz)
    const spec = Math.max(0, -0.255 * nx - 0.344 * ny + 0.904 * nz)
    const rim = (1 - nz) ** 3
    const light = (0.43 + 0.64 * intensity + 0.08 * nz) * (1 - 0.25 * rim)
    const highlight = 140 * spec ** 32 + 15 * rim
    const k = i * 4
    rgba[k] = rgb[0] * light + highlight
    rgba[k + 1] = rgb[1] * light + highlight + 2
    rgba[k + 2] = rgb[2] * light + highlight + 5
    rgba[k + 3] = 255
  }
  function ball({ x, y, z, r, site }: Projected) {
    const { rgb } = palette[site.label]
    const low = Math.max(0, Math.ceil(y - r)),
      high = Math.min(height - 1, Math.floor(y + r))
    for (let py = low; py <= high; py++) {
      const dy = py - y
      const left = r * r - dy * dy
      const extent = Math.sqrt(Math.max(0, left))
      const end = Math.min(width - 1, Math.floor(x + extent))
      for (let px = Math.max(0, Math.ceil(x - extent)); px <= end; px++) {
        const dx = px - x,
          dz = Math.sqrt(Math.max(0, left - dx * dx))
        fragment(py * width + px, z + dz, dx / r, dy / r, dz / r, rgb)
      }
    }
  }
  function stick(a: Projected, b: Projected, r: number, shift: number, rgb: RGB) {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      dz = b.z - a.z
    const plane = dx * dx + dy * dy
    if (plane < 1e-9) return
    const length = plane + dz * dz
    const x0 = a.x - (shift * dy) / Math.sqrt(plane),
      y0 = a.y + (shift * dx) / Math.sqrt(plane)
    const bottom = Math.min(height - 1, Math.ceil(y0 + Math.max(dy, 0) + r))
    const left = Math.max(0, Math.floor(x0 + Math.min(dx, 0) - r))
    const right = Math.min(width - 1, Math.ceil(x0 + Math.max(dx, 0) + r))
    for (let y = Math.max(0, Math.floor(y0 + Math.min(0, dy) - r)); y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        const u = ((x - x0) * dx + (y - y0) * dy) / plane
        const px = x - x0 - u * dx,
          py = y - y0 - u * dy
        const remaining = r * r - px * px - py * py
        if (remaining < 0) continue
        // Intersect a view ray with the cylinder, then clip to its two ends.
        const h = Math.sqrt((remaining * length) / plane)
        const t = u + (h * dz) / length
        if (t < 0 || t > 1) continue
        const z = a.z + u * dz + h
        fragment(
          y * width + x,
          z,
          (x - x0 - t * dx) / r,
          (y - y0 - t * dy) / r,
          (z - a.z - t * dz) / r,
          rgb,
        )
      }
    }
  }
  return (sites: Site[], edges: Edge[], cam: Camera, selected: number[]) => {
    rgba.fill(0)
    depth.fill(-Infinity)
    const { points, scale } = project(sites, cam)
    if (!cam.solid)
      for (const [from, to, order = 1] of edges) {
        const radius = order === 0 ? 0.007 : order === 2 ? 0.049 : 0.078
        for (let j = 0; j < Math.max(1, order); j++)
          stick(
            points[from],
            points[to],
            scale * radius,
            order === 2 ? (j - 0.5) * 0.174 * scale : 0,
            order === 0 ? [76, 98, 111] : [166, 182, 191],
          )
      }
    for (const p of points) ball(p)
    ctx.putImageData(frame, 0, 0)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const p of points) {
      const { x, y, r, site, index } = p
      if (x < 0 || x >= width || y < 0 || y >= height || pick(points, x, y) !== index) continue
      const slot = selected.indexOf(index)
      if (slot >= 0) {
        ctx.strokeStyle = '#152d44'
        ctx.lineWidth = 6
        ctx.setLineDash([11, 6])
        ctx.beginPath()
        ctx.arc(x, y, r + 7, 0, 2 * Math.PI)
        ctx.stroke()
        ctx.setLineDash([])
      }
      if (cam.labels || slot >= 0) {
        ctx.fillStyle = palette[site.label].light ? '#132b3d' : 'white'
        ctx.font = '650 ' + Math.min(42, Math.max(19, r * 0.74)) + 'px DM, sans-serif'
        ctx.fillText(
          (site.share ? String(index + 1) : site.label) + (slot >= 0 ? '·' + (slot + 1) : ''),
          x,
          y + 2,
        )
      }
    }
    // A miniature set of axes stays tied to the model as it turns.
    const axes: V[] = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]
    axes.forEach((axis, i) => {
      const [x, y] = rotate(axis, cam.yaw, cam.pitch)
      ctx.fillStyle = ctx.strokeStyle = ['#a33b1c', '#286244', '#2b5a87'][i]
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(95, 646)
      ctx.lineTo(95 + 60 * x, 646 - 60 * y)
      ctx.stroke()
      ctx.font = '600 25px DM, sans-serif'
      if (Math.hypot(x, y) > 0.3) ctx.fillText('xyz'[i], 95 + 80 * x, 646 - 80 * y)
    })
    return points
  }
}
