import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { KITS, quad } from './city2/geo'
import * as G from './city2/glsl'
import { PAD, rnd, type District, type Lot } from './city2/plan'
export { plan, type District, type Lot } from './city2/plan'

const { TW } = G, V3 = THREE.Vector3, clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)
const SHADOW = 3072, FOV = 32
/** Where home() looks from: compass angle of the camera, and the moon sits behind the city as seen from there. */
const HOME = 1.12, MOON = { a: HOME + Math.PI + 0.2, e: 0.115 }, SUN = { a: HOME + Math.PI + 0.62, e: 0.46 }
interface View { p: THREE.Vector3; t: THREE.Vector3 }
export interface Shot { dist?: number; up?: number; side?: number; dur?: number }

export class City {
  /** Per lot: smoke, fire, present, highlight. `state` chases `target`. */
  state: Float32Array; target: Float32Array; tex: THREE.DataTexture
  camera = new THREE.PerspectiveCamera(FOV, 1, 0.4, 6000); controls: OrbitControls
  onframe: (dt: number) => void = () => {}
  still = matchMedia('(prefers-reduced-motion: reduce)').matches
  /** Per lot: burnt, dimmed, dissolved because it blocks the view. */
  private s2: Float32Array; private t2: Float32Array; private tex2: THREE.DataTexture
  private r: THREE.WebGLRenderer; private scene = new THREE.Scene(); private smokeScene = new THREE.Scene(); private lightScene = new THREE.Scene(); private shadowScene = new THREE.Scene()
  private u: Record<string, THREE.IUniform>; private ground!: THREE.Mesh; private beam!: THREE.Mesh
  private smoke!: THREE.InstancedBufferGeometry; private flame!: THREE.InstancedBufferGeometry; private spark!: THREE.InstancedBufferGeometry
  private rt: Record<'main' | 'smoke' | 'mirror' | 'light' | 'shadow' | 'merge', THREE.WebGLRenderTarget>; private mips: THREE.WebGLRenderTarget[] = []
  private fsq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private fcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private fx: Record<string, THREE.ShaderMaterial> = {}
  private fly: { p: THREE.Vector3; t: THREE.Vector3; k: number; p0: THREE.Vector3; t0: THREE.Vector3; dur: number; lift: number } | null = null
  private subject = -1; private marked = -1; private orbiting = false; private spin = 0; private base: (() => View) | null = () => this.homeView(); private sway = 0; private swayed = 0; private dimmed = 0
  private pad = [0, 0, 0, 0]; private padNow = [0, 0, 0, 0]; private last = 0; private tick = 0; private word!: THREE.Mesh; private wantWord: string | null = null; private hasWord = ''; private wordK = 0; private wordAsp = 0.4; private stale = true; private shadowDirty = true; private W = 1; private H = 1

