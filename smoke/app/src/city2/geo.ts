import * as THREE from 'three'
/**
 * Building kits. Each is a few merged boxes in a unit plot.
 * Heights are stored as two numbers: a share of the building height plus a multiple of its width,
 * so roof clutter, spires and pyramids keep their proportions on any tower.
 *   aY  = (share of height, multiple of width)
 *   aF  = (u along the face, v up the face, face width in plot units, kind)   kind 0 facade, 1 plain, 2 round facade, 3 spire
 *   aH  = (face height as share of height, face height as multiple of width)
 */
type V2 = [number, number]
class Kit {
  p: number[] = []; n: number[] = []; y: number[] = []; f: number[] = []; h: number[] = []; ix: number[] = []
  quad(c: [number, V2, number][], n: number[], uv: V2[], fw: number, fh: V2, kind: number) {
    const o = this.p.length / 3
    c.forEach(([x, y, z], i) => { this.p.push(x, 0, z); this.n.push(...n); this.y.push(...y); this.f.push(uv[i][0], uv[i][1], fw, kind); this.h.push(...fh) })
    this.ix.push(o, o + 1, o + 2, o, o + 2, o + 3)
  }
  /** Box, optionally tapering to `top` (scale) or with a sloped roof. */
  box(cx: number, cz: number, w: number, d: number, y0: V2, y1: V2, kind = 0, top = 1, slope = 0) {
    const a = w / 2, b = d / 2, A = a * top, B = b * top, H: V2 = [y1[0] - y0[0], y1[1] - y0[1]], U: V2[] = [[0, 0], [1, 0], [1, 1], [0, 1]], up = top < 1 ? 0.45 : 0
    const hi: V2 = [y1[0], y1[1] + slope], n = (x: number, z: number) => { const l = Math.hypot(x, up, z); return [x / l, up / l, z / l] }
    this.quad([[cx - a, y0, cz + b], [cx + a, y0, cz + b], [cx + A, y1, cz + B], [cx - A, y1, cz + B]], n(0, 1), U, w, H, kind)
    this.quad([[cx + a, y0, cz - b], [cx - a, y0, cz - b], [cx - A, hi, cz - B], [cx + A, hi, cz - B]], n(0, -1), U, w, [H[0], H[1] + slope], kind)
    this.quad([[cx + a, y0, cz + b], [cx + a, y0, cz - b], [cx + A, hi, cz - B], [cx + A, y1, cz + B]], n(1, 0), U, d, H, kind)
    this.quad([[cx - a, y0, cz - b], [cx - a, y0, cz + b], [cx - A, y1, cz + B], [cx - A, hi, cz - B]], n(-1, 0), U, d, H, kind)
    if (top > 0.02) { const l = Math.hypot(slope, d); this.quad([[cx - A, y1, cz + B], [cx + A, y1, cz + B], [cx + A, hi, cz - B], [cx - A, hi, cz - B]], [0, d / l, slope / l], U, w * top, [0, d * top], 1) }
    return this
  }
  round(cx: number, cz: number, r: number, y0: V2, y1: V2, kind = 2, N = 14) {
    const H: V2 = [y1[0] - y0[0], y1[1] - y0[1]], C = 2 * Math.PI * r
    for (let i = 0; i < N; i++) {
      const a = (i / N) * 2 * Math.PI, b = ((i + 1) / N) * 2 * Math.PI, m = (a + b) / 2, P = (t: number): V2 => [cx + Math.cos(t) * r, cz + Math.sin(t) * r], [x0, z0] = P(b), [x1, z1] = P(a)
      this.quad([[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]], [Math.cos(m), 0, Math.sin(m)], [[(i + 1) / N, 0], [i / N, 0], [i / N, 1], [(i + 1) / N, 1]], C, H, kind)
      this.quad([[cx, y1, cz], [x0, y1, z0], [x1, y1, z1], [cx, y1, cz]], [0, 1, 0], [[0.5, 0.5], [0.5, 0.5], [0.5, 0.5], [0.5, 0.5]], 1, [0, 1], 1)
    }
    return this
  }
  spire(cx: number, cz: number, y: number, a: number, len: number, r = 0.035) { return this.box(cx, cz, r * 2, r * 2, [y, a], [y, a + len], 3, 0.25) }
  geo(ids: number[]) {
    const g = new THREE.InstancedBufferGeometry(), at = (k: string, a: number[], n: number) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n))
    at('position', this.p, 3); at('normal', this.n, 3); at('aY', this.y, 2); at('aF', this.f, 4); at('aH', this.h, 2); g.setIndex(this.ix)
    g.setAttribute('aId', new THREE.InstancedBufferAttribute(new Float32Array(ids), 1)); g.instanceCount = ids.length
    return g
  }
}
const O: V2 = [0, 0], T: V2 = [1, 0]
const roof = (k: Kit, s = 1, y = 1) => k.box(-0.14 * s, 0.12 * s, 0.34 * s, 0.28 * s, [y, 0], [y, 0.12 * s], 1).box(0.22 * s, -0.2 * s, 0.18 * s, 0.24 * s, [y, 0], [y, 0.08 * s], 1)

