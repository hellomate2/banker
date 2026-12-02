import { useMemo, useState } from 'react'
import { SandboxFrame, Segmented, Slider, Stat } from '../components/ui'
import { fmt, money, mult, pct } from '../lib/format'

interface Inputs {
  growth: number
  margin: number
  daPct: number
  capexPct: number
  nwcPct: number
  tax: number
  wacc: number
  g: number
  exitMult: number
  method: 'gordon' | 'exit'
  midYear: boolean
}

const BASE_REV = 1000
const NET_DEBT = 500
const SHARES = 100

function runDCF(i: Inputs) {
  const years: {
    t: number; rev: number; ebitda: number; da: number; ebit: number; nopat: number; capex: number; dnwc: number; ufcf: number; df: number; pv: number
  }[] = []
  let prevRev = BASE_REV
  for (let t = 1; t <= 5; t++) {
    const rev = prevRev * (1 + i.growth)
    const ebitda = rev * i.margin
    const da = rev * i.daPct
    const ebit = ebitda - da
    const nopat = ebit * (1 - i.tax)
    const capex = rev * i.capexPct
    const dnwc = (rev - prevRev) * i.nwcPct
    const ufcf = nopat + da - capex - dnwc
    const df = 1 / Math.pow(1 + i.wacc, i.midYear ? t - 0.5 : t)
    years.push({ t, rev, ebitda, da, ebit, nopat, capex, dnwc, ufcf, df, pv: ufcf * df })
    prevRev = rev
  }
  const last = years[4]
  const tvGordon = i.wacc > i.g ? (last.ufcf * (1 + i.g)) / (i.wacc - i.g) : NaN
  const tvExit = last.ebitda * i.exitMult
  const tv = i.method === 'gordon' ? tvGordon : tvExit
  // Mid-year: Gordon TV is discounted at N-0.5 (it's a stream of mid-year flows); exit-multiple TV at N (a sale at year-end).
  const tvPeriod = i.midYear && i.method === 'gordon' ? 4.5 : 5
  const pvTV = tv / Math.pow(1 + i.wacc, tvPeriod)
  const sumPV = years.reduce((s, y) => s + y.pv, 0)
  const ev = sumPV + pvTV
  const equity = ev - NET_DEBT
  const price = equity / SHARES
  const impliedMultiple = tvGordon / last.ebitda
  const impliedG = (tvExit * i.wacc - last.ufcf) / (tvExit + last.ufcf)
  return { years, tv, pvTV, sumPV, ev, equity, price, impliedMultiple, impliedG, tvShare: pvTV / ev }
}

