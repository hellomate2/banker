import { useMemo, useState } from 'react'
import { SandboxFrame, Slider, Stat } from '../components/ui'
import { money, mult, pct } from '../lib/format'

const BUYER_NI = 100
const BUYER_SHARES = 100

export function AccretionDilutionSandbox() {
  const [buyerPE, setBuyerPE] = useState(20)
  const [targetNI, setTargetNI] = useState(20)
  const [purchasePE, setPurchasePE] = useState(15)
  const [stockPct, setStockPct] = useState(0.5)
  const [cashShareOfRest, setCashShareOfRest] = useState(0.5)
  const [cashRate, setCashRate] = useState(0.04)
  const [debtRate, setDebtRate] = useState(0.07)
  const [tax, setTax] = useState(0.25)
  const [synergies, setSynergies] = useState(0)

  const c = useMemo(() => {
    const eps0 = BUYER_NI / BUYER_SHARES
    const buyerPrice = buyerPE * eps0
    const price = targetNI * purchasePE
    const stock = price * stockPct
    const cash = price * (1 - stockPct) * cashShareOfRest
    const debt = price * (1 - stockPct) * (1 - cashShareOfRest)
    const newShares = stock / buyerPrice
    const forgone = cash * cashRate * (1 - tax)
    const interest = debt * debtRate * (1 - tax)
    const synAfterTax = synergies * (1 - tax)
    const pfNI = BUYER_NI + targetNI - forgone - interest + synAfterTax
    const pfShares = BUYER_SHARES + newShares
    const pfEPS = pfNI / pfShares
    const accretion = pfEPS / eps0 - 1

    const costStock = 1 / buyerPE
    const costCash = cashRate * (1 - tax)
    const costDebt = debtRate * (1 - tax)
    const weighted = stockPct * costStock + (1 - stockPct) * (cashShareOfRest * costCash + (1 - cashShareOfRest) * costDebt)
    const targetYield = 1 / purchasePE
    const noSynNI = pfNI - synAfterTax
    const breakEvenSyn = Math.max(0, (eps0 * pfShares - noSynNI) / (1 - tax))
    return { eps0, buyerPrice, price, stock, cash, debt, newShares, forgone, interest, synAfterTax, pfNI, pfShares, pfEPS, accretion, costStock, costCash, costDebt, weighted, targetYield, breakEvenSyn }
  }, [buyerPE, targetNI, purchasePE, stockPct, cashShareOfRest, cashRate, debtRate, tax, synergies])

  const accretive = c.accretion > 1e-9
  const dilutive = c.accretion < -1e-9
  const maxCost = Math.max(c.costStock, c.costCash, c.costDebt, c.targetYield, c.weighted) * 1.15

  return (
    <SandboxFrame title="Accretion / Dilution" subtitle={`Buyer: $${BUYER_NI} net income, ${BUYER_SHARES} shares, EPS $1.00`}>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          <Slider label="Buyer P/E" value={buyerPE} min={5} max={40} step={1} onChange={setBuyerPE} display={mult(buyerPE, 0)} />
          <Slider label="Target net income" value={targetNI} min={5} max={60} step={1} onChange={setTargetNI} display={money(targetNI)} />
          <Slider label="Purchase P/E (incl. premium)" value={purchasePE} min={5} max={40} step={1} onChange={setPurchasePE} display={mult(purchasePE, 0)} />
          <Slider label="% paid in stock" value={stockPct} min={0} max={1} step={0.05} onChange={setStockPct} display={pct(stockPct, 0)} />
          <Slider
            label="Of the rest: % cash on hand (vs. new debt)"
            value={cashShareOfRest}
            min={0}
            max={1}
            step={0.05}
            onChange={setCashShareOfRest}
            display={pct(cashShareOfRest, 0)}
          />
          <Slider label="Interest earned on cash" value={cashRate} min={0} max={0.08} step={0.0025} onChange={setCashRate} display={pct(cashRate, 2)} />
          <Slider label="Interest rate on new debt" value={debtRate} min={0.02} max={0.14} step={0.0025} onChange={setDebtRate} display={pct(debtRate, 2)} />
          <Slider label="Tax rate" value={tax} min={0} max={0.4} step={0.01} onChange={setTax} display={pct(tax, 0)} />
          <Slider label="Pre-tax synergies" value={synergies} min={0} max={30} step={1} onChange={setSynergies} display={money(synergies)} />
        </div>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <Stat label="Standalone EPS" value={money(c.eps0, 3)} />
            <Stat label="Pro forma EPS" value={money(c.pfEPS, 3)} tone={accretive ? 'good' : dilutive ? 'bad' : 'default'} />
            <Stat label={accretive ? 'Accretive' : dilutive ? 'Dilutive' : 'Neutral'} value={`${c.accretion >= 0 ? '+' : ''}${pct(c.accretion, 1)}`} tone={accretive ? 'good' : dilutive ? 'bad' : 'default'} />
            <Stat label="Break-even synergies" value={money(c.breakEvenSyn, 1)} sub="pre-tax" />
          </div>

          <div className="mono mt-4 space-y-1 rounded-lg border border-zinc-800 p-4 text-[13px] text-zinc-300">
            <R l={`Purchase price = ${money(targetNI)} × ${mult(purchasePE, 0)}`} v={money(c.price)} strong />
            <R l={`Stock (${pct(stockPct, 0)}) ÷ buyer price ${money(c.buyerPrice)} = new shares`} v={`${money(c.stock)} → ${c.newShares.toFixed(2)} sh`} />
            <R l="Cash used" v={money(c.cash)} />
            <R l="New debt raised" v={money(c.debt)} />
            <div className="my-2 border-t border-zinc-800" />
            <R l="Buyer net income" v={money(BUYER_NI, 1)} />
            <R l="+ Target net income" v={money(targetNI, 1)} good />
            <R l="− Forgone interest on cash (after tax)" v={money(-c.forgone, 2)} bad />
            <R l="− Interest on new debt (after tax)" v={money(-c.interest, 2)} bad />
            <R l="+ Synergies (after tax)" v={money(c.synAfterTax, 2)} good />
            <R l="Pro forma net income" v={money(c.pfNI, 2)} strong />
            <R l={`÷ Pro forma shares (${BUYER_SHARES} + ${c.newShares.toFixed(2)})`} v={c.pfShares.toFixed(2)} />
            <R l="Pro forma EPS" v={money(c.pfEPS, 3)} strong />
          </div>

          <div className="mt-4 rounded-lg border border-zinc-800 p-4">
            <div className="mb-3 text-xs uppercase tracking-wider text-zinc-500">The shortcut: cost of each currency vs. what you're buying</div>
            <div className="space-y-2 text-[13px]">
              <Bar label="Cost of stock = 1 ÷ buyer P/E" v={c.costStock} max={maxCost} color="bg-violet-500/60" />
              <Bar label="Cost of cash = rate × (1 − t)" v={c.costCash} max={maxCost} color="bg-sky-500/60" />
              <Bar label="Cost of debt = rate × (1 − t)" v={c.costDebt} max={maxCost} color="bg-amber-500/60" />
              <Bar label="Weighted cost of acquisition" v={c.weighted} max={maxCost} color="bg-zinc-200" strong />
              <Bar label="Target earnings yield = 1 ÷ purchase P/E" v={c.targetYield} max={maxCost} color="bg-emerald-500/70" strong />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {c.targetYield > c.weighted + 1e-9
                ? 'Target yield beats the weighted cost, so the deal is accretive before synergies.'
                : c.targetYield < c.weighted - 1e-9
                  ? 'Weighted cost beats the target yield, so the deal is dilutive before synergies.'
                  : 'Target yield equals the weighted cost: break-even before synergies.'}{' '}
              (This ignores fees and new D&A from the purchase price allocation, which is exactly where the shortcut breaks in real models.)
            </p>
          </div>
        </div>
      </div>
    </SandboxFrame>
  )
}

function R({ l, v, strong, good, bad }: { l: string; v: string; strong?: boolean; good?: boolean; bad?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? 'font-semibold text-zinc-50' : ''}`}>
      <span className="font-sans">{l}</span>
      <span className={good ? 'text-emerald-400' : bad ? 'text-rose-400' : ''}>{v}</span>
    </div>
  )
}

function Bar({ label, v, max, color, strong }: { label: string; v: number; max: number; color: string; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[230px_1fr_60px] items-center gap-3">
      <span className={strong ? 'text-zinc-100' : 'text-zinc-400'}>{label}</span>
      <div className="h-3 rounded bg-zinc-900">
        <div className={`h-3 rounded ${color} transition-all duration-300`} style={{ width: `${(v / max) * 100}%` }} />
      </div>
      <span className="mono text-right text-zinc-300">{pct(v, 2)}</span>
    </div>
  )
}
