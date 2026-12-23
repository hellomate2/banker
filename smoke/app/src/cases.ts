/** Case files: six real blowups, told beat by beat with the city as the set. Facts and sources: CASES_SOURCES.md. */
import './cases.css'
import { D, END, MN, esc, fireDoc, ord, pctile, usd } from './core'
import type { City } from './city2'
import type { Mode, Row } from './core'

type Shot = { dist?: number; up?: number; side?: number; dur?: number }
/** city2 adds these; every call is optional so the older city still works. */
type Film = City & { shot?(i: number, o?: Shot): void; orbit?(on: boolean): void; solo?(ids: number[] | null): void; viewport?(l: number, r: number, t: number, b: number): void }
type Src = [label: string, url: string]
type Viz =
  | { k: 'score' }
  | { k: 'bars'; f: 2 | 3 | 4 | 6; at: [mon: number, label: string][]; n?: number[]; title: string; note?: string; hot?: number[] }
  | { k: 'speck'; whole: [string, number]; part: [string, number]; title: string }
interface Beat { t: number; h: string; p: string; s: Src[]; viz?: Viz; look?: 'open' | 'fire' | 'end' }
interface Case { cik: number; name: string; short: string; line: string; fire: number; beats: Beat[] }

const sec = (p: string) => 'https://www.sec.gov/' + p
const DATA: Src = ['the company\'s annual reports, via SEC data', '#data']
const m = (y: number, mo: number) => (y - 2015) * 12 + mo - 1

const KHC21: Src = ['SEC press release, Sept 2021', sec('news/press-release/2021-174')], KHC19: Src = ['Kraft Heinz 8-K, May 2019', fire(1637459, 1)]
const MATO: Src = ['SEC order, Oct 2022', sec('files/litigation/admin/2022/33-11122.pdf')]
const ADMO: Src = ['SEC order, Jan 2026', sec('files/litigation/admin/2026/33-11403.pdf')]
const LY8: Src = ['Lyft 8-K, April 2022', fire(1759509, 0)], LYA: Src = ['Lyft amended annual report', sec('Archives/edgar/data/1759509/000175950922000032/lyft-20211231.htm')]
const MA8: Src = ['Marathon 8-K, Feb 2023', fire(1507605, 0)]
const DR1: Src = ['Driven Brands 8-K, Feb 2026', fire(1804745, 0)], DR2: Src = ['Driven Brands release, Nov 2026', sec('Archives/edgar/data/0001804745/000162828026069090/q3prelimpressrelease_prnwf.htm')]
/** Percentile of the report filed in month t, read from the data so the text can't drift from the chart. */
function at(cik: number, t: number) { const r = D.co.find((q) => q[2] === cik)![6].find((q) => q[0] === t); if (!r) throw new Error(`no report ${cik} ${t}`); return ord(pctile(r)) }
function fire(cik: number, k: number) { const c = D.co.find((q) => q[2] === cik)!; return fireDoc(c, c[7][k]) }

