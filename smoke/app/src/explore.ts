/** Free roam: search, timeline, ranked list, and a full report on any company. */
import './explore.css'
import { D, names, FIRES, END, cur, mon, usd, esc, ord, why, doc, fireDoc, pctile, odds, CHK } from './core'
import type { Ctx, Co, Row, Mode } from './core'

let T = END, sel = -1, ctx: Ctx, R: HTMLElement, big = true, chk = false, sect = -1, more = 30, playing = 0
let frame: () => void = () => {}
export let open: (i: number) => void = () => {}
const $ = <E extends Element = HTMLElement>(s: string) => R.querySelector(s) as E
const DULL = new Set(['loss', 'size', 'deficit', 'liab', 'soft_assets', 'goodwill'])
const gist = (r: Row) => { const w = r[9].find((q) => !DULL.has(D.feats[q[0]]) && why(q, r)) ?? r[9][0]; return w ? why(w, r) : '' }
const phone = () => innerWidth < 900 && innerHeight > 500, side = () => $('.ex-p').offsetWidth

function list() {
  const all = D.co.map((c, i) => ({ c, i, r: cur(c, T)! })).filter((o) => o.r && (T < END || o.c[1]) && (sect < 0 || o.c[3] === sect) && (!big || ((o.r[6] ?? 0) >= 1e3 && (o.r[6] ?? 0) <= 5e4)) && (!chk || T < END || o.c[9].reduce((a, b) => a + b, 0) >= 2)).sort((a, b) => b.r[1] - a.r[1])
  $('.ex-p').innerHTML = `<h2>${T >= END ? 'Smokiest today' : 'Smokiest, ' + mon(T)}</h2><p class="ex-s">${all.length.toLocaleString()} companies, ranked. The number is the percentage of last year's reports with less smoke.</p>
  <div class="ex-f"><button data-f="big" aria-pressed="${big}">$1B to $50B only</button>${T >= END ? `<button data-f="chk" aria-pressed="${chk}">2 or more short-seller flags</button>` : ''}<select id="ex-sect" aria-label="Industry"><option value="-1">Every industry</option>${D.sect.map((s, k) => `<option value="${k}"${k === sect ? ' selected' : ''}>${s}</option>`).join('')}</select></div>
  <ol class="ex-l">${all.slice(0, more).map(({ c, i, r }) => `<li><button data-i="${i}"><i class="${r[1] >= 900 ? 'hot' : ''}">${pctile(r)}</i><span><b>${esc(names[i])}</b>${esc(gist(r))}</span><em>${esc(c[1])}</em></button></li>`).join('')}</ol>${all.length > more ? '<button class="ex-m" data-f="more">Show more</button>' : ''}${all.length ? '' : '<p class="ex-s">Nothing matches. Loosen a filter.</p>'}`
  R.querySelectorAll<HTMLElement>('.ex-p [data-i]').forEach((b) => { b.onclick = () => open(+b.dataset.i!); b.onmouseenter = () => ctx.city.mark(+b.dataset.i!); b.onmouseleave = () => sel < 0 && ctx.city.mark(-1) })
  R.querySelectorAll<HTMLElement>('.ex-p [data-f]').forEach((b) => (b.onclick = () => { const f = b.dataset.f; if (f === 'big') big = !big; else if (f === 'chk') chk = !chk; else more += 40; list(); $(`[data-f=${f}]`)?.focus({ preventScroll: true }) }))
  $<HTMLSelectElement>('#ex-sect').onchange = (e) => { sect = +(e.target as HTMLSelectElement).value; list(); aerial() }
}
const aerial = () => ctx.city.overview(sect < 0 ? undefined : sect)
/** Paired bars by year: two series, zero line, values on the last pair. */
function pairs(rows: Row[], a: 3 | 2, b: 4 | 5, ca: string, cb: string) {
  const Q = rows.filter((r) => r[a] != null && r[b] != null).slice(-7); if (Q.length < 2) return ''
  const W = 360, H = 150, v = Q.flatMap((r) => [r[a]!, r[b]!]), hi = Math.max(0, ...v), lo = Math.min(0, ...v), y = (q: number) => 8 + ((hi - q) / (hi - lo || 1)) * (H - 30), w = W / Q.length
  const bar = (q: number, x: number, f: string) => `<rect x="${x}" y="${Math.min(y(q), y(0))}" width="${w * 0.34}" height="${Math.max(1.5, Math.abs(y(q) - y(0)))}" fill="${f}"/>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Yearly bars">${Q.map((r, k) => bar(r[a]!, k * w + w * 0.13, ca) + bar(r[b]!, k * w + w * 0.5, cb) + `<text x="${k * w + w / 2}" y="${H - 4}" text-anchor="middle">${r[8]}</text>`).join('')}<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}"/></svg>`
}
function trend(c: Co) {
  const W = 360, H = 120, x0 = c[6][0][0], x = (m: number) => 4 + ((m - x0) / Math.max(12, END - x0)) * (W - 8), y = (p: number) => 8 + (1 - p / 1000) * (H - 32)
  const yrs = Array.from({ length: 12 }, (_, k) => k * 12).filter((m) => m >= x0 && m % 24 === 0)
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Smoke score over time"><rect x="0" y="${y(1000)}" width="${W}" height="${y(900) - y(1000)}" fill="#ff5a1f26"/>${c[7].map((f) => `<rect x="${x(f[0]) - 1.5}" y="2" width="3" height="${H - 20}" fill="#ff5a1f"/>`).join('')}<polyline points="${c[6].map((r) => `${x(r[0])},${y(r[1])}`).join(' ')}" fill="none" stroke="#eef1f4" stroke-width="2"/>${c[6].map((r) => `<circle cx="${x(r[0])}" cy="${y(r[1])}" r="3.5" fill="${r[1] >= 900 ? '#ff5a1f' : '#eef1f4'}"/>`).join('')}${yrs.map((m) => `<text x="${x(m)}" y="${H - 3}">${2015 + m / 12}</text>`).join('')}</svg>`
}
function report(i: number) {
  const c = D.co[i], L = c[6][c[6].length - 1], now = cur(c, T)
  if (!now) { $('.ex-p').innerHTML = `<button class="ex-b">Back to the list</button><h2 class="ex-n" tabindex="-1">${esc(names[i])}</h2><p class="ex-s">${T < c[6][0][0] ? `No annual report in the data yet in ${mon(T)}. Its first is from ${mon(c[6][0][0])}.` : `No current annual report in ${mon(T)}. Its last is from ${mon(L[0])}.`}</p>`; $('.ex-b').onclick = back; return }
  const r = now, p = pctile(r), hot = r[1] >= 900, mx = Math.max(60, ...r[9].map((w) => w[1]))
  const past = c[6].filter((q) => q[0] <= r[0]), k = past[past.length - 1]
  $('.ex-p').innerHTML = `<button class="ex-b">Back to the list</button><p class="ex-s">${[c[1], c[4]].filter(Boolean).map(esc).join(', ')}</p><h2 class="ex-n" tabindex="-1">${esc(names[i])}</h2>
  <p class="ex-v ${hot ? 'hot' : ''}">Smokier than <b>${p < 1 ? 'under 1' : p}%</b> of last year's reports</p><p class="ex-s">The model puts the chance of a fire within two years at ${odds(r[10])}.${D.eval.calibration.said < D.eval.calibration.happened * 0.9 ? ' It has tended to guess low.' : ''}</p><p class="ex-s">From the ${r[8]} annual report, filed ${mon(r[0])}.</p>
  ${r[9].length ? `<h3>${hot ? 'What raised the score' : 'What pushed it up most'}</h3><ul class="ex-w${hot ? '' : ' mild'}">${r[9].filter((w) => why(w, r)).map((w) => `<li>${esc(why(w, r, c[3]))}<u style="width:${(w[1] / mx) * 100}%"></u></li>`).join('')}</ul>` : '<h3>Nothing much raised the score</h3>'}
  ${pairs(past, 3, 4, '#ffb27a', '#8fb8d8') && `<h3>Profit against cash</h3>${pairs(past, 3, 4, '#ffb27a', '#8fb8d8')}<p class="ex-s"><span class="w">Net income ${usd(k[3])}</span> and <span class="c">cash from operations ${usd(k[4])}</span> in ${k[8]}.${c[3] > 1 && k[3]! > 0 ? ' When profit runs well ahead of cash for years, ask where the money is.' : ''}</p>`}
  ${c[3] > 1 && pairs(past, 2, 5, '#5d6b78', '#ffb27a') ? `<h3>Sales against unpaid bills</h3>${pairs(past, 2, 5, '#5d6b78', '#ffb27a')}<p class="ex-s">Revenue ${usd(k[2])}, <span class="w">owed by customers ${usd(k[5])}</span>. Unpaid bills growing faster than sales can mean sales were booked too early.</p>` : ''}
  <h3>Score over the years</h3>${trend(c)}${c[7].map((f) => `<p class="ex-s"><a target="_blank" rel="noopener" href="${fireDoc(c, f)}">${mon(f[0])}</a>: told investors not to rely on past financials. Going in, it was smokier than ${Math.min(99, Math.floor(f[1] / 10))}% of the prior year's reports.</p>`).join('')}
  ${r === L ? `<h3>Short-seller checklist</h3><ul class="ex-c">${CHK.map((t, q) => `<li class="${c[9][q] ? 'y' : ''}">${t}${c[9][q] ? '' : '<span> (no)</span>'}</li>`).join('')}</ul><p class="ex-s">Check lawsuits, related-party deals and employee reviews by hand. The filings data can't show them.</p>` : ''}
  <h3>Read it yourself</h3><p><a target="_blank" rel="noopener" href="${doc(c)}">Latest annual report scored</a>, year ended ${c[10]}<br><a target="_blank" rel="noopener" href="https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${c[2]}&type=8-K&dateb=&owner=include&count=40">Every 8-K it has filed</a></p>
  <p class="ex-s">Most smoky companies never restate, and a score says nothing about intent. Confirm every number in the filing.</p>`
  $('.ex-p').scrollTop = 0; $('.ex-b').onclick = back
}
function back() { sel = -1; ctx.focus(-1); ctx.city.mark(-1); ctx.city.solo(null); list(); aerial(); ctx.city.orbit(false); $('.ex-p').focus({ preventScroll: true }) }
function halt() { clearInterval(playing); playing = 0; frame(); $('.ex-play').textContent = 'Play'; R.classList.remove('playing') }
function sync(paint = true) {
  $<HTMLInputElement>('.ex-t').value = String(T); $('.ex-t').setAttribute('aria-valuetext', mon(T)); $('.ex-d').textContent = mon(T); if (paint) ctx.setTime(T)
  const seen = FIRES.filter((f) => f.m <= T), hot = seen.filter((f) => f.p >= 900).length
  $('.ex-k').innerHTML = `<b>${hot}</b> of ${seen.length} fires hit companies already in the smokiest tenth`
  $('.ex-news').innerHTML = playing ? seen.filter((f) => T - f.m < 5).sort((a, b) => (D.co[b.i][5] ?? 0) - (D.co[a.i][5] ?? 0)).slice(0, 4).map((f) => `<li class="${f.p >= 900 ? 'hot' : ''}">${esc(names[f.i])}</li>`).join('') : ''
  if (!playing) sel >= 0 ? report(sel) : list()
}
export const start: Mode = (root, c) => {
  ctx = c; R = root; T = END; sel = -1; root.classList.add('ex')
  const cnt = Array.from({ length: END + 1 }, () => [0, 0]); FIRES.forEach((f) => cnt[f.m]?.[f.p >= 900 ? 0 : 1] !== undefined && cnt[f.m][f.p >= 900 ? 0 : 1]++)
  const top = Math.sqrt(Math.max(...cnt.map((q) => q[0] + q[1])))
  root.innerHTML = `<div class="ex-q"><input type="text" placeholder="Search a company or ticker" aria-label="Search a company or ticker" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ex-hits" autocomplete="off" spellcheck="false"><div id="ex-hits" role="listbox" aria-label="Companies"></div></div><section class="ex-p" tabindex="-1" aria-label="Companies"></section><ul class="ex-news" aria-hidden="true"></ul>
  <div class="ex-bar"><button class="ex-play">Play</button><div class="ex-d"></div><div class="ex-tl"><svg viewBox="0 0 ${END + 1} 40" preserveAspectRatio="none" aria-hidden="true">${cnt.map(([a, b], m) => { const h = (Math.sqrt(a + b) / top) * 39, o = a + b ? (h * a) / (a + b) : 0; return `<rect x="${m + 0.15}" width=".7" y="${40 - o}" height="${o}" fill="#ff5a1f"/><rect x="${m + 0.15}" width=".7" y="${40 - h}" height="${h - o}" fill="#4c5965"/>` }).join('')}</svg><input class="ex-t" type="range" min="0" max="${END}" aria-label="Month"><div>${Array.from({ length: 12 }, (_, y) => `<span style="left:${((y * 12) / (END + 1)) * 100}%">${2015 + y}</span>`).join('')}</div></div><p class="ex-k"></p></div><div class="ex-tip"></div><div class="ex-names" aria-hidden="true">${c.city.dist.map((d) => `<span>${D.sect[d.s]}</span>`).join('')}</div>`
  frame = () => phone() ? c.city.viewport(0, 0, 0.1, 0.5) : c.city.viewport(0, playing ? 0 : side() / innerWidth, 0.07, 0.13)
  frame(); aerial()
  open = (i) => { halt(); sel = i; if (!cur(D.co[i], T)) T = Math.min(END, D.co[i][6][D.co[i][6].length - 1][0] + 1); sync(); c.city.solo(null); c.focus(i); c.city.mark(i); c.city.shot(i); c.city.orbit(true); $('.ex-n').focus({ preventScroll: true }) }
  $('.ex-play').onclick = () => {
    if (playing) { halt(); sync(false); return }
    if (T >= END) T = 0; if (sel >= 0) { sel = -1; c.focus(-1); c.city.mark(-1); c.city.solo(null) } aerial(); c.city.orbit(true); R.classList.add('playing'); $('.ex-play').textContent = 'Pause'
    playing = window.setInterval(() => { T++; if (T >= END) { T = END; halt() } sync(); if (FIRES.some((f) => f.m === T && (D.co[f.i][5] ?? 0) > 5000)) c.sound.fire() }, 260); frame(); aerial(); sync()
  }
  $<HTMLInputElement>('.ex-t').oninput = (e) => { const v = +(e.target as HTMLInputElement).value; if (playing) halt(); T = v; sync() }
  // district names, only from the air
  const tags = [...R.querySelectorAll<HTMLElement>('.ex-names span')], was = c.city.onframe
  c.city.onframe = (dt) => { was(dt); const up = c.city.camera.position.y > 60 && sel < 0, put: number[][] = []
    c.city.dist.forEach((d, k) => { const q = c.city.project(d.x + d.w / 2, 2, d.z + d.d / 2), w = tags[k].offsetWidth, ok = up && q.vis && q.x + w / 2 < innerWidth - (phone() || playing ? 0 : side() + 10) && q.x > w / 2 && !put.some((p) => Math.abs(p[0] - q.x) < (p[2] + w) / 2 + 6 && Math.abs(p[1] - q.y) < 20); if (ok) put.push([q.x, q.y, w]); tags[k].style.opacity = ok ? '1' : '0'; tags[k].style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%)` }) }
  // search
  const q = $<HTMLInputElement>('.ex-q input'), box = $('.ex-q div'); let res: number[] = [], on = 0
  const draw = () => { q.setAttribute('aria-expanded', String(!!res.length)); if (res.length) q.setAttribute('aria-activedescendant', 'ex-h' + on); else q.removeAttribute('aria-activedescendant'); box.innerHTML = !res.length && q.value.trim() ? '<p role="status">No company matches. It covers US companies with at least $50M in assets.</p>' : res.map((i, k) => `<button tabindex="-1" role="option" id="ex-h${k}" aria-selected="${k === on}" class="${k === on ? 'on' : ''}">${esc(names[i])}<em>${esc(D.co[i][1])}</em></button>`).join(''); box.querySelectorAll<HTMLElement>('button').forEach((b, k) => (b.onpointerdown = (e) => { e.preventDefault(); pick(res[k]) })) }
  const pick = (i: number) => { q.value = ''; res = []; draw(); q.blur(); open(i) }
  const WAS: Record<number, string> = { 1507605: 'marathon digital' } // name used in the case files
  q.oninput = () => { const s = q.value.trim().toLowerCase(); on = 0; res = !s ? [] : D.co.map((o, i) => { const n = names[i].toLowerCase(), t = o[1].toLowerCase(); return [t === s ? 0 : n.startsWith(s) ? 1 : t.startsWith(s) ? 2 : n.includes(s) || WAS[o[2]]?.includes(s) ? 3 : 9, i] }).filter((a) => a[0] < 9).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 7).map((a) => a[1]); draw() }
  q.onkeydown = (e) => { if (e.key === 'ArrowDown') on = Math.min(res.length - 1, on + 1); else if (e.key === 'ArrowUp') on = Math.max(0, on - 1); else if (e.key === 'Enter' && res[on] != null) return pick(res[on]); else if (e.key === 'Escape') { q.value = ''; res = [] } else return; e.preventDefault(); draw() }
  q.onblur = () => { q.value = ''; res = []; draw() }
  // hover and click on the city
  const cv = document.querySelector('#c') as HTMLCanvasElement, tip = $('.ex-tip'), ab = new AbortController(), o = { signal: ab.signal }; let raf = 0, dn = [0, 0]
  cv.addEventListener('pointermove', (e) => { if (e.buttons || raf || e.pointerType === 'touch') return; raf = requestAnimationFrame(() => { raf = 0; const i = c.city.pick(e.clientX, e.clientY), r = i >= 0 && cur(D.co[i], T); cv.style.cursor = r ? 'pointer' : ''; tip.style.opacity = r ? '1' : '0'; if (r) { tip.innerHTML = `${esc(names[i])}<small>Smokier than ${pctile(r) || 'under 1'}%</small>`; tip.style.transform = `translate(${Math.min(e.clientX + 16, innerWidth - 260)}px,${e.clientY + 16}px)` } }) }, o)
  cv.addEventListener('pointerleave', () => (tip.style.opacity = '0'), o)
  cv.addEventListener('pointerdown', (e) => { dn = [e.clientX, e.clientY]; c.city.orbit(false) }, o)
  cv.addEventListener('pointerup', (e) => { if (Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6) { const i = c.city.pick(e.clientX, e.clientY); if (i >= 0) open(i) } }, o)
  addEventListener('resize', frame, o); addEventListener('keydown', (e) => { if (e.key === 'Escape' && sel >= 0 && !document.querySelector('dialog[open]') && document.activeElement !== q) back() }, o)
  sync()
  return () => { c.city.onframe = was; clearInterval(playing); playing = 0; ab.abort(); cancelAnimationFrame(raf); cv.style.cursor = ''; open = () => {} }
}
