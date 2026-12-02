import { useMemo, useState, type ReactNode } from 'react'
import { SandboxFrame, Slider, Stat } from '../components/ui'
import { fmt, money, mult } from '../lib/format'

export function EVBridgeSandbox() {
  const [price, setPrice] = useState(25)
  const [basic, setBasic] = useState(100)
  const [options, setOptions] = useState(10)
  const [strike, setStrike] = useState(15)
  const [rsus, setRsus] = useState(2)
  const [convFace, setConvFace] = useState(200)
  const [convPrice, setConvPrice] = useState(20)
  const [debt, setDebt] = useState(500)
  const [pref, setPref] = useState(100)
  const [nci, setNci] = useState(50)
  const [cash, setCash] = useState(300)
  const [ebitda, setEbitda] = useState(400)

  const c = useMemo(() => {
    const optionsItm = price > strike
    const proceeds = optionsItm ? options * strike : 0
    const buyback = optionsItm ? proceeds / price : 0
    const netOptionShares = optionsItm ? options - buyback : 0
    const convItm = price > convPrice
    const convShares = convItm ? convFace / convPrice : 0
    const diluted = basic + netOptionShares + rsus + convShares
    const equity = diluted * price
    const debtInBridge = debt + (convItm ? 0 : convFace)
    const ev = equity + debtInBridge + pref + nci - cash
    return { optionsItm, proceeds, buyback, netOptionShares, convItm, convShares, diluted, equity, debtInBridge, ev }
  }, [price, basic, options, strike, rsus, convFace, convPrice, debt, pref, nci, cash])

  const bars = [
    { label: 'Diluted equity value', value: c.equity, kind: 'base' as const },
    { label: c.convItm ? 'Debt (convert counted as shares)' : 'Debt (incl. OTM convert)', value: c.debtInBridge, kind: 'add' as const },
    { label: 'Preferred stock', value: pref, kind: 'add' as const },
    { label: 'Noncontrolling interest', value: nci, kind: 'add' as const },
    { label: 'Cash', value: -cash, kind: 'sub' as const },
  ]
  const maxV = Math.max(c.equity + c.debtInBridge + pref + nci, c.ev, 1)
  let running = 0

  return (
    <SandboxFrame title="EV Bridge + Treasury Stock Method" subtitle="Share price drives dilution; dilution drives equity value.">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="space-y-3">
          <Group title="Equity">
            <Slider label="Share price" value={price} min={5} max={50} step={1} onChange={setPrice} display={money(price)} />
            <Slider label="Basic shares (m)" value={basic} min={50} max={200} step={5} onChange={setBasic} display={fmt(basic)} />
          </Group>
          <Group title="Dilutive securities">
            <Slider label="Options outstanding (m)" value={options} min={0} max={30} step={1} onChange={setOptions} display={fmt(options)} />
            <Slider label="Option strike price" value={strike} min={5} max={50} step={1} onChange={setStrike} display={money(strike)} />
            <Slider label="RSUs (m)" value={rsus} min={0} max={10} step={1} onChange={setRsus} display={fmt(rsus)} />
            <Slider label="Convertible bond face ($m)" value={convFace} min={0} max={500} step={25} onChange={setConvFace} display={money(convFace)} />
            <Slider label="Conversion price" value={convPrice} min={5} max={50} step={1} onChange={setConvPrice} display={money(convPrice)} />
          </Group>
          <Group title="Bridge items ($m)">
            <Slider label="Debt (ex-convert)" value={debt} min={0} max={1500} step={50} onChange={setDebt} display={money(debt)} />
            <Slider label="Preferred stock" value={pref} min={0} max={500} step={25} onChange={setPref} display={money(pref)} />
            <Slider label="Noncontrolling interest" value={nci} min={0} max={300} step={25} onChange={setNci} display={money(nci)} />
            <Slider label="Cash" value={cash} min={0} max={3000} step={50} onChange={setCash} display={money(cash)} />
            <Slider label="EBITDA" value={ebitda} min={50} max={1000} step={25} onChange={setEbitda} display={money(ebitda)} />
          </Group>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <Stat label="Diluted shares" value={fmt(c.diluted, 1)} sub={`basic ${fmt(basic)}`} />
            <Stat label="Equity value" value={money(c.equity)} />
            <Stat label="Enterprise value" value={money(c.ev)} tone={c.ev < 0 ? 'bad' : 'accent'} />
            <Stat label="EV / EBITDA" value={mult(c.ev / ebitda)} />
          </div>

          <div className="mt-5 rounded-lg border border-zinc-800 p-4">
            <div className="mb-3 text-xs uppercase tracking-wider text-zinc-500">Treasury stock method</div>
            <div className="mono space-y-1 text-[13px]">
              <Line label="Options in the money?" value={c.optionsItm ? `YES (${money(price)} > ${money(strike)})` : `NO (${money(price)} ≤ ${money(strike)})`} tone={c.optionsItm ? 'good' : 'muted'} />
              {c.optionsItm && (
                <>
                  <Line label="Exercise proceeds = options × strike" value={`${fmt(options)} × ${money(strike)} = ${money(c.proceeds)}`} />
                  <Line label="Shares bought back = proceeds ÷ price" value={`${money(c.proceeds)} ÷ ${money(price)} = ${fmt(c.buyback, 2)}`} />
                  <Line label="Net new shares" value={`${fmt(options)} − ${fmt(c.buyback, 2)} = ${fmt(c.netOptionShares, 2)}`} tone="good" />
                </>
              )}
              <Line label="RSUs (no strike, all count)" value={`+${fmt(rsus)}`} />
              <Line
                label="Convertible in the money?"
                value={c.convItm ? `YES → +${fmt(c.convShares, 1)} shares, remove from debt` : `NO → stays as ${money(convFace)} debt`}
                tone={c.convItm ? 'good' : 'muted'}
              />
              <Line label="Diluted shares" value={`${fmt(c.diluted, 2)}`} tone="strong" />
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-zinc-800 p-4">
            <div className="mb-3 text-xs uppercase tracking-wider text-zinc-500">Equity value → enterprise value</div>
            <div className="space-y-2">
              {bars.map((b) => {
                const start = b.kind === 'sub' ? running + b.value : running
                const width = Math.abs(b.value)
                running += b.value
                return (
                  <BarRow
                    key={b.label}
                    label={b.label}
                    value={b.value}
                    left={(Math.max(start, 0) / maxV) * 100}
                    width={(width / maxV) * 100}
                    color={b.kind === 'base' ? 'bg-sky-500/70' : b.kind === 'add' ? 'bg-emerald-500/60' : 'bg-rose-500/60'}
                  />
                )
              })}
              <BarRow label="Enterprise value" value={c.ev} left={0} width={(Math.max(c.ev, 0) / maxV) * 100} color="bg-zinc-100" strong />
            </div>
            {c.ev < 0 && (
              <p className="mt-3 text-sm text-rose-300">
                Negative EV: the company holds more cash than its equity + debt are worth. The market is saying the operating business is worth less than nothing
                (often expected cash burn, or cash that is trapped or about to be spent).
              </p>
            )}
          </div>
        </div>
      </div>
    </SandboxFrame>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3 rounded-lg border border-zinc-800 p-3">
      <div className="text-[11px] uppercase tracking-wider text-zinc-500">{title}</div>
      {children}
    </div>
  )
}

function Line({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'muted' | 'strong' }) {
  const c = tone === 'good' ? 'text-emerald-400' : tone === 'muted' ? 'text-zinc-500' : tone === 'strong' ? 'text-zinc-50 font-semibold' : 'text-zinc-300'
  return (
    <div className="flex flex-wrap justify-between gap-2">
      <span className="font-sans text-zinc-400">{label}</span>
      <span className={c}>{value}</span>
    </div>
  )
}

function BarRow({ label, value, left, width, color, strong }: { label: string; value: number; left: number; width: number; color: string; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[170px_1fr_80px] items-center gap-3 text-[13px]">
      <span className={strong ? 'font-semibold text-zinc-100' : 'text-zinc-400'}>{label}</span>
      <div className="relative h-4 rounded bg-zinc-900">
        <div className={`absolute top-0 h-4 rounded ${color} transition-all duration-300`} style={{ left: `${left}%`, width: `${Math.max(width, 0.3)}%` }} />
      </div>
      <span className={`mono text-right ${value < 0 ? 'text-rose-400' : strong ? 'text-zinc-50' : 'text-zinc-300'}`}>{money(value)}</span>
    </div>
  )
}