export function DCFSandbox() {
  const [inp, setInp] = useState<Inputs>({
    growth: 0.08, margin: 0.25, daPct: 0.04, capexPct: 0.05, nwcPct: 0.1, tax: 0.25, wacc: 0.09, g: 0.025, exitMult: 10, method: 'gordon', midYear: false,
  })
  const set = <K extends keyof Inputs>(k: K) => (v: Inputs[K]) => setInp((p) => ({ ...p, [k]: v }))
  const r = useMemo(() => runDCF(inp), [inp])

  const waccs = [-0.02, -0.01, 0, 0.01, 0.02].map((d) => inp.wacc + d)
  const cols =
    inp.method === 'gordon'
      ? [-0.01, -0.005, 0, 0.005, 0.01].map((d) => ({ label: pct(inp.g + d), patch: { g: inp.g + d } }))
      : [-2, -1, 0, 1, 2].map((d) => ({ label: mult(inp.exitMult + d), patch: { exitMult: inp.exitMult + d } }))

  return (
    <SandboxFrame title="5-Year Mini-DCF" subtitle={`Revenue base $${BASE_REV} · net debt $${NET_DEBT} · ${SHARES} shares`}>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          <Segmented
            options={[{ value: 'gordon', label: 'Gordon growth' }, { value: 'exit', label: 'Exit multiple' }]}
            value={inp.method}
            onChange={set('method')}
          />
          <Slider label="WACC" value={inp.wacc} min={0.05} max={0.15} step={0.0025} onChange={set('wacc')} display={pct(inp.wacc, 2)} />
          {inp.method === 'gordon' ? (
            <Slider label="Terminal growth rate" value={inp.g} min={0} max={0.05} step={0.0025} onChange={set('g')} display={pct(inp.g, 2)} />
          ) : (
            <Slider label="Exit EV/EBITDA multiple" value={inp.exitMult} min={5} max={18} step={0.5} onChange={set('exitMult')} display={mult(inp.exitMult)} />
          )}
          <Slider label="EBITDA margin" value={inp.margin} min={0.05} max={0.45} step={0.01} onChange={set('margin')} display={pct(inp.margin, 0)} />
          <Slider label="Revenue growth (per yr)" value={inp.growth} min={-0.05} max={0.25} step={0.01} onChange={set('growth')} display={pct(inp.growth, 0)} />
          <Slider label="CapEx (% revenue)" value={inp.capexPct} min={0} max={0.15} step={0.005} onChange={set('capexPct')} display={pct(inp.capexPct)} />
          <Slider label="D&A (% revenue)" value={inp.daPct} min={0} max={0.12} step={0.005} onChange={set('daPct')} display={pct(inp.daPct)} />
          <Slider label="NWC (% of revenue change)" value={inp.nwcPct} min={0} max={0.4} step={0.01} onChange={set('nwcPct')} display={pct(inp.nwcPct, 0)} />
          <Slider label="Tax rate" value={inp.tax} min={0} max={0.4} step={0.01} onChange={set('tax')} display={pct(inp.tax, 0)} />
          <label className="flex items-center gap-2 text-xs text-zinc-400">
            <input type="checkbox" checked={inp.midYear} onChange={(e) => set('midYear')(e.target.checked)} className="accent-sky-500" />
            Mid-year convention
          </label>
        </div>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <Stat label="Implied share price" value={money(r.price, 2)} tone={r.price < 0 ? 'bad' : 'accent'} />
            <Stat label="Enterprise value" value={money(r.ev)} />
            <Stat label="TV as % of EV" value={pct(r.tvShare, 0)} tone={r.tvShare > 0.8 ? 'bad' : 'default'} sub={r.tvShare > 0.8 ? 'heavy reliance on TV' : undefined} />
            {inp.method === 'gordon' ? (
              <Stat label="Implied exit multiple" value={mult(r.impliedMultiple)} sub="sanity check vs comps" />
            ) : (
              <Stat label="Implied perpetual growth" value={pct(r.impliedG, 2)} sub={r.impliedG > 0.04 ? 'too high: > GDP' : 'sanity check'} tone={r.impliedG > 0.04 ? 'bad' : 'default'} />
            )}
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
            <table className="mono w-full text-right text-[12px]">
              <thead className="bg-zinc-900/60 text-[11px] uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-3 py-2 text-left font-sans font-normal">($)</th>
                  {r.years.map((y) => (
                    <th key={y.t} className="px-3 py-2 font-normal">Yr {y.t}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-zinc-400">
                <TR label="Revenue" vals={r.years.map((y) => y.rev)} />
                <TR label="EBITDA" vals={r.years.map((y) => y.ebitda)} />
                <TR label="− D&A" vals={r.years.map((y) => -y.da)} />
                <TR label="EBIT" vals={r.years.map((y) => y.ebit)} />
                <TR label="NOPAT = EBIT × (1 − t)" vals={r.years.map((y) => y.nopat)} />
                <TR label="+ D&A" vals={r.years.map((y) => y.da)} />
                <TR label="− CapEx" vals={r.years.map((y) => -y.capex)} />
                <TR label="− Δ NWC" vals={r.years.map((y) => -y.dnwc)} />
                <TR label="Unlevered FCF" vals={r.years.map((y) => y.ufcf)} strong />
                <TR label="Discount factor" vals={r.years.map((y) => y.df)} digits={3} />
                <TR label="PV of UFCF" vals={r.years.map((y) => y.pv)} strong />
              </tbody>
            </table>
          </div>

          <div className="mono mt-4 space-y-1 rounded-lg border border-zinc-800 p-4 text-[13px] text-zinc-300">
            <Row l="Sum of PV(UFCF)" v={money(r.sumPV)} />
            <Row
              l={inp.method === 'gordon' ? `TV = UFCF₅ × (1+g) ÷ (WACC − g)` : `TV = EBITDA₅ × ${mult(inp.exitMult)}`}
              v={money(r.tv)}
            />
            <Row l={`PV of TV (÷ (1+WACC)^${inp.midYear && inp.method === 'gordon' ? '4.5' : '5'})`} v={money(r.pvTV)} />
            <Row l="Enterprise value" v={money(r.ev)} strong />
            <Row l="− Net debt" v={money(-NET_DEBT)} />
            <Row l="Equity value" v={money(r.equity)} strong />
            <Row l={`÷ ${SHARES} shares = implied price`} v={money(r.price, 2)} strong />
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
            <div className="border-b border-zinc-800 px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-500">
              Sensitivity: share price · WACC (rows) × {inp.method === 'gordon' ? 'terminal growth' : 'exit multiple'} (cols)
            </div>
            <table className="mono w-full text-right text-[12px]">
              <thead className="text-zinc-500">
                <tr>
                  <th className="px-3 py-1.5" />
                  {cols.map((c) => (
                    <th key={c.label} className="px-3 py-1.5 font-normal">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {waccs.map((w, ri) => (
                  <tr key={w}>
                    <td className="px-3 py-1.5 text-zinc-500">{pct(w, 2)}</td>
                    {cols.map((c, ci) => {
                      const p = runDCF({ ...inp, wacc: w, ...c.patch }).price
                      const center = ri === 2 && ci === 2
                      return (
                        <td key={c.label} className={`px-3 py-1.5 ${center ? 'bg-sky-500/15 font-semibold text-sky-200' : p < r.price ? 'text-rose-300/80' : 'text-emerald-300/80'}`}>
                          {Number.isFinite(p) ? money(p, 2) : 'n/a'}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SandboxFrame>
  )
}

function TR({ label, vals, strong, digits = 0 }: { label: string; vals: number[]; strong?: boolean; digits?: number }) {
  return (
    <tr className={strong ? 'border-t border-zinc-800 text-zinc-100' : ''}>
      <td className="px-3 py-1 text-left font-sans">{label}</td>
      {vals.map((v, i) => (
        <td key={i} className="px-3 py-1">{fmt(v, digits)}</td>
      ))}
    </tr>
  )
}

function Row({ l, v, strong }: { l: string; v: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? 'font-semibold text-zinc-50' : ''}`}>
      <span className="font-sans">{l}</span>
      <span>{v}</span>
    </div>
  )
}
