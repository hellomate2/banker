import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/instrument-sans'
import './shell.css'
import { D, FIRES, END, cur, mon } from './core'
import type { Ctx, Mode } from './core'
import { City, plan } from './city2'
import { sound, toggleSound } from './sound'
import { start as explore, open as openCo } from './explore'
import { method } from './method'
import { start as game } from './game'
import { start as cases } from './cases'

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T
const { lots, dist, size } = plan(D.co.map((c) => c[3]), D.co.map((c) => c[5] ?? 0), D.sect.length)
const dlg = $('#dlg') as unknown as HTMLDialogElement; method(dlg); $('#how').onclick = () => dlg.showModal()
function build() {
  try { return new City($('#c') as unknown as HTMLCanvasElement, lots, dist, size, D.co.flatMap((c, i) => (c[7].length ? [i] : []))) }
  catch (e) { document.body.dataset.mode = 'none'; $('#stage').innerHTML = '<div class="no3d"><h1>This city needs 3D graphics</h1><p>Your browser has WebGL 2 turned off or does not support it. Try a current version of Chrome, Edge, Firefox or Safari, and check that hardware acceleration is on.</p><p>You can still open How it works, at the top right.</p></div>'; throw e }
}
const city = build()
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

/** Put the whole city at month t: who files, who smokes, who burns, who is scarred. */
let now = END, near = new Set<number>()
/** Close-ups: keep other companies' fire and smoke off the buildings next to the subject, so nobody mistakes whose fire it is. */
function focus(i: number) {
  const l = lots[i], had = near.size; near = new Set(l ? lots.flatMap((q, k) => (k !== i && Math.hypot(q.x - l.x, q.z - l.z) < 60 + l.h ? [k] : [])) : []); if (had || near.size) setTime(now)
}
function setTime(t: number) {
  now = t
  D.co.forEach((c, i) => {
    const r = cur(c, t), p = r ? r[1] / 1000 : 0
    city.set(i, 2, r ? 1 : 0); city.set(i, 0, p >= 0.9 && !near.has(i) ? 0.26 + 0.74 * ((p - 0.9) / 0.1) ** 1.7 : 0)
    let age = Infinity; for (const f of c[7]) if (f[0] <= t) age = t - f[0]
    const lit = age < 10 && !near.has(i); city.set(i, 1, lit ? 1 : 0); city.char(i, lit ? 0.6 : age < 200 ? Math.max(0.3, 1 - age / 90) : 0)
  })
}

let clean: (() => void) | null = null, mode = '', first = true
const ctx: Ctx = { city, setTime, focus, sound, exit: () => go('title'), explore: (i) => { go('explore'); openCo(i) } }
const MODES: Record<string, Mode> = { title, game, cases, explore }
function go(m: string) {
  if (m === mode) return
  clean?.(); mode = m; document.body.dataset.mode = m; const root = document.createElement('div'); root.className = 'mode'; $('#stage').replaceChildren(root)
  near = new Set(); city.solo(null); city.mark(-1); city.orbit(false); city.viewport(0, 0, 0, 0)
  document.querySelectorAll<HTMLElement>('#nav [data-m]').forEach((b) => b.dataset.m === m ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))
  root.tabIndex = -1; clean = MODES[m](root, ctx); if (first) first = false; else if (!root.contains(document.activeElement)) root.focus({ preventScroll: true })
  try { history.replaceState(null, '', m === 'title' ? '#' : '#' + m) } catch { /* some embeds forbid it */ }
}

/** Opening: twelve years of fires in about fourteen seconds, behind the title. */
function title(root: HTMLElement) {
  root.innerHTML = `<div class="tt"><h1 class="sr">Smoke</h1><div class="tt-c"><p><b id="tt-n">0</b> times since January 2015, a company in this city told investors to stop relying on its past financials.</p><p>Every building is a US public company, ${D.co.length.toLocaleString()} in all, built from its SEC filings. Smoke means the filings look like trouble. Fire means it came.</p>
  <div class="tt-b"><button data-go="game">Play short seller<small>Read real filings with the names removed. Call the fire before it starts.</small></button><button data-go="cases">Open the case files<small>Six blowups, told from the numbers up.</small></button><button data-go="explore">Explore the city<small>Look up any company and see why it smokes.</small></button></div></div><div id="tt-d"></div></div>`
  root.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => (b.onclick = () => { sound.whoosh(); go(b.dataset.go!) }))
  let t = still ? END : 0, timer = 0
  const show = () => { setTime(t); $('#tt-n').textContent = String(FIRES.filter((f) => f.m <= t).length); $('#tt-d').textContent = mon(t) }
  const fit = () => city.viewport(0, 0, 0.02, innerWidth < 900 && innerHeight > 500 ? 0.5 : 0.27); fit(); addEventListener('resize', fit)
  city.title('Smoke'); city.home(); city.orbit(true); show(); if (!still) city.snap()
  const step = () => { t++; show(); if (FIRES.some((f) => f.m === t && (D.co[f.i][5] ?? 0) > 2e4)) sound.fire(); if (t < END) timer = window.setTimeout(step, 100) }
  if (!still) timer = window.setTimeout(step, 1400)
  return () => { clearTimeout(timer); removeEventListener('resize', fit); city.title(null) }
}

document.querySelectorAll<HTMLElement>('#nav [data-m]').forEach((b) => (b.onclick = () => go(b.dataset.m!)))
$('#logo').onclick = () => go('title')
$('#snd').onclick = () => { const on = toggleSound(); $('#snd').textContent = on ? 'Sound on' : 'Sound off'; $('#snd').setAttribute('aria-pressed', String(on)) }
const h = location.hash.slice(1); go(Object.hasOwn(MODES, h) ? h : 'title')
if (import.meta.env.DEV) Object.assign(window, { __smoke: { city, D, go, setTime, openCo: (i: number) => openCo(i) } })