/** 0..4 are low and mid fabric, 5..11 are towers. */
export const KITS: (() => Kit)[] = [
  // low block with a water tank
  () => roof(new Kit().box(0, 0, 1, 0.86, O, T)).round(0.24, 0.2, 0.09, [1, 0.07], [1, 0.24], 1, 8).box(0.24, 0.2, 0.05, 0.05, [1, 0], [1, 0.08], 1),
  // two volumes of different height
  () => roof(new Kit().box(-0.2, 0, 0.6, 1, O, T).box(0.29, 0.1, 0.42, 0.76, O, [0.62, 0]), 0.6),
  // L shape with a stair head
  () => new Kit().box(0, -0.28, 1, 0.44, O, T).box(-0.28, 0.2, 0.44, 0.6, O, [0.8, 0]).box(0.1, -0.28, 0.2, 0.2, T, [1, 0.16], 1).box(-0.28, 0.22, 0.24, 0.2, [0.8, 0], [0.8, 0.09], 1).spire(0.36, -0.36, 1, 0, 0.4, 0.012),
  // warehouse with a pitched roof light
  () => new Kit().box(0, 0, 1, 0.94, O, [0.86, 0]).box(0, 0, 0.8, 0.5, [0.86, 0], T, 1, 0.55).box(-0.36, 0.34, 0.1, 0.1, [0.86, 0], [1, 0.22], 1),
  // slab
  () => new Kit().box(0, 0, 1, 0.42, O, T).box(0, 0, 0.36, 0.56, O, [1, 0.12], 1).box(0.3, 0, 0.22, 0.2, T, [1, 0.09], 1),
  // setback tower
  () => new Kit().box(0, 0, 1, 1, O, [0.36, 0]).box(0.03, -0.03, 0.76, 0.76, [0.36, 0], [0.74, 0]).box(0.05, -0.05, 0.54, 0.54, [0.74, 0], T).box(0.05, -0.05, 0.3, 0.3, T, [1, 0.14], 1).spire(0.13, 0.02, 1, 0.14, 0.7, 0.016),
  // stepped art deco, long spire
  () => new Kit().box(0, 0, 1, 1, O, [0.2, 0]).box(0, 0, 0.84, 0.62, [0.2, 0], [0.72, 0]).box(0, 0, 0.62, 0.84, [0.2, 0], [0.76, 0]).box(0, 0, 0.6, 0.6, [0.72, 0], [0.88, 0]).box(0, 0, 0.42, 0.42, [0.88, 0], [0.95, 0]).box(0, 0, 0.26, 0.26, [0.95, 0], T).box(0, 0, 0.18, 0.18, T, [1, 0.3], 1, 0.3).spire(0, 0, 1, 0.28, 0.95, 0.022),
  // crowned shaft with a pyramid
  () => new Kit().box(0, 0, 0.94, 0.94, O, [0.1, 0]).box(0, 0, 0.78, 0.78, [0.1, 0], [0.9, 0]).box(0, 0, 0.86, 0.86, [0.9, 0], [0.925, 0], 1).box(0, 0, 0.7, 0.7, [0.925, 0], [1, 0.62], 1, 0.04).spire(0, 0, 1, 0.55, 0.45, 0.014),
  // glass wedge
  () => new Kit().box(0, 0, 0.8, 0.66, O, [1, -0.5], 0, 1, 0.62).box(-0.3, 0.42, 0.4, 0.18, O, [0.3, 0]),
  // linked twins
  () => new Kit().box(-0.27, 0.06, 0.42, 0.7, O, T).box(0.27, -0.06, 0.42, 0.7, O, [0.84, 0]).box(0, 0, 0.2, 0.3, [0.5, 0], [0.54, 0], 1).box(0, 0, 1, 1, O, [0.05, 0]).box(-0.27, 0.06, 0.2, 0.4, T, [1, 0.1], 1).spire(-0.27, -0.12, 1, 0.1, 0.55, 0.014),
  // round tower with a mast
  () => new Kit().box(0, 0, 0.96, 0.96, O, [0.07, 0]).round(0, 0, 0.42, [0.07, 0], [0.93, 0], 2, 20).round(0, 0, 0.33, [0.93, 0], T, 2, 20).round(0, 0, 0.16, T, [1, 0.12], 1, 10).spire(0, 0, 1, 0.12, 0.8, 0.018),
  // bundled tubes
  () => new Kit().box(-0.22, -0.22, 0.44, 0.44, O, [0.7, 0]).box(0.22, 0.22, 0.44, 0.44, O, [0.7, 0]).box(0.22, -0.22, 0.44, 0.44, O, T).box(-0.22, 0.22, 0.44, 0.44, O, [0.88, 0]).spire(0.14, -0.22, 1, 0, 0.8, 0.018).spire(0.3, -0.22, 1, 0, 0.62, 0.018),
]
export const quad = (n: number, attrs: Record<string, number>) => {
  const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.getAttribute('position'))
  for (const [k, s] of Object.entries(attrs)) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a) }
  g.instanceCount = 0; return g
}