const CASES: Case[] = [
  { cik: 1637459, name: 'Kraft Heinz', short: 'Kraft Heinz', line: 'Supplier discounts, booked too early.', fire: m(2019, 5), beats: [
    { t: m(2016, 4), look: 'open', h: 'Kraft Heinz', p: 'Kraft, Heinz and Oscar Mayer under one roof. A 2015 merger, partly engineered by Berkshire Hathaway, built one of the tallest towers in this city.', s: [['Fortune, Feb 2019', 'https://fortune.com/2019/02/21/kraft-heinz-stock-sec-probe/']] },
    { t: m(2017, 3), h: 'A story about savings', p: 'Kraft Heinz promoted its cost savings to the market, and Wall Street analysts repeated the claims. Its filings looked quieter than most of the city.', s: [['CBS News, Sept 2021', 'https://www.cbsnews.com/news/kraft-heinz-settlement-sec-62-million'], KHC21] },
    { t: m(2017, 10), h: 'The tell was too small to see', p: 'Later corrections added $100 million to its 2017 costs. Set that against the year\'s sales and look for it. Even next to the $11.0 billion profit it comes to about 1%.', viz: { k: 'speck', whole: ['2017 sales', 26232], part: ['Costs missing from 2017', 100], title: 'Kraft Heinz, 2017, drawn to scale' }, s: [KHC19, DATA] },
    { t: m(2018, 11), h: 'The model missed it', p: `It scored in the ${at(1637459, 25)} percentile in early 2017. A small fire in November 2017, over where some cash was listed, helped lift it to the ${at(1637459, 37)}. Smoke starts at the 90th.`, viz: { k: 'score' }, s: [['Kraft Heinz 8-K, Nov 2017', fire(1637459, 0)], DATA] },
    { t: m(2019, 5), look: 'fire', h: 'Do not rely on 2016 or 2017', p: 'February 2019 brought a $15.4 billion write-down and news of an SEC subpoena. On May 6 the company pulled two annual reports.', s: [KHC19, ['Fortune, Feb 2019', 'https://fortune.com/2019/02/21/kraft-heinz-stock-sec-probe/']] },
    { t: m(2021, 9), h: 'A $62 million penalty', p: 'The SEC counted $208 million of improper savings across nearly 300 deals. Kraft Heinz and two former executives settled without admitting or denying it.', s: [KHC21] },
    { t: m(2021, 10), look: 'end', h: 'Ask when a discount is earned', p: 'A supplier may pay you now for years of future orders. That money belongs in those years. When a company brags about savings, ask what it promised in return.', s: [KHC21] },
  ] },
  { cik: 63276, name: 'Mattel', short: 'Mattel', line: 'A known error that stayed in the room.', fire: m(2019, 10), beats: [
    { t: m(2017, 3), look: 'open', h: 'Mattel', p: 'Barbie, Hot Wheels, Thomas the Tank Engine. Sales of $5.5 billion in 2016, and a score in the ' + at(63276, 25) + ' percentile. Most of the city looked riskier.', s: [DATA, ['CNBC, Oct 2019', 'https://www.cnbc.com/2019/10/29/mattel-shares-spike-after-earnings-beat-new-cfo-named-whistleblower-probe-ends.html'], MATO] },
    { t: m(2018, 2), h: 'Then the business stopped making cash', p: 'Cash from selling toys shrank every year, then turned negative. In September 2017 Mattel\'s largest customer declared bankruptcy.', viz: { k: 'bars', f: 4, at: [[1, '2014'], [13, '2015'], [25, '2016'], [37, '2017']], title: 'Cash from running the business, by year', hot: [3] }, s: [DATA, MATO] },
    { t: m(2018, 3), h: 'One toy train, $109 million', p: 'The Thomas brand was handled wrongly in a tax calculation. A Mattel tax director caught it in January 2018. The SEC found that nobody told the CEO or the audit committee.', s: [MATO] },
    { t: m(2019, 3), h: 'The model saw a weak company', p: `It scored in the ${at(63276, 37)} percentile in early 2018 and the ${at(63276, 49)} in 2019, pushed up by losses and a run of executive filings. It had no way to see an error that was barely written down.`, viz: { k: 'score' }, s: [DATA, MATO] },
    { t: m(2019, 10), look: 'fire', h: 'An anonymous letter', p: 'Mattel disclosed a whistleblower letter in August 2019 and the shares closed down 15.7% the next day. On October 29 it said two quarters of 2017 were wrong.', s: [['CNBC, Aug 2019', 'https://www.cnbc.com/2019/08/09/mattel-stock-tumbles-after-pulling-bond-sale-over-whistleblower-letter.html'], MATO] },
    { t: m(2022, 10), h: '$3.5 million, three years later', p: 'Mattel settled with the SEC without admitting or denying the findings. Its own audit committee did not find that management had engaged in fraud.', s: [MATO] },
    { t: m(2022, 11), look: 'end', h: 'Read the quarters', p: 'One quarter was $109 million too good and the next $109 million too bad. The full year came out right. When a tax line jumps between quarters, ask why.', s: [MATO] },
  ] },
  { cik: 7084, name: 'Archer-Daniels-Midland', short: 'ADM', line: 'One division helped by the others.', fire: m(2024, 11), beats: [
    { t: m(2019, 3), look: 'open', h: 'Archer-Daniels-Midland', p: 'ADM buys crops and turns them into food, feed and ingredients. Sales were $64 billion in 2018, the year it built a new division called Nutrition.', s: [DATA, ADMO] },
    { t: m(2021, 3), h: 'The growth story', p: 'Nutrition was the smallest division and got the most attention. From 2020 to 2022, ADM told investors its operating profit could grow 15% to 20% a year.', s: [ADMO] },
    { t: m(2023, 3), h: 'The total looked great', p: 'Company profit more than doubled in four years. Moving profit from one division to another leaves every one of these bars unchanged.', viz: { k: 'bars', f: 3, at: [[49, '2018'], [61, '2019'], [73, '2020'], [85, '2021'], [97, '2022']], title: 'Net profit for the whole company, by year' }, s: [DATA] },
    { t: m(2024, 3), h: 'The model missed this one', p: `It scored in the ${at(7084, 110)} percentile, not far above the middle, even though ADM had just filed late. The model reads whole-company figures, and this problem sat in a note about how divisions sell to each other.`, viz: { k: 'score' }, s: [DATA, ['ADM 8-K, Nov 2024', fire(7084, 0)]] },
    { t: m(2024, 11), look: 'fire', h: 'Do not rely on 2023', p: 'The shares had fallen 24% in one day that January, after ADM put its finance chief on leave. On November 4 it said its 2023 annual report had to be restated.', s: [ADMO, ['ADM 8-K, Nov 2024', fire(7084, 0)]] },
    { t: m(2026, 1), h: 'The SEC called it fraud', p: 'It said Nutrition\'s 20% growth in 2021 was really 17%. ADM agreed to pay $40 million. It settled without admitting or denying the findings, as did two former executives, one found only negligent. A third was sued, and his lawyer calls that meritless.', s: [ADMO, ['Reuters via The Poultry Site', 'https://www.thepoultrysite.com/news/2026/01/adm-to-pay-40-mln-to-settle-sec-accounting-charges']] },
    { t: m(2026, 2), look: 'end', h: 'Follow the star division', p: 'When one small division carries the growth story, open the segment note in the annual report. Find out who it buys from inside the company, and who sets the price.', s: [ADMO] },
  ] },
  { cik: 1759509, name: 'Lyft', short: 'Lyft', line: 'Insurance math gone wrong.', fire: m(2022, 4), beats: [
    { t: m(2020, 3), look: 'open', h: 'Lyft', p: 'The ride app sold shares to the public at $72 each in March 2019. It lost $2.6 billion that year.', s: [['Renaissance Capital, March 2019', 'https://www.renaissancecapital.com/IPO-Center/News/62422/lyft-prices-ipo-at-72-the-high-end-of-the-upwardly-revised-range'], DATA] },
    { t: m(2022, 2), h: 'The losses were shrinking', p: 'Down from $2.6 billion in 2019 to $1.8 billion in 2020. In February 2022 Lyft reported a $1.0 billion loss for 2021. The direction looked right.', s: [['Lyft results, Feb 2022', sec('Archives/edgar/data/1759509/000175950922000005/lyft-2021x12x31pressreleas.htm')], DATA] },
    { t: m(2022, 3), h: 'Part of the 2021 loss was missing', p: 'Lyft had passed old accident claims to an insurer. It counted $75 million of collateral as if it were part of the price, and booked a gain too soon.', viz: { k: 'speck', whole: ['2021 loss, corrected', 1062], part: ['Left out the first time', 52.8], title: 'Lyft, 2021, drawn to scale' }, s: [LYA, LY8, DATA] },
    { t: m(2022, 3), h: 'A middling score', p: `It scored in the ${at(1759509, 85)} percentile, pushed up by losses and a run of executive filings. Nothing in the score pointed at insurance.`, viz: { k: 'score' }, s: [DATA] },
    { t: m(2022, 4), look: 'fire', h: 'It surfaced closing the next quarter', p: 'On April 28, 2022 it told investors to stop relying on its 2021 annual report. The real loss was $52.8 million bigger.', s: [LY8] },
    { t: m(2022, 5), h: 'The cash never moved', p: 'Lyft filed a corrected report and admitted a material weakness in its controls. Revenue and cash stayed the same. The filings describe an accounting error and nothing worse.', s: [LY8, LYA] },
    { t: m(2022, 6), look: 'end', h: 'A restatement can be honest', p: 'Ask if cash changed and if revenue changed. At Lyft neither did. That tells you the size of the problem. It says nothing about intent, so read what the company and the SEC each found.', s: [LY8] },
  ] },
  { cik: 1507605, name: 'Marathon Digital', short: 'Marathon Digital', line: 'New business, old rulebook.', fire: m(2023, 2), beats: [
    { t: m(2021, 4), look: 'open', h: 'Marathon Digital', p: 'It runs computers that mine bitcoin, and now goes by MARA. In 2020 it was tiny: $4.4 million of revenue for the whole year.', s: [DATA, ['Marathon annual report, 2022', sec('Archives/edgar/data/1507605/000149315223007879/form10-k.htm')]] },
    { t: m(2022, 3), h: 'Then it took off', p: 'Its publicly held shares were worth $20 million in mid-2020. A year later they were worth $3.1 billion.', s: [DATA] },
    { t: m(2022, 6), h: 'Over thirty times bigger in a year', p: 'Growth like that can outrun the people keeping the books. The company later corrected this 2021 figure too.', viz: { k: 'bars', f: 2, at: [[74, '2020'], [86, '2021']], n: [4.4, 150], title: 'Revenue by year', note: '2021 as first reported' }, s: [DATA, ['The Block, March 2023', 'https://www.theblock.co/post/220725/bitcoin-miner-marathon-sees-q4-revenue-decline-58-to-28-4-million']] },
    { t: m(2022, 12), h: 'Just under the smoke line', p: `It scored in the ${at(1507605, 86)} percentile in March 2022, eleven months before the notice. Smoke starts at the 90th, so this counts as a miss. The model knew nothing about bitcoin. It saw a loss and a late filing.`, viz: { k: 'score' }, s: [DATA] },
    { t: m(2023, 2), look: 'fire', h: 'Six days after a letter from the SEC', p: 'SEC staff questioned its accounting on February 22, 2023. On the 28th Marathon called off its results and told investors not to rely on its 2021 annual report.', s: [MA8, ['Marathon release, Feb 2023', 'https://ir.mara.com/news-events/press-releases/detail/1302/marathon-digital-holdings-cancels-conference-call-and-postpones-publication-of-fourth-quarter-and-fiscal-year-2022-financial-results']] },
    { t: m(2023, 8), h: 'The wrong time of day', p: 'Marathon had checked its bitcoin for losses at one set time daily. The rule called for the day\'s lowest price. It had also counted some revenue after sharing it with partners, when the full amount belonged on the books. A second notice came in August, over cash from coin sales.', s: [MA8, ['Marathon 8-K, Aug 2023', fire(1507605, 1)]] },
    { t: m(2023, 9), look: 'end', h: 'Ask how the odd asset is priced', p: 'With crypto or anything unusual, ask which price they use, at what moment, and who checks it. Marathon expected no change to net income, yet it still had to pull the report.', s: [MA8] },
  ] },
  { cik: 1804745, name: 'Driven Brands', short: 'Driven Brands', line: 'Pulled its numbers twice in one year.', fire: m(2026, 2), beats: [
    { t: m(2021, 4), look: 'open', h: 'Driven Brands', p: 'You know the signs: Meineke, Maaco, Take 5 Oil Change. By the end of 2025 it had more than 4,200 locations in the US and Canada.', s: [DR2] },
    { t: m(2023, 3), h: 'Bigger every year', p: 'Sales went from $904 million in 2020 to $2.0 billion in 2022, and it turned a small profit. It scored in the ' + at(1804745, 98) + ' percentile, a little smokier than most.', s: [DATA] },
    { t: m(2025, 2), h: 'Big losses, steady cash', p: 'It lost $745 million in 2023 and $292 million in 2024, yet the cash kept coming in. The company later said its cash accounts had differences nobody had reconciled.', viz: { k: 'bars', f: 4, at: [[86, '2021'], [98, '2022'], [109, '2023'], [121, '2024']], title: 'Cash from running the business, by year', note: '2023 and 2024 were later pulled', hot: [2, 3] }, s: [DATA, DR1] },
    { t: m(2025, 12), h: 'Nowhere near smoke', p: `It sat in the ${at(1804745, 121)} percentile, mostly because it was losing money. The smoke line is the 90th, so the model did not call this one.`, viz: { k: 'score' }, s: [DATA] },
    { t: m(2026, 2), look: 'fire', h: 'Leases, cash, expenses', p: 'On February 25, 2026 it said 2023 and 2024 could not be relied on. The stock dropped roughly 30%.', s: [DR1, ['Autobody News, Nov 2026', 'https://www.autobodynews.com/news/driven-brands-finds-fixed-asset-errors-delays-q3-filing-and-lowers-2026-earnings-outlook']] },
    { t: m(2026, 11), h: 'Eight months later, again', p: 'On November 3 it pulled 2023, 2024 and now 2025, this time over fixed assets. It expects the cleanup to cost at least $50 million in 2026 and has no finish date.', s: [DR2] },
    { t: m(2026, 12), look: 'end', h: 'Search for "material weakness"', p: 'It means there is a real chance a big error gets past the company\'s own checks, and one fix may not be the last. Of the companies in this city that burned once, about 12% burned again within two years.', s: [DR1, DATA] },
  ] },
]

