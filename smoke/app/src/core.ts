/** Data, formatting and plain-English wording shared by every mode. */
import packed from './data'
import type { City } from './city2'

export type Why = [number, number, number | null]
export type Row = [mon: number, pct: number, rev: number | null, ni: number | null, cfo: number | null, rec: number | null, float: number | null, m: number | null, fy: number, why: Why[], chance: number, first: 0 | 1]
export type Fire = [mon: number, pct: number, acc: string, doc: string]
export type Co = [name: string, tick: string, cik: number, sect: number, sicd: string, assets: number, rows: Row[], fires: Fire[], k: string, chk: number[], end: string]
export interface Data { asof: string; sect: string[]; feats: string[]; co: Co[]; eval: any }

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const bytes = Uint8Array.from(atob(packed), (c) => c.charCodeAt(0))
export const D: Data = JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).text())
export const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const END = 11 * 12 + 11, ord = (n: number) => { const t = n % 100; return n + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th') }
export const mon = (m: number) => `${MN[m % 12]} ${2015 + Math.floor(m / 12)}`
export const usd = (m: number | null) => { if (m == null) return 'n/a'; const a = Math.abs(m), s = m < 0 ? '-' : ''; return a >= 1e6 ? `${s}$${(a / 1e6).toFixed(2)}T` : a >= 1e3 ? `${s}$${(a / 1e3).toFixed(1)}B` : `${s}$${a.toFixed(a < 10 ? 1 : 0)}M` }
export const tidy = (n: string) => (n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s\-/.&])([a-z])/g, (_, a, b) => a + b.toUpperCase()) : n).replace(/\b(Inc|Corp|Co|Ltd|Llc|Plc)\b\.?/gi, (m) => m[0].toUpperCase() + m.slice(1).toLowerCase().replace('.', '')).replace(/\/(\w{2,3})\/?$/, '').replace(/,(?=\s*(Inc|Corp|Ltd))/g, '')
/** Names on file are often all capitals. Put the ones people know back the way they write them. */
const SPELL: Record<string, string> = { Txnm: 'TXNM', Borgwarner: 'BorgWarner', Petmed: 'PetMed', Wageworks: 'WageWorks', Sunpower: 'SunPower', Pricesmart: 'PriceSmart', Jetblue: 'JetBlue', Autozone: 'AutoZone', Carmax: 'CarMax', Autonation: 'AutoNation', Mimedx: 'MiMedx', Mccormick: 'McCormick', Nextera: 'NextEra', Skywest: 'SkyWest', Ebay: 'eBay', Sitime: 'SiTime', Aspentech: 'AspenTech', Xm: 'XM', Usa: 'USA', Us: 'US', Of: 'of', And: 'and', Fas: 'FAS', Conns: "Conn's", Iii: 'III', Cpi: 'CPI', Uti: 'UTI', Transdigm: 'TransDigm', Intest: 'inTEST', Millerknoll: 'MillerKnoll', Blackberry: 'BlackBerry', Mastec: 'MasTec', Scansource: 'ScanSource' }
export const label = (c: Co) => {
  let n = c[0].replace(/\s*[\\/][A-Z]{2,3}[\\/]?\s*$/i, '').replace(/\/$/, '').trim(); const first = n.split(/[\s,]/)[0]
  n = tidy(n).replace(/\b[A-Z]{5,}\b/g, (w) => w[0] + w.slice(1).toLowerCase()).replace(/,?\s+(Inc|Corp|Ltd|Llc|LLC|Plc|L\.? ?P\.?|N\.V\.|(?<!& )Co)\.?$/i, '').replace(/,?\s+(Company|Incorporated|Corporation)$/i, '')
  if (first.length <= 3 && (first === c[1] || !/[AEIOUY]/.test(first))) n = first + n.slice(first.length)
  return n.split(' ').map((w, k) => (k === 0 && w === 'Of' ? w : SPELL[w] ?? w)).join(' ').replace(/^O Reilly/, "O'Reilly").replace(/^Coca Cola/, 'Coca-Cola')
}
export const names = D.co.map(label)
/** The annual report in force at month t (null if the company isn't filing then). */
export const cur = (c: Co, t: number) => { let r: Row | null = null; for (const x of c[6]) if (x[0] <= t) r = x; return r && t - r[0] <= 17 ? r : null }
export const FIRES = D.co.flatMap((c, i) => c[7].map((f) => ({ i, m: f[0], p: f[1] }))).sort((a, b) => a.m - b.m)

