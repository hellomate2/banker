import { useMemo, useState } from 'react'
import { SandboxFrame, Slider, Stat } from '../components/ui'
import { fmt, money, mult, pct } from '../lib/format'

const ENTRY_EBITDA = 100

export function PaperLBOSandbox() {
  const [entryMult, setEntryMult] = useState(10)
  const [leverage, setLeverage] = useState(5)
  const [rate, setRate] = useState(0.08)
  const [growth, setGrowth] = useState(0.05)
  const [exitMult, setExitMult] = useState(10)
  const [years, setYears] = useState(5)
  const [conversion, setConversion] = useState(0.5)
  const [tax, setTax] = useState(0.25)

  const r = useMemo(() => {
    const ev0 = ENTRY_EBITDA * entryMult
    const debt0 = Math.min(ENTRY_EBITDA * leverage, ev0 * 0.95)
    const equity0 = ev0 - debt0
    let debt = debt0
    let cash = 0
    let ebitda = ENTRY_EBITDA
    const rows: { y: number; ebitda: number; interest: number; fcf: number; paydown: number; debt: number; cash: number }[] = []
    for (let y = 1; y <= years; y++) {
      ebitda = ebitda * (1 + growth)
      const interest = debt * rate
      const fcf = ebitda * conversion - interest * (1 - tax)
      const paydown = Math.max(Math.min(fcf, debt), -Infinity)
      debt = debt - paydown
      if (fcf > paydown) cash += fcf - paydown
      rows.push({ y, ebitda, interest, fcf, paydown, debt, cash })
    }
    const evExit = ebitda * exitMult
    const netDebtExit = debt - cash
    const equityExit = evExit - netDebtExit
    const moic = equityExit / equity0
    const irr = moic > 0 ? Math.pow(moic, 1 / years) - 1 : -1
    const fromGrowth = (ebitda - ENTRY_EBITDA) * entryMult
    const fromMultiple = (exitMult - entryMult) * ebitda
    const fromPaydown = debt0 - netDebtExit
    return { ev0, debt0, equity0, rows, evExit, netDebtExit, equityExit, moic, irr, fromGrowth, fromMultiple, fromPaydown, exitEbitda: ebitda }
  }, [entryMult, leverage, rate, growth, exitMult, years, conversion, tax])

  const gain = r.equityExit - r.equity0
  const drivers = [
    { label: 'EBITDA growth', v: r.fromGrowth, color: 'bg-emerald-500/70' },
    { label: 'Debt paydown', v: r.fromPaydown, color: 'bg-sky-500/70' },
    { label: 'Multiple expansion', v: r.fromMultiple, color: 'bg-violet-500/70' },
  ]
  const totalAbs = drivers.reduce((s, d) => s + Math.abs(d.v), 0) || 1

  return (
    <SandboxFrame title="Paper LBO" subtitle={`Entry EBITDA $${ENTRY_EBITDA}m · FCF = EBITDA × conversion − after-tax interest, all of it sweeps debt`}>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          <Slider label="Entry EV/EBITDA" value={entryMult} min={5} max={16} step={0.5} onChange={setEntryMult} display={mult(entryMult)} />
          <Slider label="Leverage (Debt / EBITDA)" value={leverage} min={0} max={8} step={0.25} onChange={setLeverage} display={mult(leverage, 2)} />
          <Slider label="Interest rate" value={rate} min={0.03} max={0.15} step={0.0025} onChange={setRate} display={pct(rate, 2)} />
          <Slider label="EBITDA growth (per yr)" value={growth} min={-0.05} max={0.2} step={0.01} onChange={setGrowth} display={pct(growth, 0)} />
          <Slider label="Exit EV/EBITDA" value={exitMult} min={5} max={16} step={0.5} onChange={setExitMult} display={mult(exitMult)} />
          <Slider label="Holding period (yrs)" value={years} min={3} max={7} step={1} onChange={setYears} display={`${years}`} />
          <Slider label="FCF conversion (pre-interest, % EBITDA)" value={conversion} min={0.2} max={0.8} step={0.05} onChange={setConversion} display={pct(conversion, 0)} />
          <Slider label="Tax rate" value={tax} min={0} max={0.4} step={0.01} onChange={setTax} display={pct(tax, 0)} />
        </div>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <Stat label="Equity check" value={money(r.equity0)} sub={`${pct(r.equity0 / r.ev0, 0)} of ${money(r.ev0)} EV`} />
            <Stat label="Exit equity" value={money(r.equityExit)} />
            <Stat label="MOIC" value={mult(r.moic, 2)} tone={r.moic >= 2 ? 'good' : r.moic < 1 ? 'bad' : 'default'} />
            <Stat label="IRR" value={pct(r.irr, 1)} tone={r.irr >= 0.2 ? 'good' : r.irr < 0.1 ? 'bad' : 'accent'} sub={r.irr >= 0.2 ? 'clears a 20% hurdle' : 'below a 20% hurdle'} />
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
            <table className="mono w-full text-right text-[12px]">
              <thead className="bg-zinc-900/60 text-[11px] uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-3 py-2 text-left font-sans font-normal">($m)</th>
                  <th className="px-3 py-2 font-normal">Entry</th>
                  {r.rows.map((x) => (
                    <th key={x.y} className="px-3 py-2 font-normal">Yr {x.y}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-zinc-400">
                <tr>
                  <td className="px-3 py-1 text-left font-sans">EBITDA</td>
                  <td className="px-3 py-1">{fmt(ENTRY_EBITDA)}</td>
                  {r.rows.map((x) => <td key={x.y} className="px-3 py-1">{fmt(x.ebitda, 1)}</td>)}
                </tr>
                <tr>
                  <td className="px-3 py-1 text-left font-sans">Interest</td>
                  <td className="px-3 py-1" />
                  {r.rows.map((x) => <td key={x.y} className="px-3 py-1 text-rose-300/80">{fmt(-x.interest, 1)}</td>)}
                </tr>
                <tr>
                  <td className="px-3 py-1 text-left font-sans">Free cash flow</td>
                  <td className="px-3 py-1" />
                  {r.rows.map((x) => <td key={x.y} className={`px-3 py-1 ${x.fcf >= 0 ? 'text-emerald-300/80' : 'text-rose-300'}`}>{fmt(x.fcf, 1)}</td>)}
                </tr>
                <tr className="border-t border-zinc-800 text-zinc-100">
                  <td className="px-3 py-1 text-left font-sans">Debt (end of year)</td>
                  <td className="px-3 py-1">{fmt(r.debt0)}</td>
                  {r.rows.map((x) => <td key={x.y} className="px-3 py-1">{fmt(x.debt, 1)}</td>)}
                </tr>
                <tr>
                  <td className="px-3 py-1 text-left font-sans">Excess cash</td>
                  <td className="px-3 py-1">0</td>
                  {r.rows.map((x) => <td key={x.y} className="px-3 py-1">{fmt(x.cash, 1)}</td>)}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mono mt-4 space-y-1 rounded-lg border border-zinc-800 p-4 text-[13px] text-zinc-300">
            <L l={`Exit EV = ${fmt(r.exitEbitda, 1)} × ${mult(exitMult)}`} v={money(r.evExit)} />
            <L l="− Net debt at exit" v={money(-r.netDebtExit)} />
            <L l="Exit equity" v={money(r.equityExit)} strong />
            <L l={`MOIC = ${money(r.equityExit)} ÷ ${money(r.equity0)}`} v={mult(r.moic, 2)} strong />
            <L l={`IRR = MOIC^(1/${years}) − 1`} v={pct(r.irr, 1)} strong />
          </div>

          <div className="mt-4 rounded-lg border border-zinc-800 p-4">
            <div className="mb-3 flex justify-between text-xs uppercase tracking-wider text-zinc-500">
              <span>Where the {money(gain)} equity gain came from</span>
            </div>
            <div className="flex h-5 overflow-hidden rounded bg-zinc-900">
              {drivers.map((d) => (
                <div key={d.label} className={`${d.v >= 0 ? d.color : 'bg-rose-500/70'} transition-all duration-300`} style={{ width: `${(Math.abs(d.v) / totalAbs) * 100}%` }} />
              ))}
            </div>
            <div className="mt-3 grid gap-2 text-[13px] md:grid-cols-3">
              {drivers.map((d) => (
                <div key={d.label} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-sm ${d.v >= 0 ? d.color : 'bg-rose-500/70'}`} />
                  <span className="text-zinc-400">{d.label}</span>
                  <span className={`mono ml-auto ${d.v >= 0 ? 'text-zinc-200' : 'text-rose-400'}`}>{money(d.v)}</span>
                </div>
              ))}
            </div>
          </div>

          <MentalMath />
        </div>
      </div>
    </SandboxFrame>
  )
}

function L({ l, v, strong }: { l: string; v: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? 'font-semibold text-zinc-50' : ''}`}>
      <span className="font-sans">{l}</span>
      <span>{v}</span>
    </div>
  )
}

function MentalMath() {
  const moics = [1.5, 2, 2.5, 3, 4]
  const yrs = [3, 4, 5, 7]
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
      <div className="border-b border-zinc-800 px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-500">Memorize this grid: IRR for a given MOIC and hold period</div>
      <table className="mono w-full text-right text-[12px]">
        <thead className="text-zinc-500">
          <tr>
            <th className="px-3 py-1.5 text-left font-sans font-normal">MOIC</th>
            {yrs.map((y) => (
              <th key={y} className="px-3 py-1.5 font-normal">{y} yrs</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {moics.map((m) => (
            <tr key={m}>
              <td className="px-3 py-1.5 text-left text-zinc-400">{m.toFixed(1)}x</td>
              {yrs.map((y) => {
                const irr = Math.pow(m, 1 / y) - 1
                return (
                  <td key={y} className={`px-3 py-1.5 ${irr >= 0.2 ? 'text-emerald-300' : 'text-zinc-300'}`}>
                    {pct(irr, 0)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-zinc-800 px-3 py-2 text-[12px] text-zinc-500">
        Rule of 72: years to double ≈ 72 ÷ IRR (%). At 15%, about 4.8 years. At 24%, 3 years. So "2x in 5 years" is roughly 15%, "3x in 5 years" roughly 25%.
      </div>
    </div>
  )
}
