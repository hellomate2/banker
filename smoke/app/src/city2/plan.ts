export interface Lot { x: number; z: number; w: number; h: number }
export interface District { x: number; z: number; w: number; d: number; s: number }
export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v) }

/** Squarified treemap: one district per sector, area proportional to company count. */
function treemap(items: { s: number; n: number }[], x: number, z: number, w: number, d: number): District[] {
  const total = items.reduce((a, b) => a + b.n, 0), k = (w * d) / total
  const out: District[] = []; let rest = [...items].sort((a, b) => b.n - a.n)
  while (rest.length) {
    const side = Math.min(w, d); let row: typeof rest = [], best = Infinity
    for (let i = 1; i <= rest.length; i++) {
      const r = rest.slice(0, i), a = r.reduce((q, b) => q + b.n * k, 0), t = a / side
      const worst = Math.max(...r.map((b) => Math.max(t / ((b.n * k) / t), (b.n * k) / t / t)))
      if (worst > best) break
      best = worst; row = r
    }
    const t = row.reduce((q, b) => q + b.n * k, 0) / side; let o = 0
    for (const b of row) {
      const l = (b.n * k) / t
      out.push(w >= d ? { x, z: z + o, w: t, d: l, s: b.s } : { x: x + o, z, w: l, d: t, s: b.s }); o += l
    }
    if (w >= d) { x += t; w -= t } else { z += t; d -= t }
    rest = rest.slice(row.length)
  }
  return out
}

/** Height depends only on asset rank (0..1), so taller always means bigger. Steep at the top: most of the city is low. */
export const height = (r: number) => 0.55 + 1.5 * r + 4 * r ** 7 + 8 * r ** 34 + 20 * r ** 230

export const PAD = 2.3
export function plan(sectors: number[], assets: number[], nSect: number) {
  const by: number[][] = Array.from({ length: nSect }, () => [])
  sectors.forEach((s, i) => by[s].push(i))
  const n = sectors.length, size = Math.sqrt(n) * 2.3
  const dist = treemap(by.map((b, s) => ({ s, n: b.length + 12 })).filter((b) => b.n > 12), -size / 2, -size / 2, size, size)
  const lots: Lot[] = new Array(n), rank = new Float32Array(n)
  assets.map((a, i) => [a, i]).sort((a, b) => a[0] - b[0]).forEach(([, i], k) => (rank[i] = (k + 1) / n))
  for (const D of dist) {
    const w = D.w - PAD * 2, d = D.d - PAD * 2, ids = by[D.s].slice().sort((a, b) => assets[b] - assets[a])
    // The biggest companies take a 2x2 plot; a side street runs after every fourth plot.
    const big = Math.max(2, ids.filter((i) => rank[i] > 0.972).length), need = ids.length + big * 3, ST = 0.55
    let c = Math.sqrt((w * d) / need), nx = 0, nz = 0
    const fit = (L: number) => Math.floor((L + ST) / (c + ST / 4))
    do { c *= 0.996; nx = fit(w); nz = fit(d) } while (nx * nz < need + Math.min(nx, nz) * 0.5)
    const cx = (w - Math.floor((nx - 1) / 4) * ST) / nx, cz = (d - Math.floor((nz - 1) / 4) * ST) / nz
    const X = (i: number) => D.x + PAD + (i + 0.5) * cx + Math.floor(i / 4) * ST, Z = (j: number) => D.z + PAD + (j + 0.5) * cz + Math.floor(j / 4) * ST
    // One to three uneven centres, so each skyline has its own profile instead of a cone.
    const hubs = Array.from({ length: ids.length > 480 ? 3 : ids.length > 250 ? 2 : 1 }, (_, k) => [0.5 + (rnd(D.s * 9 + k) - 0.5) * 0.62, 0.5 + (rnd(D.s * 5 + k + 40) - 0.5) * 0.62, k * 0.07])
    const cost = (i: number, j: number) => { const u = (i + 0.5) / nx, v = (j + 0.5) / nz; return Math.min(...hubs.map((h) => Math.hypot((u - h[0]) * w, (v - h[1]) * d) / Math.max(w, d) + h[2])) + (rnd(i * 71 + j * 13 + D.s) - 0.5) * 0.26 }
    const used = new Uint8Array(nx * nz), m = Math.min(cx, cz)
    const pairs: [number, number, number][] = []
    for (let i = 0; i + 1 < nx; i++) if (i % 4 !== 3) for (let j = 0; j + 1 < nz; j++) if (j % 4 !== 3) pairs.push([i, j, cost(i, j)])
    pairs.sort((a, b) => a[2] - b[2])
    let k = 0
    for (const [i, j] of pairs) {
      if (k >= big) break
      if (used[i * nz + j] || used[(i + 1) * nz + j] || used[i * nz + j + 1] || used[(i + 1) * nz + j + 1]) continue
      used[i * nz + j] = used[(i + 1) * nz + j] = used[i * nz + j + 1] = used[(i + 1) * nz + j + 1] = 1
      const id = ids[k++]; lots[id] = { x: (X(i) + X(i + 1)) / 2, z: (Z(j) + Z(j + 1)) / 2, w: m * (1.32 + 0.3 * rnd(id)), h: height(rank[id]) }
    }
    const cells: [number, number, number][] = []
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (!used[i * nz + j]) cells.push([X(i), Z(j), cost(i, j)])
    cells.sort((a, b) => a[2] - b[2])
    for (let q = 0; k < ids.length; k++, q++) { const id = ids[k]; lots[id] = { x: cells[q][0], z: cells[q][1], w: m * (0.66 + 0.24 * rnd(id)), h: height(rank[id]) } }
  }
  return { lots, dist, size }
}