// ------------------------------------------------------------------ language
export const pc = (v: number, d = 0) => (Math.abs(v) > 10 ? 'over 1,000%' : `${(v * 100).toFixed(d)}%`)
export const WHY: Record<string, (v: number, r: Row) => string> = {
  accruals: (v) => v > 0.02 ? `Profit ran ahead of cash by ${pc(v, 1)} of assets` : v < -0.02 ? `Cash ran ahead of profit by ${pc(-v, 1)} of assets, usually from large write-downs or other non-cash charges` : 'Gap between profit and cash',
  rec_gap: (v) => v > 0 ? `Customer IOUs grew ${(v * 100).toFixed(0)} points faster than sales` : `Customer IOUs grew ${(-v * 100).toFixed(0)} points slower than sales, an unusually big swing`,
  dso_days: (v) => v > 0 ? `Customers took ${v.toFixed(0)} more days to pay than the year before` : `Collection time swung by ${Math.abs(v).toFixed(0)} days in a year`,
  inv_gap: (v) => v > 0 ? `Inventory grew ${(v * 100).toFixed(0)} points faster than sales` : `Inventory shrank relative to sales`,
  paper_profit: () => 'Reported a profit while operations burned cash',
  margin_drop: (v) => v > 0 ? `Gross margin fell ${(v * 100).toFixed(1)} points` : `Gross margin jumped ${(-v * 100).toFixed(1)} points`,
  soft_assets: (v) => `${pc(v)} of assets are neither cash nor physical, so they rest on estimates`,
  goodwill: (v) => v > 0.01 ? `Goodwill is ${pc(v)} of assets` : 'Carries almost no goodwill',
  rev_growth: (v) => v >= 0 ? `Revenue grew ${pc(v)}` : `Revenue fell ${pc(-v)}`,
  asset_growth: (v) => v >= 0 ? `Balance sheet grew ${pc(v)} in a year` : `Balance sheet shrank ${pc(-v)} in a year`,
  liab: (v) => `Liabilities are ${pc(v)} of assets`,
  deficit: (v) => v > 0 ? `Accumulated deficit is ${pc(v)} of assets, from losses, buybacks or dividends` : 'Thin retained earnings for its size',
  loss: () => 'Lost money last year',
  sbc: (v) => `Stock pay is ${pc(v, 1)} of revenue`,
  runup: (v) => v > 2.99 ? '' : v > 0 ? `The value of its publicly held shares rose ${pc(Math.exp(v) - 1)} in a year` : `The value of its publicly held shares fell ${pc(1 - Math.exp(v))} in a year`,
  size: () => 'Smaller company, where restatements are more common',
  mscore: (v) => `Beneish M-score of ${v.toFixed(2)}${v > -1.78 ? ', past the usual -1.78 warning line' : ''}`,
  auditor: (v) => v > 1 ? `Reported ${v} auditor changes in two years` : 'Changed auditors within two years',
  prior_restate: () => 'Already told investors not to rely on past financials within three years',
  exec: (v) => `${v >= 10 ? '10 or more' : v} ${v === 1 ? 'filing' : 'filings'} about directors, top executives or their pay in a year`,
  late_file: (v) => `Filed ${v} late-report ${v > 1 ? 'notices' : 'notice'} in two years`,
  amended: (v) => `Amended its annual report ${v > 1 ? v + ' times' : 'once'} in two years`,
  listing: () => 'Filed a notice about its stock exchange listing within two years',
  // signals added in the December 2026 model
  lag: (v) => `Took ${v.toFixed(0)} days after year end to file its annual report`,
  lag_slip: (v) => v >= 1 ? `Filed its annual report ${v.toFixed(0)} ${Math.round(v) === 1 ? 'day' : 'days'} slower than the year before` : 'Annual report timing shifted from the year before',
  late_recent: (v) => `Filed ${v > 1 ? v + ' late-report notices' : 'a late-report notice'} in the 200 days before this annual report`,
  auditor_recent: () => 'Reported an auditor change in the past year',
  restate_recent: () => 'Told investors not to rely on past financials within the past year',
  impair: (v) => `Reported ${v > 1 ? v + ' big write-downs' : 'a big write-down'} in two years`,
  exec_burst: (v) => `${v >= 6 ? '6 or more' : v} ${v === 1 ? 'filing' : 'filings'} about directors, top executives or their pay within 60 days`,
  spac: () => 'Stopped being a shell company within four years, as happens in a blank-check merger',
  young: () => 'New to annual reports, with three or fewer on file',
  roa_swing: (v) => `Profit has swung a lot from year to year, by about ${pc(v, 1)} of assets`,
  loss_streak: (v) => v > 2 ? 'Lost money at least three years running' : v > 1 ? 'Lost money two years running' : 'Lost money last year',
  accr3: (v) => v > 0 ? `Profit ran ahead of cash by ${pc(v, 1)} of assets a year, averaged over up to three years` : `Cash ran ahead of profit by ${pc(-v, 1)} of assets a year, averaged over up to three years`,
  growth3: (v) => v >= 0 ? `Balance sheet grew ${pc(Math.exp(v) - 1)} in three years` : `Balance sheet shrank ${pc(1 - Math.exp(v))} in three years`,
  deal: (v) => v >= 0.001 ? `Goodwill rose by ${pc(v, 1)} of assets in a year, usually a sign of buying another company` : 'Goodwill barely moved in a year',
  wrote_down: () => 'Wrote down the value of goodwill or other assets last year',
  issued: (v) => v > 0 ? `Balance sheet grew ${pc(v)} beyond what profit added, so the money came from elsewhere` : `Balance sheet shrank ${pc(-v)} after counting profit`,
  price_book: (v) => v < 0 ? `Publicly held shares were worth ${pc(Math.exp(v))} of book value` : `Publicly held shares were worth ${Math.exp(v).toFixed(1)} times book value`,
  float_size: (v) => `Only ${usd(Math.exp(v) / 1e6)} of its shares are held by the public`,
  cash_burn: (v) => v > 0 ? `Operations burned cash equal to ${pc(v, 1)} of assets` : `Operations brought in cash equal to just ${pc(-v, 1)} of assets`,
  turnover: (v) => `Brought in ${v < 0.01 ? 'under 1 cent' : v < 0.015 ? '1 cent' : (v * 100).toFixed(0) + ' cents'} of revenue for each dollar of assets`,
  cur_ratio: (v) => `Has $${v.toFixed(2)} in short-term assets for each $1 due within a year`,
  rel_accr: (v) => v > 0 ? `Gap between profit and cash is wider than its industry's by ${pc(v, 1)} of assets` : `Cash ran further ahead of profit than is normal in its industry, by ${pc(-v, 1)} of assets`,
  rel_growth: (v) => v > 0 ? `Revenue grew ${(v * 100).toFixed(0)} points faster than its industry` : `Revenue grew ${(-v * 100).toFixed(0)} points slower than its industry`,
  rel_dso: (v) => v > 0 ? `Customers take ${v.toFixed(0)} more days to pay than is normal in its industry` : `Customers pay ${(-v).toFixed(0)} days faster than is normal in its industry`,
  rel_margin: (v) => v < 0 ? `Gross margin is ${(-v * 100).toFixed(0)} points below its industry` : `Gross margin is ${(v * 100).toFixed(0)} points above its industry`,
  rel_liab: (v) => v > 0 ? `Liabilities are ${(v * 100).toFixed(0)} points higher, as a share of assets, than its industry` : `Liabilities are ${(-v * 100).toFixed(0)} points lower, as a share of assets, than its industry`,
  sector_heat: (v) => `Its industry has drawn restatement notices at ${v.toFixed(1)} times the usual rate lately`,
}
export const CHK = ['4 or more executive or director filings in a year', 'Changed auditors in the past two years', 'Profitable, but cash was under half of profit', 'Share value up 50% or more with sales growth under 5%', 'Late filings or a past restatement']
/** One plain-English line for a contribution in row[9]. */
export const why = (w: Why, r: Row, sect = -1) => (WHY[D.feats[w[0]]] ?? (() => ''))(w[2] ?? 0, r) + (sect === 0 && D.feats[w[0]] === 'paper_profit' ? ', which is common for banks' : '')
export const doc = (c: Co) => `https://www.sec.gov/Archives/edgar/data/${c[2]}/${c[8]}`
export const fireDoc = (c: Co, f: Fire) => `https://www.sec.gov/Archives/edgar/data/${c[2]}/${f[2].replace(/-/g, '')}/${f[3]}`
/** "about 1 in 12" from row[10], the chance of a notice within 24 months. */
export const odds = (p: number) => `about 1 in ${Math.max(2, Math.round(1 / p))}`
export const pctile = (r: Row) => Math.min(99, Math.floor(r[1] / 10))

export interface Sound { fire(): void; tick(): void; good(): void; bad(): void; whoosh(): void }
/** What the shell hands to each mode. A mode renders into `root` and returns a cleanup function. */
export interface Ctx { city: City; setTime(t: number): void; /** Quiet the fires around a company, or -1 for none. */ focus(i: number): void; exit(): void; explore(i: number): void; sound: Sound }
export type Mode = (root: HTMLElement, ctx: Ctx) => () => void