  constructor(private el: HTMLCanvasElement, public lots: Lot[], public dist: District[], public size: number, _burned: number[] = []) {
    const n = lots.length, th = Math.ceil(n / TW), arr = () => new Float32Array(TW * th * 4), dt = (a: Float32Array) => { const t = new THREE.DataTexture(a, TW, th, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t }
    this.state = arr(); this.target = arr(); this.tex = dt(this.state); this.s2 = arr(); this.t2 = arr(); this.tex2 = dt(this.s2)
    const L = arr(); lots.forEach((l, i) => L.set([l.x, l.z, l.h, l.w], i * 4))
    this.r = new THREE.WebGLRenderer({ canvas: el, antialias: false, powerPreference: 'high-performance' }); this.r.autoClear = false; this.r.toneMapping = THREE.NoToneMapping; this.r.setClearColor(0, 1); this.r.setPixelRatio(this.ratio)
    const T = (w: number, h: number, o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...o })
    const sd = new THREE.DepthTexture(SHADOW, SHADOW, THREE.UnsignedIntType); sd.compareFunction = THREE.LessEqualCompare; sd.minFilter = sd.magFilter = THREE.LinearFilter
    this.rt = { main: T(4, 4, { samples: 4, depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), smoke: T(4, 4), mirror: T(4, 4, { depthBuffer: true }), merge: T(4, 4), light: T(320, 320), shadow: new THREE.WebGLRenderTarget(SHADOW, SHADOW, { depthTexture: sd }) }
    for (let i = 0; i < 6; i++) this.mips.push(T(4, 4))
    const dir = (m: { a: number; e: number }) => new V3(Math.cos(m.a) * Math.cos(m.e), Math.sin(m.e), Math.sin(m.a) * Math.cos(m.e)), moon = dir(MOON), sun = dir(SUN), ext = size / 2 + 24
    this.u = {
      uState: { value: this.tex }, uState2: { value: this.tex2 }, uLot: { value: dt(L) }, uFlip: { value: 1 }, uMirror: { value: 0 }, uT: { value: 20 }, uEye: { value: new V3() }, uMoon: { value: moon }, uSun: { value: sun }, uAir: { value: new THREE.Vector2(0.0011, 0.0100) }, uExt: { value: ext },
      uLight: { value: this.rt.light.texture }, uNoise: { value: this.bake() }, uShadow: { value: sd }, uSM: { value: this.sun(sun) }, uCanopy: { value: this.canopy(ext) }, uPlots: { value: this.plots(ext) }, uD: { value: dist.map((d) => new THREE.Vector4(d.x + PAD - 0.35, d.z + PAD - 0.35, d.w - 2 * PAD + 0.7, d.d - 2 * PAD + 0.7)) }, uS: { value: size / 2 + 1 },
      uMir: { value: this.rt.mirror.texture }, uRes: { value: new THREE.Vector2() }, uPx: { value: 0.001 }, uRight: { value: new V3(1, 0, 0) }, uDepth: { value: this.rt.main.depthTexture }, uNF: { value: new THREE.Vector2(this.camera.near, this.camera.far) }, uSoft: { value: 0 }, uB: { value: new THREE.Vector4() }, uOn: { value: 0 }, uDim: { value: 0 }, uAsp: { value: 1.6 }, uWord: { value: null }, uTP: { value: new THREE.Vector4() }, uTS: { value: new THREE.Vector4() },
    }
    this.build(); this.lights(); this.burning()
    for (const k of ['MERGE', 'DOWN', 'UP', 'FINAL'] as const) this.fx[k] = new THREE.ShaderMaterial({ vertexShader: G.FSQ, fragmentShader: G[k], depthTest: false, depthWrite: false, uniforms: { ...this.u, uA: { value: null }, uB: { value: null }, uP: { value: new THREE.Vector2() }, uFirst: { value: 0 }, uK: { value: 1 } } as never })
    this.fx.UP.blending = THREE.CustomBlending; this.fx.UP.blendSrc = this.fx.UP.blendDst = THREE.OneFactor
    this.fsq.frustumCulled = false

    this.controls = new OrbitControls(this.camera, el); Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.06, maxPolarAngle: 2.3, minDistance: 4, maxDistance: size * 5, zoomToCursor: true, autoRotate: false })
    const grab = () => { this.fly = null; this.base = null; this.orbiting = false; this.controls.enabled = true }
    el.addEventListener('pointerdown', grab, { capture: true }); el.addEventListener('wheel', grab, { capture: true, passive: true })
    addEventListener('resize', () => this.resize()); this.resize()
    el.addEventListener('webglcontextrestored', () => { this.u.uNoise.value = this.bake(); this.tex.needsUpdate = this.tex2.needsUpdate = this.shadowDirty = this.stale = true; this.last = 0 })
    const h = this.homeView(); this.camera.position.copy(h.p); this.controls.target.copy(h.t)
    this.r.setAnimationLoop((t) => this.frame(t))
  }

  // ---------------------------------------------------------------- setup
  private bake() {
    const t = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 })
    this.pass(new THREE.ShaderMaterial({ vertexShader: G.FSQ, fragmentShader: G.NOISE, depthTest: false }), t); return t.texture
  }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null, clear = false) { this.fsq.material = m; this.fsq.frustumCulled = false; this.r.setRenderTarget(to); if (clear) this.r.clear(); this.r.render(this.fsq, this.fcam) }
  /** Orthographic view from the moon that covers the whole city. */
  private sun(m: THREE.Vector3) {
    const R = this.size * 0.75, c = new THREE.OrthographicCamera(-R, R, R * 0.36, -R * 0.36, 1, R * 4); c.position.copy(m).multiplyScalar(R * 2); c.lookAt(0, 0, 0); c.updateMatrixWorld()
    const v = new V3(), b = new THREE.Box3(), s = this.size / 2 + 2; for (const x of [-s, s]) for (const z of [-s, s]) for (const y of [0, 42]) b.expandByPoint(v.set(x, y, z).applyMatrix4(c.matrixWorldInverse))
    c.left = b.min.x; c.right = b.max.x; c.bottom = b.min.y; c.top = b.max.y; c.near = -b.max.z; c.far = -b.min.z; c.updateProjectionMatrix()
    return c.projectionMatrix.clone().multiply(c.matrixWorldInverse)
  }
  /** Blurred roof height around each point: tells a wall how deep in the street it sits. */
  private canopy(ext: number) {
    const N = 192, k = N / (2 * ext); let a = new Float32Array(N * N), b = new Float32Array(N * N)
    for (const l of this.lots) { const x = Math.floor((l.x + ext) * k), z = Math.floor((l.z + ext) * k); a[z * N + x] += l.h * l.w * l.w * k * k }
    for (let p = 0; p < 3; p++) for (const s of [1, N]) { b = new Float32Array(N * N); for (let i = 3 * N + 3; i < N * N - 3 * N - 3; i++) { let q = 0; for (let j = -2; j <= 2; j++) q += a[i + j * s]; b[i] = q / 5 } a = b }
    const t = new THREE.DataTexture(Uint8Array.from(a, (v) => clamp(v / 9) * 255), N, N, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t
  }
  /** Map of building plots, so blocks and alleys read from above even where a lot is empty. */
  private plots(ext: number) {
    const N = 2048, c = document.createElement('canvas'), g = c.getContext('2d')!, k = N / (2 * ext); c.width = c.height = N; g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.fillStyle = '#fff'
    for (const l of this.lots) { const s = l.w * 1.2; g.fillRect((l.x - s / 2 + ext) * k, (l.z - s / 2 + ext) * k, s * k, s * k) }
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; return t
  }
  private mat(v: string, f: string, o: THREE.ShaderMaterialParameters = {}) { return new THREE.ShaderMaterial({ uniforms: this.u as never, vertexShader: v, fragmentShader: f, ...o }) }
  private glow() { return { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide } as THREE.ShaderMaterialParameters }
  private add(s: THREE.Scene, g: THREE.BufferGeometry, m: THREE.Material, order = 0) { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; s.add(o); return o }
  private build() {
    const by: number[][] = KITS.map(() => [])
    this.lots.forEach((l, i) => { const r = rnd(i * 1.7 + 4); by[l.h > 7 ? [5, 6, 7, 8, 9, 10, 11, 6][Math.floor(r * 8)] : l.h > 3.2 ? [4, 5, 0, 9, 8, 7, 4][Math.floor(r * 7)] : [0, 0, 1, 1, 2, 2, 3, 4][Math.floor(r * 8)]].push(i) })
    const m = this.mat(G.bVert, G.bFrag, { side: THREE.DoubleSide }), d = this.mat(G.dVert, 'void main(){ gl_FragColor = vec4(1.); }', { side: THREE.DoubleSide })
    by.forEach((ids, k) => { if (!ids.length) return; const g = KITS[k]().geo(ids); this.add(this.scene, g, m); this.add(this.shadowScene, g, d) })
    const N = this.dist.length, e = 2200
    this.ground = this.add(this.scene, new THREE.PlaneGeometry(e * 2, e * 2, 1, 1), this.mat(G.gVert, G.gFrag(N), { side: THREE.DoubleSide }), 1)
    this.add(this.scene, new THREE.SphereGeometry(10, 32, 24), this.mat(G.skyVert, G.skyFrag, { side: THREE.DoubleSide, depthWrite: false, depthFunc: THREE.LessEqualDepth }), 2)
    this.beam = this.add(this.scene, new THREE.PlaneGeometry(2, 2), this.mat(G.kBeamV, G.kBeamF, { ...this.glow() }), 9); this.beam.visible = false
    this.word = this.add(this.scene, new THREE.PlaneGeometry(2, 2), this.mat(G.tVert, G.tFrag, this.glow()), 2.5); this.word.visible = false
  }
  /** Draw the word once its font is ready. Red channel only, trimmed to the letters. */
  private async ink(text: string) {
    const f = '900 400px "Big Shoulders Display Variable", "Big Shoulders Display", Impact, sans-serif'; try { await document.fonts.load(f, text) } catch { /* falls back to the next face */ }
    const c = document.createElement('canvas'), g = c.getContext('2d')!; g.font = f; let m = g.measureText(text); const l = m.actualBoundingBoxLeft, a = m.actualBoundingBoxAscent, w = l + m.actualBoundingBoxRight, h = a + m.actualBoundingBoxDescent, p = 12
    c.width = Math.ceil(w + 2 * p); c.height = Math.ceil(h + 2 * p); g.font = f; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.fillText(text, p + l, p + a)
    this.u.uWord.value?.dispose(); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; this.u.uWord.value = t; this.wordAsp = c.height / c.width
  }
  /** One huge word standing in the haze behind the skyline. null fades it out. */
  title(text: string | null) { this.wantWord = text }
  private stage(dt: number) {
    const want = this.wantWord, ready = this.hasWord === want && this.wordAsp > 0, goal = want && ready ? 1 : 0
    this.wordK += (goal - this.wordK) * (this.still ? 1 : 1 - Math.exp(-dt * (goal ? 1.6 : 4))); if (goal === 0 && this.wordK < 0.004) this.wordK = 0
    if (want && !ready && this.wordK === 0) { this.hasWord = want; this.wordAsp = 0; void this.ink(want) }
    const cam = this.camera.position, T = this.controls.target, near = Math.hypot(T.x - cam.x, T.z - cam.z) || 1, az = Math.atan2(T.z - cam.z, T.x - cam.x), k = this.wordK, tan = Math.tan((FOV * Math.PI) / 360), S = this.size
    let moon = HOME + Math.PI + 0.2 * Math.min(1, this.camera.aspect / 1.5) ** 1.3; this.word.visible = k > 0
    if (k > 0) {
      const d = near + S * 0.8, [l, r, t] = this.padNow, free = (1 - l - r) * this.camera.aspect, W = (this.camera.aspect > 1 ? 0.62 : 0.8) * free * d * tan, H = 2 * W * this.wordAsp
      // Feet hidden behind typical rooftops; never above the free area.
      const roof = cam.y + ((17 - cam.y) * d) / near, v = new V3(0, 1 - 2 * (t + (this.camera.aspect > 1 ? 0.045 : 0.075)), 0.5).unproject(this.camera).sub(cam), top = cam.y + (v.y / Math.hypot(v.x, v.z)) * d, y = Math.min(roof - H * 0.1 * clamp((H - 20) / 60), top - H)
      this.u.uTP.value.set(cam.x + Math.cos(az) * d, y, cam.z + Math.sin(az) * d, k * k * (3 - 2 * k)); this.u.uTS.value.set(-Math.sin(az), Math.cos(az), W, H)
      // The moon steps aside when the letters would cover it, and keeps its place beside them.
      const low = cam.y + Math.tan(MOON.e - 0.04) * d; if (y + H > low) { const side = az + Math.atan(0.905 * free * tan); let da = side - moon; da = Math.atan2(Math.sin(da), Math.cos(da)); moon += da * ease(clamp(k)) }
    }
    this.u.uMoon.value.set(Math.cos(moon) * Math.cos(MOON.e), Math.sin(MOON.e), Math.sin(moon) * Math.cos(MOON.e))
  }
  private lights() {
    const c: number[] = [], N = this.dist.length, S = this.size
    this.dist.forEach((d, k) => { const L = 2 * (d.w + d.d - 4 * PAD), nl = Math.round(L / 3.4), nc = Math.round(L / 2.1); for (let i = 0; i < nl; i++) c.push(k, i / nl, 0.1, 0); for (let i = 0; i < nc; i++) { const q = rnd(k * 97 + i), lane = rnd(i * 3 + k) > 0.5 ? 0 : 1; c.push(k, q * q * 0.35 + (i / nc) * 0.65, 0.62 + lane * 0.42, 1.5 + lane * 0.8) } })
    const ns = Math.round((S * 4) / 2.6); for (let i = 0; i < ns; i++) c.push(N, i / ns, 0, 0)
    const g = quad(c.length / 4, { aC: 4 }); (g.getAttribute('aC').array as Float32Array).set(c); g.instanceCount = c.length / 4
    this.add(this.scene, g, this.mat(G.lVert(N), G.lFrag, this.glow()), 3)
  }
  private burning() {
    const n = this.lots.length, m = quad(n, { aI: 1 }); (m.getAttribute('aI').array as Float32Array).forEach((_, i, a) => (a[i] = i)); m.instanceCount = n
    this.add(this.lightScene, m, this.mat(G.mVert, G.mFrag, { ...this.glow(), blendDst: THREE.OneFactor, depthTest: false }))
    this.flame = quad(700 * 14, { aI: 2 }); this.add(this.scene, this.flame, this.mat(G.fVert, G.fFrag, this.glow()), 5)
    this.spark = quad(700 * 36, { aI: 2 }); this.add(this.scene, this.spark, this.mat(G.sVert, G.sFrag, this.glow()), 6)
    this.smoke = quad(n, { aI: 1 }); const R = 44, p: number[] = [], ix: number[] = []
    for (let i = 0; i <= R; i++) { const t = (i / R) ** 1.5; p.push(-1, t, 0, 1, t, 0); if (i) { const o = i * 2; ix.push(o - 2, o - 1, o, o, o - 1, o + 1) } }
    this.smoke.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); this.smoke.setIndex(ix)
    this.add(this.smokeScene, this.smoke, this.mat(G.kVert, G.kFrag, { ...this.glow(), depthTest: true }), 7)
  }
  /** Lists of what burns and smokes, far to near, so only live columns cost anything. */
  private gather() {
    const s = this.state, c = this.camera.position, sm: [number, number][] = [], f: number[] = []
    for (let i = 0; i < this.lots.length; i++) { const o = i * 4; if (s[o + 2] < 0.02) continue; const l = this.lots[i]; if (s[o] > 0.01 || s[o + 1] > 0.01) sm.push([(l.x - c.x) ** 2 + (l.z - c.z) ** 2, i]); if (s[o + 1] > 0.01 && f.length < 700) f.push(i) }
    sm.sort((a, b) => b[0] - a[0])
    const put = (g: THREE.InstancedBufferGeometry, v: ArrayLike<number>, k: number) => { const a = g.getAttribute('aI') as THREE.InstancedBufferAttribute; (a.array as Float32Array).set(v); a.clearUpdateRanges(); a.addUpdateRange(0, v.length); a.needsUpdate = true; g.instanceCount = v.length / k }
    put(this.smoke, sm.map((q) => q[1]), 1); put(this.flame, f.flatMap((i) => Array.from({ length: 14 }, (_, k) => [i, k]).flat()), 2); put(this.spark, f.flatMap((i) => Array.from({ length: 36 }, (_, k) => [i, k]).flat()), 2)
  }

  // ---------------------------------------------------------------- state
  set(i: number, c: 0 | 1 | 2 | 3, v: number) { this.target[i * 4 + c] = v }
  /** Burnt-out husk, 0..1. */
  char(i: number, v: number) { this.t2[i * 4] = v }
  /** Dim everything except these buildings. */
  solo(ids: number[] | null) { const n = this.lots.length; for (let i = 0; i < n; i++) this.t2[i * 4 + 1] = ids ? 1 : 0; ids?.forEach((i) => (this.t2[i * 4 + 1] = 0)); this.dimmed = ids && ids.length < 40 ? 1 : 0 }
  snap() { this.state.set(this.target); this.s2.set(this.t2); this.tex.needsUpdate = this.tex2.needsUpdate = this.stale = this.shadowDirty = true }
  mark(i: number) { if (this.marked >= 0) this.set(this.marked, 3, 0); this.marked = i; if (i >= 0) { const l = this.lots[i]; this.set(i, 3, 1); this.u.uB.value.set(l.x, l.h + 0.15, l.z, 5 + l.h * 0.35) } }

  // ---------------------------------------------------------------- picking and projecting
  pick(x: number, y: number) {
    const b = this.el.getBoundingClientRect(), o = this.camera.position, v = new V3(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2, 0.5).unproject(this.camera).sub(o).normalize(); let best = Infinity, id = -1
    this.lots.forEach((l, i) => {
      if (this.target[i * 4 + 2] < 0.5 || this.s2[i * 4 + 2] > 0.5) return
      const r = l.w / 2, x0 = (l.x - r - o.x) / v.x, x1 = (l.x + r - o.x) / v.x, y0 = -o.y / v.y, y1 = (l.h - o.y) / v.y, z0 = (l.z - r - o.z) / v.z, z1 = (l.z + r - o.z) / v.z
      const a = Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)), e = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1))
      if (e > 0 && a <= e && a < best) { best = a; id = i }
    }); return id
  }
  project(x: number, y: number, z: number) { const v = new V3(x, y, z), d = this.camera.position.distanceTo(v); v.project(this.camera); return { x: (v.x * 0.5 + 0.5) * this.el.clientWidth, y: (0.5 - v.y * 0.5) * this.el.clientHeight, vis: v.z < 1, d } }

  // ---------------------------------------------------------------- cameras
  /** Fractions of the screen covered by interface on each side. The subject is centred in what is left. */
  viewport(l: number, r: number, t: number, b: number) { this.pad = [l, r, t, b]; if (this.base) { const b = this.base, v = b(); this.to(v.p, v.t, 1.4); this.base = b; this.sway = this.swayed = 0 } }
  /** How much further back to stand so the framing still fits the free area. */
  private room() { const [l, r, t, b] = this.pad, w = Math.max(0.25, 1 - l - r) * this.camera.aspect, h = Math.max(0.3, 1 - t - b); return { w, h } }
  private homeView() {
    const { w, h } = this.room(), S = this.size, k = Math.min(1.5, Math.max(1, 1.55 / w) ** 0.85) / Math.min(1, h + 0.12) ** 0.5, R = S * 1.3 * k, o = S * 0.045, a = HOME
    return { p: new V3(Math.cos(a) * R, S * 0.155 * (0.5 + 0.5 * k), Math.sin(a) * R), t: new V3(-Math.sin(a) * o, S * 0.045, Math.cos(a) * o) }
  }
  home() { this.frameOn(() => this.homeView(), 2.8) }
  private frameOn(b: () => View, dur: number) { this.subject = -1; const { p, t } = b(); this.to(p, t, dur); this.base = b; this.sway = this.swayed = 0 }
  /** Aerial view for browsing: the whole city, or one district by its sector index. */
  overview(sector?: number) {
    const d = sector == null ? null : this.dist.find((q) => q.s === sector), H = this.size / 2 + 2, b = d ? [d.x + 1, d.x + d.w - 1, d.z + 1, d.z + d.d - 1, 0.7 * this.lots.reduce((m, l, i) => (this.target[i * 4 + 2] > 0.5 && Math.abs(l.x - d.x - d.w / 2) < d.w / 2 && Math.abs(l.z - d.z - d.d / 2) < d.d / 2 ? Math.max(m, l.h) : m), 4)] : [-H, H, -H, H, 6]
    this.frameOn(() => this.aerial(b[0], b[1], b[2], b[3], b[4]), 2.4)
  }
  /** Closest aerial view that keeps a box inside the free part of the screen. */
  private aerial(x0: number, x1: number, z0: number, z1: number, h: number): View {
    const { w, h: fh } = this.room(), tan = Math.tan((FOV * Math.PI) / 360), slim = this.camera.aspect < 1, a = slim ? 1.62 : 1.3, e = slim ? 0.78 : 0.70, n = new V3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), rt = new V3(Math.sin(a), 0, -Math.cos(a)), up = new V3().crossVectors(n, rt), t = new V3((x0 + x1) / 2, 0, (z0 + z1) / 2), q = new V3(); let R = 12
    for (let it = 0; it < 60; it++) {
      let l = 9, r = -9, u = -9, dn = 9
      for (const x of [x0, x1]) for (const z of [z0, z1]) for (const y of [0, h]) { q.set(x, y, z).sub(t); const k = Math.max(1, R - q.dot(n)), X = q.dot(rt) / k, Y = q.dot(up) / k; l = Math.min(l, X); r = Math.max(r, X); u = Math.max(u, Y); dn = Math.min(dn, Y) }
      const need = Math.max((r - l) / (2 * tan * w * 0.95), (u - dn) / (2 * tan * fh * 0.93)); t.addScaledVector(rt, ((l + r) / 2) * R); q.copy(up).multiplyScalar(((u + dn) / 2) * R); t.x += q.x; t.z += q.z; R *= 1 + (need - 1) * 0.7; if (Math.abs(need - 1) < 0.003) break
    }
    return { p: t.clone().addScaledVector(n, R), t }
  }
  /** Slow drift around the current target. On home and overview it sways instead, to keep the composition. */
  orbit(on: boolean) { this.orbiting = on }
  to(p: THREE.Vector3, t: THREE.Vector3, dur = 1.6) {
    this.base = null; if (this.subject >= 0) { const l = this.lots[this.subject]; if (Math.hypot(l.x - t.x, l.z - t.z) > 3) this.subject = -1 }
    if (this.still) { this.camera.position.copy(p); this.controls.target.copy(t); this.fly = null; return }
    const flat = Math.hypot(p.x - this.camera.position.x, p.z - this.camera.position.z); this.fly = { p, t, k: 0, p0: this.camera.position.clone(), t0: this.controls.target.clone(), dur, lift: Math.min(16, flat * 0.14) }
  }
  /** Raised view of a building, handy while browsing. */
  go(i: number) { this.shot(i, { up: 0.42, dist: 1.25, dur: 1.6 }) }
  /**
   * Cinematic low angle on building i with the skyline behind it.
   * dist: 1 = normal framing, 2 = twice as far. up: camera rise per unit of distance (about 0.14 is street drama, 0.5 looks down).
   * side: radians to turn away from the best angle found. Whatever still blocks the view dissolves.
   */
  shot(i: number, o: Shot = {}) {
    const l = this.lots[i], { w, h } = this.room(), hot = Math.max(this.target[i * 4], this.target[i * 4 + 1] * 0.8), tall = l.h + 2 + l.w + 2.8 * hot ** 3, fit = Math.max(tall / (2 * Math.tan((FOV * Math.PI) / 360) * h * 0.66), (l.w * 2.6 + 3.5) / (2 * Math.tan((FOV * Math.PI) / 360) * w * 0.6))
    const R = Math.max(6.5, fit) * (o.dist ?? 1), t = new V3(l.x, l.h * 0.56 + 0.75 + l.w * 0.25 + 1.1 * hot ** 3, l.z), up = o.up ?? 0.05, cy = Math.max(1.5, t.y * (o.up == null ? 0.6 : 1) + R * up), v = this.camera.position, a0 = Math.atan2(v.z - l.z, v.x - l.x), H = this.size / 2
    let best = Infinity, ang = a0
    for (let k = 0; k < 72; k++) {
      const a = (k * Math.PI) / 36, dx = Math.cos(a), dz = Math.sin(a), px = l.x + dx * R, pz = l.z + dz * R; let cost = (1 - Math.cos(a - a0)) * 1.2 + (1 - Math.cos(a - MOON.a - Math.PI - 0.5)) * 2.6, back = 0
      if (Math.max(Math.abs(px), Math.abs(pz)) > H) cost -= 2
      for (let j = 0; j < this.lots.length; j++) {
        if (j === i || this.target[j * 4 + 2] < 0.5) continue
        const q = this.lots[j], x = q.x - l.x, z = q.z - l.z, s = x * dx + z * dz, off = Math.abs(x * dz - z * dx)
        if (s < -4) { if (s > -70 && off < 4 - s * 0.35 && q.h > 7) back += q.h / (12 - s) }
        else if (s > 0 && s < R + 2 && off < q.w * 0.7 + l.w * 0.6) { const sight = l.h * 0.2 + ((cy - l.h * 0.2) * s) / R; if (q.h > sight) cost += 0.9 + Math.min(4, (q.h - sight) * 0.35) }
      }
      cost -= Math.min(4, back * 0.8); if (cost < best) { best = cost; ang = a }
    }
    ang += o.side ?? 0; this.subject = i
    this.to(new V3(l.x + Math.cos(ang) * R, cy, l.z + Math.sin(ang) * R), t, o.dur ?? 2.4); this.subject = i
  }
  /** Dissolve towers that stand between the lens and the subject, and any the lens is inside of. */
  private clear() {
    const c = this.fly ? this.fly.p : this.camera.position, g = this.t2, i = this.subject, n = this.lots.length
    if (i >= 0) { const l = this.lots[i], T = this.controls.target; if (!this.fly && Math.hypot(T.x - l.x, T.z - l.z) > 14 + l.h) this.subject = -1 }
    if (this.subject < 0) { for (let j = 0; j < n; j++) g[j * 4 + 2] = 0; return }
    const l = this.lots[i], ex = c.x - l.x, ez = c.z - l.z, R = Math.hypot(ex, ez) || 1, dx = ex / R, dz = ez / R, base = l.h * 0.12
    for (let j = 0; j < n; j++) {
      const q = this.lots[j], x = q.x - l.x, z = q.z - l.z, s = x * dx + z * dz, off = Math.abs(x * dz - z * dx); let v = 0
      if (j !== i && s > 0.2 && s < R + 1.5) { const f = s / R, sight = base + (c.y - base) * f; if (q.h > sight && off < (l.w * 0.85 + 0.5) * (1 - f) + q.w * 0.75 + 0.35 + (f > 0.5 ? (f - 0.5) * 5 : 0)) v = 1 }
      g[j * 4 + 2] = v
    }
  }

  // ---------------------------------------------------------------- frame
  resize() {
    const w = this.el.clientWidth || innerWidth, h = this.el.clientHeight || innerHeight; this.W = w; this.H = h; this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false)
    const W = Math.max(2, Math.floor(w * this.ratio)), H = Math.max(2, Math.floor(h * this.ratio)); this.canvasTarget(W, H); this.rt.merge.setSize(W, H); this.rt.smoke.setSize(W >> 1, H >> 1); this.rt.mirror.setSize(W >> 1, H >> 1)
    this.mips.forEach((m, i) => m.setSize(Math.max(2, W >> (i + 1)), Math.max(2, H >> (i + 1))))
    const air = clamp(w / h / 1.4, 0.42, 1); this.u.uAir.value.set(0.0011 * air, 0.01 * air); this.camera.aspect = w / h; this.u.uAsp.value = w / h; this.u.uPx.value = (2 * Math.tan((FOV * Math.PI) / 360)) / H; this.lens(); if (this.base && this.controls) { const v = this.base(); if (this.fly) { this.fly.p = v.p; this.fly.t = v.t } else { this.camera.position.copy(v.p); this.controls.target.copy(v.t) } this.swayed = this.sway = 0 }
  }
  /** Rebuilt rather than resized: three.js keeps the old depth attachment when a multisampled target with a depth texture changes size. */
  private canvasTarget(W: number, H: number) {
    const o = this.rt.main; if (o.width === W && o.height === H) return; o.depthTexture?.dispose(); o.dispose()
    this.rt.main = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4, depthBuffer: true, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) }); this.u.uDepth.value = this.rt.main.depthTexture
  }
  private lens() { const [l, r, t, b] = this.padNow; this.camera.setViewOffset(this.W, this.H, (-(l - r) / 2) * this.W, (-(t - b) / 2) * this.H, this.W, this.H) }
  /** Trade resolution for smoothness on slower machines. Each drop is a trial: if frames don't get shorter, the limit is the display or power saving, so put it back and stop. */
  private slow = 0.012; private ratio = Math.min(devicePixelRatio, 1.6)
  private trial: { from: number; was: number; n: number } | null = null; private capped = false
  private pace(dt: number) {
    if (dt > 4 || document.hidden || this.capped) return
    const w = dt > 0.1 ? 0.3 : 0.03; this.slow += (dt - this.slow) * w
    if (this.trial) {
      this.trial.n += w; if (this.trial.n < 3) return
      const { from, was } = this.trial; this.trial = null; if (this.slow > was * 0.88) { this.ratio = from; this.capped = true; this.resize() }
    } else if (this.slow > 0.0215 && this.ratio > 0.7) { this.trial = { from: this.ratio, was: this.slow, n: 0 }; this.ratio = this.slow > 0.07 ? 0.7 : Math.max(0.7, this.ratio - 0.3); this.resize() }
  }
  private chase(dt: number) {
    const e = 1 - Math.exp(-dt * 2.6), q = 1 - Math.exp(-dt * 9), run = (a: Float32Array, b: Float32Array, k: number[]) => { let c = 0; for (let i = 0; i < a.length; i++) { const d = b[i] - a[i]; if (d === 0) continue; a[i] = Math.abs(d) < 0.0015 ? b[i] : a[i] + d * k[i & 3]; c |= 1 << (i & 3) } return c }
    const c = run(this.state, this.target, [e, e, e, q]), c2 = run(this.s2, this.t2, [e, e * 1.3, 1 - Math.exp(-dt * 5), 1])
    if (c) this.tex.needsUpdate = true; if (c2) this.tex2.needsUpdate = true; if (c & 4) this.shadowDirty = true; if (c & 7) this.stale = true
  }
  private move(dt: number, raw: number) {
    if (this.fly) {
      const f = this.fly; f.k = Math.min(1, f.k + Math.min(raw, 0.1) / f.dur); const s = ease(f.k); this.camera.position.lerpVectors(f.p0, f.p, s); this.camera.position.y += Math.sin(Math.PI * s) * f.lift; this.controls.target.lerpVectors(f.t0, f.t, s); if (f.k >= 1) this.fly = null
    } else if (!this.still) {
      this.spin += ((this.orbiting ? 1 : 0) - this.spin) * Math.min(1, dt * 0.9); let a = 0
      if (this.base) { this.sway += dt * this.spin; const w = Math.sin(this.sway * 0.07) * 0.16; a = w - this.swayed; this.swayed = w } else a = this.spin * dt * 0.034
      if (Math.abs(a) > 1e-7) { const t = this.controls.target, p = this.camera.position, x = p.x - t.x, z = p.z - t.z, c = Math.cos(a), s = Math.sin(a); p.x = t.x + x * c - z * s; p.z = t.z + x * s + z * c }
    }
    this.controls.enabled = !this.fly; this.controls.update(); if (this.camera.position.y < 0.6) this.camera.position.y = 0.6
    let ch = false; for (let i = 0; i < 4; i++) { const d = this.pad[i] - this.padNow[i]; if (Math.abs(d) > 1e-4) { this.padNow[i] += d * (this.still ? 1 : Math.min(1, dt * 3)); ch = true } } if (ch) this.lens()
    this.camera.updateMatrixWorld(); this.u.uEye.value.copy(this.camera.position); this.u.uRight.value.setFromMatrixColumn(this.camera.matrixWorld, 0)
  }
  private frame(now: number) {
    const raw = this.last ? (now - this.last) / 1000 : 0.016; this.last = now; const dt = Math.min(raw, 0.1); this.pace(raw); if (!this.still) this.u.uT.value += dt
    this.chase(dt); this.move(dt, raw); if (this.tick % 6 === 0) this.clear(); if (this.stale || this.tick % 20 === 0) { this.gather(); this.stale = false } this.tick++
    this.beam.visible = this.marked >= 0; this.u.uOn.value = this.still ? 0.8 : 0.75 + 0.2 * Math.sin(this.u.uT.value * 2.2); this.u.uDim.value += (this.dimmed - this.u.uDim.value) * Math.min(1, dt * 3)
    this.stage(dt); this.onframe(dt); this.draw()
  }
  private draw() {
    const { r, u, rt, camera: c } = this, go = (s: THREE.Scene, t: THREE.WebGLRenderTarget, clear = true) => { r.setRenderTarget(t); if (clear) r.clear(); r.render(s, c) }
    if (this.shadowDirty) { go(this.shadowScene, rt.shadow); this.shadowDirty = false }
    r.setClearColor(0, 0); go(this.lightScene, rt.light)
    // Mirrored world for water and wet streets, at half size.
    u.uFlip.value = -1; u.uMirror.value = 1; u.uSoft.value = 0; u.uPx.value *= 2; u.uRes.value.set(rt.mirror.width, rt.mirror.height); this.ground.visible = false; go(this.scene, rt.mirror); go(this.smokeScene, rt.mirror, false)
    u.uFlip.value = 1; u.uMirror.value = 0; u.uPx.value /= 2; u.uRes.value.set(rt.main.width, rt.main.height); this.ground.visible = true; go(this.scene, rt.main)
    u.uSoft.value = 1; u.uRes.value.set(rt.smoke.width, rt.smoke.height); go(this.smokeScene, rt.smoke)
    const { MERGE, DOWN, UP, FINAL } = this.fx
    MERGE.uniforms.uA.value = rt.main.texture; MERGE.uniforms.uB.value = rt.smoke.texture; this.pass(MERGE, rt.merge)
    let from = rt.merge; this.mips.forEach((m, i) => { DOWN.uniforms.uA.value = from.texture; DOWN.uniforms.uP.value.set(1 / from.width, 1 / from.height); DOWN.uniforms.uFirst.value = i ? 0 : 1; this.pass(DOWN, m); from = m })
    for (let i = this.mips.length - 1; i > 0; i--) { UP.uniforms.uA.value = this.mips[i].texture; UP.uniforms.uP.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); UP.uniforms.uK.value = 0.9; this.pass(UP, this.mips[i - 1]) }
    FINAL.uniforms.uA.value = rt.merge.texture; FINAL.uniforms.uB.value = this.mips[0].texture; this.pass(FINAL, null)
  }
}