// ------------------------------------------------------------------ charts
/** Split reports into runs so the line breaks where a company stopped filing. */
const runs = (rows: Row[]) => rows.reduce<Row[][]>((a, q) => { const g = a[a.length - 1]; if (g && q[0] - g[g.length - 1][0] <= 20) g.push(q); else a.push([q]); return a }, [])
/** Smoke score up to month t, against the 90th percentile line. */
function score(rows: Row[], fires: number[], t: number) {
  const W = 560, H = 236, L = 0, R = innerWidth <= 760 ? 104 : 64, B = 30, r = rows.filter((q) => q[0] <= t), a = Math.min(r[0][0], t - 24) - 3, b = t + 2
  const x = (q: number) => L + ((q - a) / (b - a)) * (W - L - R), y = (p: number) => 14 + (1 - p / 1000) * (H - B - 14), z = r[r.length - 1], hot = z[1] >= 900
  const seg = runs(r).map((g) => g.map((q) => [x(q[0]), y(q[1])])), yrs = Array.from({ length: 13 }, (_, k) => k * 12).filter((q) => q >= a && q <= b - 4), every = yrs.length > 7 ? 2 : 1
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Smoke score by report: ${r.map((q) => `${2015 + Math.floor(q[0] / 12)}, ${ord(pctile(q))} percentile`).join('; ')}. The smoke line is the 90th.">
  <rect class="cs-zone" x="${L}" y="${y(1000)}" width="${W - L - R}" height="${y(900) - y(1000)}"/><line class="cs-lim" x1="${L}" x2="${W - R}" y1="${y(900)}" y2="${y(900)}"/><text x="${W - R + 8}" y="${y(900) + 4}">Smoke</text>
  <line class="cs-ax" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>${yrs.filter((_, k) => k % every === 0).map((q) => `<text x="${x(q)}" y="${H - 8}">${2015 + q / 12}</text>`).join('')}
  ${fires.filter((f) => f <= t).map((f) => `<line class="cs-burn" x1="${x(f)}" x2="${x(f)}" y1="${y(1000)}" y2="${y(0)}"/><text class="cs-burnt" x="${x(f) + 7}" y="${y(0) - 8}">First notice</text>`).join('')}
  ${seg.map((g, k) => `<polyline pathLength="1" class="cs-path" points="${(k === seg.length - 1 ? [...g, [x(t), g[g.length - 1][1]]] : g).map((p) => p.map((v) => v.toFixed(1)).join()).join(' ')}"/>`).join('')}${r.map((q, k) => `<circle class="cs-dot${q[1] >= 900 ? ' hot' : ''}" style="--k:${k / r.length}" cx="${x(q[0])}" cy="${y(q[1])}" r="4.5"><title>${2015 + Math.floor(q[0] / 12)}: ${ord(pctile(q))} percentile</title></circle>`).join('')}
  <text class="cs-now" x="${W - R + 6}" y="${hot ? y(900) + 46 : Math.min(y(0) - 2, Math.max(y(900) + 46, y(z[1]) + 12))}">${ord(pctile(z))}</text></svg>`
}
function bars(rows: Row[], v: Extract<Viz, { k: 'bars' }>) {
  const q = v.at.map(([mo, l], k) => ({ l, n: v.n?.[k] ?? rows.find((r) => r[0] === mo)![v.f]! })), W = 560, H = 270, hi = Math.max(0, ...q.map((o) => o.n)), lo = Math.min(0, ...q.map((o) => o.n)), w = Math.min(W / q.length, 150), bw = Math.min(88, w * 0.62)
  const top = 34, bot = 34 + (lo < 0 ? 26 : 0), y = (n: number) => top + ((hi - n) / (hi - lo)) * (H - top - bot), y0 = y(0)
  return `<h3>${esc(v.title)}</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.title)}: ${q.map((o) => `${o.l}, ${usd(o.n)}`).join('; ')}">${q.map((o, k) => {
    const cx = w * k + bw / 2, h = Math.max(2, Math.abs(y(o.n) - y0)), up = o.n >= 0
    return `<rect class="cs-col${v.hot?.includes(k) ? ' hot' : ''}" style="--k:${k};transform-origin:0 ${y0}px" x="${w * k}" y="${up ? y0 - h : y0}" width="${bw}" height="${h}"/><text class="cs-val" style="--k:${k}" x="${cx}" y="${up ? y0 - h - 9 : y0 + h + 24}" text-anchor="middle">${usd(o.n)}</text><text x="${cx}" y="${H - 6}" text-anchor="middle">${o.l}</text>`
  }).join('')}<line class="cs-ax" x1="0" x2="${W}" y1="${y0}" y2="${y0}"/></svg>${v.note ? `<small>${esc(v.note)}</small>` : ''}`
}
/** Two amounts at true scale: the small one is the story. */
function speck(v: Extract<Viz, { k: 'speck' }>) {
  const [a, A] = v.whole, [b, B] = v.part, pct = (B / A) * 100
  return `<h3>${esc(v.title)}</h3><div class="cs-speck" role="img" aria-label="${esc(a)} ${usd(A)}. ${esc(b)} ${usd(B)}, ${pct.toFixed(1)}% of it."><i style="--w:${pct}%"></i></div><div class="cs-key"><span>${esc(a)}<b>${usd(A)}</b></span><span class="hot">${esc(b)}<b>${B === 52.8 ? '$52.8M' : usd(B)}</b></span></div>`
}

const SHOTS: Shot[] = [{ dist: 1.5, up: 0.12, dur: 2.6 }, { dist: 1.15, up: 0.2, side: 0.5, dur: 2.4 }, { dist: 1.3, up: 0.1, side: -0.45, dur: 2.4 }, { dist: 0.95, up: 0.3, side: 0.7, dur: 2.4 }, { dist: 1.35, up: 0.08, side: 0.1, dur: 2 }, { dist: 1.6, up: 0.34, side: -0.6, dur: 2.8 }, { dist: 2, up: 0.16, side: 0.3, dur: 3 }]

export const start: Mode = (root, ctx) => {
  const city = ctx.city as Film, ab = new AbortController(), on = { signal: ab.signal }, still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const ids = CASES.map((c) => D.co.findIndex((q) => q[2] === c.cik)), phone = () => innerWidth <= 760, short = () => innerHeight <= 500
  let cur = -1, beat = 0, T = m(2016, 1), clock = 0, fit = 0, lit = -1
  const el = document.createElement('div'); el.className = 'cs'; root.append(el)

  const date = () => { const d = el.querySelector('.cs-date'); if (d) d.innerHTML = `${MN[T % 12]} <b>${2015 + Math.floor(T / 12)}</b>` }
  /** Run the city's calendar to month t, so years visibly pass between beats. */
  function travel(t: number, done?: () => void) {
    clearInterval(clock); const from = T, n = still ? 1 : Math.min(18, Math.abs(t - from)); let k = 0
    if (!n) { ctx.setTime(t); date(); done?.(); return }
    const step = () => { k++; T = Math.round(from + ((t - from) * k) / n); ctx.setTime(T); date(); if (k >= n) { clearInterval(clock); done?.() } }
    step(); if (k < n) clock = window.setInterval(step, 85)
  }
  const aim = (i: number, s: Shot) => { if (city.shot) city.shot(i, s); else city.go(i) }

  // ---------------------------------------------------------------- the wall
  function wall(focus = -1) {
    cur = -1; lit = -1; ctx.focus(-1); el.className = 'cs cs-wall'; city.mark(-1); city.solo?.(null); city.viewport?.(phone() || short() ? 0 : 0.46, 0, 0, 0)
    const path = (i: number) => { const r = D.co[ids[i]][6], x = (q: number) => (q / END) * 1000, y = (p: number) => 38 - (p / 1000) * 34; return `<svg viewBox="0 0 1000 42" preserveAspectRatio="none" aria-hidden="true">${runs(r).map((g) => `<polyline points="${g.map((q) => `${x(q[0])},${y(q[1])}`).join(' ')}"/>`).join('')}${D.co[ids[i]][7].map((f) => `<line x1="${x(f[0])}" x2="${x(f[0])}" y1="0" y2="42"/>`).join('')}</svg>` }
    const item = (i: number) => { const c = CASES[i], f = D.co[ids[i]][7].find((q) => q[0] === c.fire)!; return `<button class="cs-n" data-i="${i}"><span class="cs-t${/[gy]/.test(c.name) ? ' low' : ''}">${esc(c.name)}</span>${path(i)}<span class="cs-c"><b class="${f[1] >= 900 ? 'hot' : ''}">${ord(Math.floor(f[1] / 10))} percentile</b> ${esc(c.line)}</span></button>` }
    el.innerHTML = `<div class="cs-bill"><p class="cs-lead">Six companies that told investors to stop trusting their numbers. Each line is a smoke score from 2015 to 2026, and orange marks a fire. The percentile is the last score before it. Above the 90th, a building smokes.</p>
      <div class="cs-r">${item(0)}</div><div class="cs-r">${item(1)}${item(3)}</div><div class="cs-r">${item(2)}</div><div class="cs-r">${item(4)}${item(5)}</div></div>`
    const show = (i: number) => { if (i === lit) return; lit = i; el.classList.toggle('on', i >= 0); el.querySelectorAll<HTMLElement>('.cs-n').forEach((b) => b.classList.toggle('lit', +b.dataset.i! === i)); if (i >= 0) { ctx.focus(ids[i]); city.solo?.([ids[i]]); aim(ids[i], SHOTS[1]); travel(CASES[i].fire) } }
    el.querySelectorAll<HTMLElement>('.cs-n').forEach((b) => { const i = +b.dataset.i!; b.onclick = () => { ctx.sound.whoosh(); open(i) }; let w = 0; b.onpointerenter = (e) => { if (e.pointerType === 'mouse') w = window.setTimeout(() => b.isConnected && show(i), 130) }; b.onpointerleave = () => clearTimeout(w); b.onfocus = () => b.matches(':focus-visible') && show(i) })
    justify(); travel(m(2026, 2)); city.home(); city.orbit?.(true)
    if (focus >= 0) el.querySelector<HTMLElement>(`[data-i="${focus}"]`)?.focus({ preventScroll: true })
  }
  /** Set each line of names to the full measure, like a fight poster. */
  function justify() {
    if (cur >= 0) return
    const bill = el.querySelector<HTMLElement>('.cs-bill')!, solo = phone() || short(); bill.style.width = ''
    set(bill, solo); for (let k = 0; !solo && k < 4 && bill.getBoundingClientRect().bottom > innerHeight - 16; k++) { bill.style.width = bill.clientWidth * 0.94 * Math.min(1, (innerHeight - 90) / bill.clientHeight) ** 0.6 + 'px'; set(bill, solo) }
  }
  function set(bill: HTMLElement, solo: boolean) {
    const css = getComputedStyle(bill), W = bill.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)
    el.querySelectorAll<HTMLElement>('.cs-r').forEach((r) => {
      const n = [...r.querySelectorAll<HTMLElement>('.cs-n')], t = n.map((b) => b.querySelector<HTMLElement>('.cs-t')!), gap = 34
      t.forEach((q) => (q.style.fontSize = '100px')); const w = t.map((q) => q.getBoundingClientRect().width), sum = w.reduce((a, b) => a + b, 0)
      n.forEach((b, k) => { const s = solo ? Math.min(W / w[k], short() ? 0.72 : 1.28) : (W - gap * (n.length - 1)) / sum; t[k].style.fontSize = s * 100 + 'px'; b.style.width = solo ? '100%' : w[k] * s + 'px' })
    })
  }

  // --------------------------------------------------------------- the story
  function open(i: number) { cur = i; beat = -1; clearInterval(clock); T = Math.max(0, CASES[i].beats[0].t - 5); el.className = 'cs cs-story'; city.orbit?.(false); ctx.focus(ids[i]); city.solo?.([ids[i]]); go(0); el.querySelector<HTMLElement>('.cs-b h2')?.focus({ preventScroll: true }) }
  function go(k: number) {
    const c = CASES[cur], b = c.beats[k]; if (!b) return
    const back = k < beat; beat = k
    const i = ids[cur], co = D.co[i], viz = b.viz ? (b.viz.k === 'score' ? score(co[6], co[7].map((f) => f[0]), b.t) : b.viz.k === 'bars' ? bars(co[6], b.viz) : speck(b.viz)) : ''
    const had = document.activeElement?.closest?.('[data-a]')?.getAttribute('data-a')
    const next = (cur + 1) % CASES.length, last = k === c.beats.length - 1
    el.dataset.look = b.look ?? (viz ? 'viz' : 'say')
    el.innerHTML = `<div class="cs-shade"></div><article class="cs-b${back ? ' back' : ''}" aria-live="polite"><h2 tabindex="-1"${/[gjpqy,]/.test(b.h) ? ' class="low"' : ''}>${esc(b.h)}</h2><p>${esc(b.p)}</p>${viz ? `<figure>${viz}</figure>` : ''}
      ${last ? `<div class="cs-end"><button data-a="next">Next case: ${esc(CASES[next].short)}</button><button data-a="full">See its full record</button><button data-a="wall">All six cases</button></div>` : ''}
      <p class="cs-src">Sources: ${b.s.map(([l, u]) => u === '#data' ? esc(l) : `<a href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join(', ')}</p></article>
      <p class="cs-date" aria-hidden="true"></p>
      <div class="cs-bar"><button data-a="wall">All cases</button><div class="cs-prog">${c.beats.map((q, j) => `<button data-b="${j}" aria-label="Part ${j + 1} of ${c.beats.length}: ${esc(q.h)}"${j === k ? ' aria-current="step"' : ''} class="${j <= k ? 'done' : ''}${q.look === 'fire' ? ' burn' : ''}"></button>`).join('')}</div><button data-a="prev"${k ? '' : ' disabled'}>Back</button><button data-a="fwd">${last ? 'Next case' : 'Next'}</button></div>`
    const act: Record<string, () => void> = { wall: () => wall(cur), prev: () => move(-1), fwd: () => move(1), next: () => open(next), full: () => ctx.explore(i) }
    el.querySelectorAll<HTMLElement>('[data-a]').forEach((q) => (q.onclick = (e) => { e.stopPropagation(); act[q.dataset.a!]() })); el.querySelectorAll<HTMLElement>('[data-b]').forEach((q) => (q.onclick = (e) => { e.stopPropagation(); go(+q.dataset.b!) })); el.querySelectorAll('a').forEach((q) => q.addEventListener('click', (e) => e.stopPropagation()))
    if (had) el.querySelector<HTMLElement>(`[data-a="${had}"]:not(:disabled)`)?.focus({ preventScroll: true })
    place()
    if (b.look === 'open') { const h = el.querySelector<HTMLElement>('h2')!, w = phone() ? 0 : h.scrollWidth, room = h.clientWidth; if (w > room) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * room) / w + 'px' }
    city.mark(b.look === 'fire' ? -1 : i); aim(i, SHOTS[k]); date(); ctx.sound.tick()
    travel(b.t, () => { if (b.look === 'fire' && !back) { ctx.sound.fire(); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash') } city.orbit?.(true) })
    if (b.look !== 'fire') el.classList.remove('flash')
  }
  /** Keep the building in the part of the screen the words leave free. */
  function place() { const b = CASES[cur].beats[beat]; if (phone()) city.viewport?.(0, 0, 0.07, b.viz ? 0.66 : 0.52); else if (b.look === 'open' || b.look === 'fire') city.viewport?.(0.3, 0, 0, 0.34); else city.viewport?.(0.5, 0, 0, 0) }
  const move = (d: number) => { if (cur < 0) return; const n = CASES[cur].beats.length; if (beat + d >= n) open((cur + 1) % CASES.length); else if (beat + d >= 0) go(beat + d) }

  // ------------------------------------------------------------------- input
  let acc = 0, seen = 0, lock = 0, prev = 0
  el.addEventListener('wheel', (e) => {
    if (cur < 0) return
    e.preventDefault(); const now = performance.now(), d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, quiet = now - seen > 140; seen = now
    const push = quiet || Math.abs(d) > prev * 1.6 + 4; prev = Math.abs(d)
    if (now < lock || (acc === Infinity && !push)) return // still coasting from the last flick
    if (quiet || acc === Infinity) acc = 0
    acc += d; const last = beat === CASES[cur].beats.length - 1
    if (Math.abs(acc) > 36) { if (!(last && acc > 0)) move(Math.sign(acc)); acc = Infinity; lock = now + 700 }
  }, { ...on, passive: false })
  let sx = 0, sy = 0, swiped = false
  el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false }, { ...on, passive: true })
  el.addEventListener('touchend', (e) => { if (cur < 0) return; const x = e.changedTouches[0].clientX - sx, y = e.changedTouches[0].clientY - sy, d = Math.abs(x) > Math.abs(y) ? x : y; if (Math.abs(d) > 44) { swiped = true; setTimeout(() => (swiped = false), 400); move(d < 0 ? 1 : -1) } }, on)
  el.addEventListener('click', (e) => { if (cur >= 0 && !swiped && !(e.target as Element).closest('button,a') && !getSelection()?.toString() && beat < CASES[cur].beats.length - 1) move(1) }, on)
  addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest?.('input,select')) return
    if (e.key === 'Escape') { if (cur >= 0) wall(cur); else ctx.exit(); return }
    if (cur < 0) return
    const d = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !(e.target as Element).closest?.('button,a')) ? 1 : ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0
    if (d) { e.preventDefault(); if (!(d > 0 && beat === CASES[cur].beats.length - 1)) move(d) }
  }, on)
  addEventListener('resize', () => { cancelAnimationFrame(fit); fit = requestAnimationFrame(() => (cur < 0 ? justify() : place())) }, on)
  document.fonts?.load('900 100px "Big Shoulders Display Variable"').then(() => !ab.signal.aborted && justify())
  wall()
  return () => { ab.abort(); clearInterval(clock); cancelAnimationFrame(fit); city.solo?.(null); city.orbit?.(false); city.viewport?.(0, 0, 0, 0); el.remove() }
}
