import { useMemo, useState } from 'react'
import { SandboxFrame, Slider } from '../components/ui'
import { money, mult, pct } from '../lib/format'

const EBITDA = 200
const NET_DEBT = 400
const SHARES = 100
const CURRENT = 16

const toPrice = (ev: number) => (ev - NET_DEBT) / SHARES

export function FootballFieldSandbox() {
  const [compsLo, setCompsLo] = useState(7)
  const [compsHi, setCompsHi] = useState(9)
  const [premium, setPremium] = useState(0.3)
  const [waccLo, setWaccLo] = useState(0.08)
  const [waccHi, setWaccHi] = useState(0.1)
  const [offer, setOffer] = useState(20)

  const bars = useMemo(() => {
    // Precedents: comps multiples plus a control premium baked into what buyers actually paid.
    const precLo = compsLo * (1 + premium * 0.8)
    const precHi = compsHi * (1 + premium * 0.8)
    // DCF: next-year UFCF = 50% of EBITDA, perpetual growth 2-3%.
    const fcf = EBITDA * 0.5
    const dcfA = toPrice((fcf * 1.03) / (waccLo - 0.03))
    const dcfB = toPrice((fcf * 1.02) / (waccHi - 0.02))
    return [
      { label: '52-week trading range', lo: 12, hi: 19, note: 'what the market has paid recently', color: 'bg-zinc-500/60' },
      { label: 'Trading comps', lo: toPrice(EBITDA * compsLo), hi: toPrice(EBITDA * compsHi), note: `${mult(compsLo)} to ${mult(compsHi)} EV/EBITDA`, color: 'bg-sky-500/60' },
      {
        label: 'Precedent transactions',
        lo: toPrice(EBITDA * precLo),
        hi: toPrice(EBITDA * precHi),
        note: `${mult(precLo)} to ${mult(precHi)} (includes control premium)`,
        color: 'bg-violet-500/60',
      },
      { label: 'DCF', lo: Math.min(dcfA, dcfB), hi: Math.max(dcfA, dcfB), note: `WACC ${pct(waccLo, 0)} to ${pct(waccHi, 0)}, g 2% to 3%`, color: 'bg-emerald-500/60' },
    ]
  }, [compsLo, compsHi, premium, waccLo, waccHi])

  const axisMax = Math.ceil((Math.max(offer, CURRENT, ...bars.map((b) => b.hi)) * 1.12) / 5) * 5
  const x = (v: number) => `${(Math.max(v, 0) / axisMax) * 100}%`
  const step = axisMax > 40 ? 10 : 5
  const ticks = Array.from({ length: Math.floor(axisMax / step) + 1 }, (_, i) => i * step)

  return (
    <SandboxFrame title="Football Field" subtitle={`EBITDA $${EBITDA} · net debt $${NET_DEBT} · ${SHARES} shares · stock at $${CURRENT}`}>
      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <Slider label="Comps EV/EBITDA low" value={compsLo} min={4} max={compsHi} step={0.5} onChange={setCompsLo} display={mult(compsLo)} />
        <Slider label="Comps EV/EBITDA high" value={compsHi} min={compsLo} max={16} step={0.5} onChange={setCompsHi} display={mult(compsHi)} />
        <Slider label="Control premium paid in precedents" value={premium} min={0} max={0.6} step={0.05} onChange={setPremium} display={pct(premium, 0)} />
        <Slider label="DCF WACC low" value={waccLo} min={0.06} max={waccHi} step={0.005} onChange={setWaccLo} display={pct(waccLo)} />
        <Slider label="DCF WACC high" value={waccHi} min={waccLo} max={0.14} step={0.005} onChange={setWaccHi} display={pct(waccHi)} />
        <Slider label="Proposed offer price" value={offer} min={5} max={40} step={0.5} onChange={setOffer} display={money(offer, 2)} />
      </div>

      <div className="relative rounded-lg border border-zinc-800 p-4 pb-8">
        <div className="space-y-4">
          {bars.map((b) => (
            <div key={b.label} className="grid grid-cols-[150px_1fr] items-center gap-3">
              <div>
                <div className="text-[13px] text-zinc-200">{b.label}</div>
                <div className="text-[11px] text-zinc-500">{b.note}</div>
              </div>
              <div className="relative h-7">
                <div
                  className={`absolute top-0 flex h-7 items-center justify-between rounded px-1.5 ${b.color} transition-all duration-300`}
                  style={{ left: x(b.lo), width: `calc(${x(b.hi)} - ${x(b.lo)})` }}
                >
                  <span className="mono -ml-12 w-10 text-right text-[11px] text-zinc-300">{money(b.lo, 0)}</span>
                  <span className="mono -mr-12 w-10 text-[11px] text-zinc-300">{money(b.hi, 0)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-4 left-[calc(150px+12px+1rem)] right-4">
          <div className="absolute inset-y-0 w-px bg-zinc-400" style={{ left: x(CURRENT) }}>
            <span className="mono absolute -bottom-6 -translate-x-1/2 whitespace-nowrap text-[10px] text-zinc-400">now {money(CURRENT)}</span>
          </div>
          <div className="absolute inset-y-0 w-0.5 bg-amber-400" style={{ left: x(offer) }}>
            <span className="mono absolute -top-4 -translate-x-1/2 whitespace-nowrap text-[10px] text-amber-300">offer {money(offer, 2)}</span>
          </div>
          {ticks.map((t) => (
            <span key={t} className="mono absolute -bottom-6 -translate-x-1/2 text-[10px] text-zinc-600" style={{ left: x(t) }}>
              {t > 0 && Math.abs(t - CURRENT) > axisMax * 0.06 ? `$${t.toFixed(0)}` : ''}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-zinc-400">
        Offer premium to current price: <span className="mono text-amber-300">{pct(offer / CURRENT - 1, 0)}</span>. A board wants the offer line sitting at or above
        the middle of the precedents and DCF bars. Notice how precedents sit to the right of comps whenever buyers paid a premium for control.
      </p>
    </SandboxFrame>
  )
}
