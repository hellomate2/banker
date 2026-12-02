import { useMemo, useState } from 'react'
import { SandboxFrame, Slider } from '../components/ui'
import { fmt, signed } from '../lib/format'

// Every transaction is expressed as a handful of primitive drivers. The engine
// pushes those drivers through IS -> CFS -> BS mechanically, so the balance
// sheet balances by construction (exactly like a real model).
interface Drivers {
  revenue?: number // recognized revenue
  cogs?: number // cash-type cost of goods sold
  writedown?: number // non-cash inventory write-down (expense)
  sga?: number // cash operating expense
  sbc?: number // stock-based comp (non-cash opex)
  da?: number // depreciation & amortization
  interestCash?: number
  interestPik?: number
  arIncrease?: number // accounts receivable up
  inventoryPurchase?: number // inventory bought (working-capital outflow)
  defRevChange?: number // deferred revenue up (+) or recognized (-)
  capex?: number
  debtIssued?: number
  debtRepaid?: number
  equityIssued?: number
}

interface Txn {
  id: string
  label: string
  build: (x: number) => Drivers
  explain: (x: number, t: number) => string[]
}

const r = (n: number) => Math.round(n * 100) / 100

const TXNS: Txn[] = [
  {
    id: 'da',
    label: 'D&A increases',
    build: (x) => ({ da: x }),
    explain: (x, t) => [
      `IS: D&A up ${x}, so pre-tax income falls ${x}. At a ${t * 100}% tax rate, taxes fall ${r(x * t)}, so net income falls ${r(x * (1 - t))}.`,
      `CFS: net income is down ${r(x * (1 - t))}, but D&A is non-cash, so you add back ${x}. Cash from ops rises ${r(x * t)}. That is the tax shield.`,
      `BS: cash up ${r(x * t)}, PP&E down ${x}, so assets fall ${r(x * (1 - t))}. Retained earnings fall ${r(x * (1 - t))}. Balanced.`,
    ],
  },
  {
    id: 'inv-cash',
    label: 'Buy inventory with cash',
    build: (x) => ({ inventoryPurchase: x }),
    explain: (x) => [
      `IS: nothing. You haven't sold anything, so there is no revenue or expense yet.`,
      `CFS: inventory (an asset) went up ${x}, which shows up as a ${x} outflow in working capital.`,
      `BS: inventory up ${x}, cash down ${x}. Assets are unchanged in total. Balanced.`,
    ],
  },
  {
    id: 'inv-debt',
    label: 'Buy inventory with debt',
    build: (x) => ({ inventoryPurchase: x, debtIssued: x }),
    explain: (x) => [
      `IS: nothing yet (no sale, and we're ignoring interest until next period).`,
      `CFS: working capital outflow of ${x} for the inventory, debt issuance inflow of ${x} in financing. Net change in cash: zero.`,
      `BS: inventory up ${x} on the asset side, debt up ${x} on the liability side. Balanced.`,
    ],
  },
  {
    id: 'writedown',
    label: 'Inventory write-down',
    build: (x) => ({ writedown: x }),
    explain: (x, t) => [
      `IS: write-down is an expense of ${x}. Pre-tax income falls ${x}, net income falls ${r(x * (1 - t))}.`,
      `CFS: start with net income down ${r(x * (1 - t))}, add back the ${x} write-down because no cash left the building. Cash up ${r(x * t)} (lower taxes).`,
      `BS: inventory down ${x}, cash up ${r(x * t)}, so assets down ${r(x * (1 - t))}. Retained earnings down ${r(x * (1 - t))}. Balanced.`,
    ],
  },
  {
    id: 'debt-issue',
    label: 'Issue debt',
    build: (x) => ({ debtIssued: x }),
    explain: (x) => [
      `IS: nothing. Borrowing money is not revenue.`,
      `CFS: financing inflow of ${x}.`,
      `BS: cash up ${x}, debt up ${x}. Balanced.`,
    ],
  },
  {
    id: 'debt-repay',
    label: 'Repay debt principal',
    build: (x) => ({ debtRepaid: x }),
    explain: (x) => [
      `IS: nothing. Principal repayment is not an expense (only interest is).`,
      `CFS: financing outflow of ${x}.`,
      `BS: cash down ${x}, debt down ${x}. Balanced.`,
    ],
  },
  {
    id: 'interest-cash',
    label: 'Pay cash interest',
    build: (x) => ({ interestCash: x }),
    explain: (x, t) => [
      `IS: interest expense up ${x}, pre-tax down ${x}, net income down ${r(x * (1 - t))}.`,
      `CFS: net income down ${r(x * (1 - t))}, nothing to add back because the interest was paid in cash. Cash down ${r(x * (1 - t))}.`,
      `BS: cash down ${r(x * (1 - t))}, retained earnings down ${r(x * (1 - t))}. Balanced.`,
    ],
  },
  {
    id: 'pik',
    label: 'PIK interest accrues',
    build: (x) => ({ interestPik: x }),
    explain: (x, t) => [
      `IS: interest expense up ${x}, net income down ${r(x * (1 - t))}.`,
      `CFS: add back the ${x} of PIK interest because it was paid "in kind" (added to the loan), not in cash. Cash up ${r(x * t)} from the tax savings.`,
      `BS: cash up ${r(x * t)}. Debt up ${x} because the interest got added to principal. Retained earnings down ${r(x * (1 - t))}. Liabilities + equity up ${r(x * t)}. Balanced.`,
    ],
  },
  {
    id: 'defrev-collect',
    label: 'Customer prepays (deferred revenue)',
    build: (x) => ({ defRevChange: x }),
    explain: (x) => [
      `IS: nothing. You haven't delivered the product, so you can't recognize revenue.`,
      `CFS: deferred revenue (a liability) went up ${x}, which is a ${x} cash inflow in working capital.`,
      `BS: cash up ${x}, deferred revenue up ${x}. You owe the customer a product. Balanced.`,
    ],
  },
  {
    id: 'defrev-recognize',
    label: 'Deliver prepaid product (recognize deferred rev.)',
    build: (x) => ({ revenue: x, defRevChange: -x }),
    explain: (x, t) => [
      `IS: revenue up ${x}, pre-tax up ${x}, net income up ${r(x * (1 - t))}. (Assume no cost, to isolate the effect.)`,
      `CFS: net income up ${r(x * (1 - t))}, but deferred revenue fell ${x}, a ${x} working-capital outflow, because the cash came in last period. Net: cash down ${r(x * t)} (you pay tax now on cash you already had).`,
      `BS: cash down ${r(x * t)}. Deferred revenue down ${x}. Retained earnings up ${r(x * (1 - t))}. Liabilities + equity down ${r(x * t)}. Balanced.`,
    ],
  },
  {
    id: 'credit-sale',
    label: 'Sell on credit (accounts receivable)',
    build: (x) => ({ revenue: x, arIncrease: x }),
    explain: (x, t) => [
      `IS: revenue up ${x}, net income up ${r(x * (1 - t))}.`,
      `CFS: net income up ${r(x * (1 - t))}, but AR rose ${x} (you haven't been paid), a ${x} outflow. Cash down ${r(x * t)} (you owe tax on income you haven't collected).`,
      `BS: AR up ${x}, cash down ${r(x * t)}, so assets up ${r(x * (1 - t))}. Retained earnings up ${r(x * (1 - t))}. Balanced.`,
    ],
  },
  {
    id: 'sbc',
    label: 'Stock-based compensation',
    build: (x) => ({ sbc: x }),
    explain: (x, t) => [
      `IS: SBC is an operating expense of ${x}. Net income down ${r(x * (1 - t))}.`,
      `CFS: add back the ${x} of SBC because you paid employees in shares, not cash. Cash up ${r(x * t)} (assuming it is tax-deductible).`,
      `BS: cash up ${r(x * t)}. Common stock / APIC up ${x} (new shares), retained earnings down ${r(x * (1 - t))}. Equity up ${r(x * t)}. Balanced.`,
    ],
  },
  {
    id: 'capex',
    label: 'Buy equipment (CapEx)',
    build: (x) => ({ capex: x }),
    explain: (x) => [
      `IS: nothing today. The cost hits the IS gradually through depreciation in future years.`,
      `CFS: investing outflow of ${x}.`,
      `BS: PP&E up ${x}, cash down ${x}. Balanced.`,
    ],
  },
  {
    id: 'equity',
    label: 'Issue new shares for cash',
    build: (x) => ({ equityIssued: x }),
    explain: (x) => [
      `IS: nothing.`,
      `CFS: financing inflow of ${x}.`,
      `BS: cash up ${x}, common stock / APIC up ${x}. Balanced.`,
    ],
  },
]

// Base company (one year). Balance sheet balances: 800 = 350 + 450.
const BASE = {
  revenue: 1000,
  cogs: 600,
  writedown: 0,
  sga: 150,
  sbc: 0,
  da: 50,
  interestCash: 20,
  interestPik: 0,
  arIncrease: 10,
  inventoryPurchase: 10,
  defRevChange: 5,
  capex: 60,
  debtIssued: 0,
  debtRepaid: 50,
  equityIssued: 0,
  bs: { cash: 100, ar: 80, inventory: 120, ppe: 500, debt: 300, defRev: 50, commonStock: 200, retained: 250 },
}

function compute(d: Required<Drivers>, t: number) {
  const ebit = d.revenue - d.cogs - d.writedown - d.sga - d.sbc - d.da
  const pretax = ebit - d.interestCash - d.interestPik
  const tax = pretax * t
  const ni = pretax - tax
  const cfo = ni + d.da + d.sbc + d.writedown + d.interestPik - d.arIncrease - d.inventoryPurchase + d.defRevChange
  const cfi = -d.capex
  const cff = d.debtIssued - d.debtRepaid + d.equityIssued
  const netCash = cfo + cfi + cff
  return { ebit, pretax, tax, ni, cfo, cfi, cff, netCash }
}

type Row = { key: string; label: string; before: number; delta: number; bold?: boolean; indent?: boolean; invert?: boolean }

const zero: Required<Drivers> = {
  revenue: 0, cogs: 0, writedown: 0, sga: 0, sbc: 0, da: 0, interestCash: 0, interestPik: 0, arIncrease: 0,
  inventoryPurchase: 0, defRevChange: 0, capex: 0, debtIssued: 0, debtRepaid: 0, equityIssued: 0,
}

export function ThreeStatementSandbox() {
  const [txnId, setTxnId] = useState('da')
  const [amount, setAmount] = useState(10)
  const [taxRate, setTaxRate] = useState(0.2)
  const txn = TXNS.find((x) => x.id === txnId)!

  const { is, cfs, bs, check } = useMemo(() => {
    const d = { ...zero, ...txn.build(amount) }
    const base = { ...zero, ...BASE }
    const b = compute(base, taxRate)
    const dd = compute(d, taxRate)

    const is: Row[] = [
      { key: 'rev', label: 'Revenue', before: base.revenue, delta: d.revenue },
      { key: 'cogs', label: 'COGS', before: -base.cogs, delta: -d.cogs, indent: true },
      { key: 'wd', label: 'Inventory write-down', before: -base.writedown, delta: -d.writedown, indent: true },
      { key: 'sga', label: 'SG&A (incl. SBC)', before: -(base.sga + base.sbc), delta: -(d.sga + d.sbc), indent: true },
      { key: 'da', label: 'D&A', before: -base.da, delta: -d.da, indent: true },
      { key: 'ebit', label: 'Operating income (EBIT)', before: b.ebit, delta: dd.ebit, bold: true },
      { key: 'int', label: 'Interest expense (cash + PIK)', before: -(base.interestCash + base.interestPik), delta: -(d.interestCash + d.interestPik), indent: true },
      { key: 'pt', label: 'Pre-tax income', before: b.pretax, delta: dd.pretax, bold: true },
      { key: 'tax', label: `Taxes @ ${Math.round(taxRate * 100)}%`, before: -b.tax, delta: -dd.tax, indent: true },
      { key: 'ni', label: 'Net income', before: b.ni, delta: dd.ni, bold: true },
    ]
    const cfs: Row[] = [
      { key: 'ni', label: 'Net income', before: b.ni, delta: dd.ni },
      { key: 'da', label: '+ D&A', before: base.da, delta: d.da, indent: true },
      { key: 'sbc', label: '+ Stock-based comp', before: base.sbc, delta: d.sbc, indent: true },
      { key: 'wd', label: '+ Write-downs', before: base.writedown, delta: d.writedown, indent: true },
      { key: 'pik', label: '+ PIK interest', before: base.interestPik, delta: d.interestPik, indent: true },
      { key: 'ar', label: '(Inc.) / dec. in AR', before: -base.arIncrease, delta: -d.arIncrease, indent: true },
      { key: 'inv', label: '(Inc.) / dec. in inventory', before: -base.inventoryPurchase, delta: -d.inventoryPurchase, indent: true },
      { key: 'dr', label: 'Inc. / (dec.) in deferred rev.', before: base.defRevChange, delta: d.defRevChange, indent: true },
      { key: 'cfo', label: 'Cash from operations', before: b.cfo, delta: dd.cfo, bold: true },
      { key: 'capex', label: 'CapEx', before: -base.capex, delta: -d.capex, indent: true },
      { key: 'cfi', label: 'Cash from investing', before: b.cfi, delta: dd.cfi, bold: true },
      { key: 'debt', label: 'Debt issued / (repaid)', before: base.debtIssued - base.debtRepaid, delta: d.debtIssued - d.debtRepaid, indent: true },
      { key: 'eq', label: 'Equity issued', before: base.equityIssued, delta: d.equityIssued, indent: true },
      { key: 'cff', label: 'Cash from financing', before: b.cff, delta: dd.cff, bold: true },
      { key: 'net', label: 'Net change in cash', before: b.netCash, delta: dd.netCash, bold: true },
    ]

    const B = BASE.bs
    const dBS = {
      cash: dd.netCash,
      ar: d.arIncrease,
      inventory: d.inventoryPurchase - d.writedown,
      ppe: d.capex - d.da,
      debt: d.debtIssued - d.debtRepaid + d.interestPik,
      defRev: d.defRevChange,
      commonStock: d.sbc + d.equityIssued,
      retained: dd.ni,
    }
    const ta0 = B.cash + B.ar + B.inventory + B.ppe
    const dta = dBS.cash + dBS.ar + dBS.inventory + dBS.ppe
    const tl0 = B.debt + B.defRev
    const dtl = dBS.debt + dBS.defRev
    const te0 = B.commonStock + B.retained
    const dte = dBS.commonStock + dBS.retained
    const bs: Row[] = [
      { key: 'cash', label: 'Cash', before: B.cash, delta: dBS.cash, indent: true },
      { key: 'ar', label: 'Accounts receivable', before: B.ar, delta: dBS.ar, indent: true },
      { key: 'inv', label: 'Inventory', before: B.inventory, delta: dBS.inventory, indent: true },
      { key: 'ppe', label: 'PP&E (net)', before: B.ppe, delta: dBS.ppe, indent: true },
      { key: 'ta', label: 'Total assets', before: ta0, delta: dta, bold: true },
      { key: 'debt', label: 'Debt', before: B.debt, delta: dBS.debt, indent: true },
      { key: 'dr', label: 'Deferred revenue', before: B.defRev, delta: dBS.defRev, indent: true },
      { key: 'tl', label: 'Total liabilities', before: tl0, delta: dtl, bold: true },
      { key: 'cs', label: 'Common stock / APIC', before: B.commonStock, delta: dBS.commonStock, indent: true },
      { key: 're', label: 'Retained earnings', before: B.retained, delta: dBS.retained, indent: true },
      { key: 'te', label: 'Total equity', before: te0, delta: dte, bold: true },
      { key: 'tle', label: 'Total liabilities + equity', before: tl0 + te0, delta: dtl + dte, bold: true },
    ]
    return { is, cfs, bs, check: { assets: ta0 + dta, le: tl0 + te0 + dtl + dte } }
  }, [txn, amount, taxRate])

  const balanced = Math.abs(check.assets - check.le) < 1e-6
  const flashKey = `${txnId}-${amount}-${taxRate}`

  return (
    <SandboxFrame title="3-Statement Transaction Simulator" subtitle="Pick a transaction. Watch it flow IS → CFS → BS.">
      <div className="mb-4 flex flex-wrap gap-1.5">
        {TXNS.map((x) => (
          <button
            key={x.id}
            onClick={() => setTxnId(x.id)}
            className={`rounded-md px-2.5 py-1 text-xs ring-1 ${txnId === x.id ? 'bg-sky-500/15 text-sky-200 ring-sky-500/50' : 'text-zinc-400 ring-zinc-800 hover:text-zinc-200'}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="mb-5 grid gap-4 md:grid-cols-2">
        <Slider label="Transaction size ($)" value={amount} min={0} max={100} step={5} onChange={setAmount} display={`$${amount}`} />
        <Slider label="Tax rate" value={taxRate} min={0} max={0.4} step={0.05} onChange={setTaxRate} display={`${Math.round(taxRate * 100)}%`} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Statement title="Income statement" rows={is} flashKey={flashKey} />
        <Statement title="Cash flow statement" rows={cfs} flashKey={flashKey} />
        <Statement title="Balance sheet" rows={bs} flashKey={flashKey} />
      </div>

      <div
        className={`mono mt-4 rounded-lg px-4 py-2 text-sm ring-1 ${
          balanced ? 'bg-emerald-500/5 text-emerald-300 ring-emerald-500/30' : 'bg-rose-500/10 text-rose-300 ring-rose-500/40'
        }`}
      >
        {balanced ? 'BALANCED' : 'OUT OF BALANCE'} · Assets {fmt(check.assets, 1)} = Liabilities + Equity {fmt(check.le, 1)}
      </div>

      <div className="mt-4 space-y-2 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
        <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">Walk it like an interviewer wants</div>
        {txn.explain(amount, taxRate).map((line, i) => (
          <p key={i} className="text-sm leading-relaxed text-zinc-300">
            {line}
          </p>
        ))}
      </div>
    </SandboxFrame>
  )
}

function Statement({ title, rows, flashKey }: { title: string; rows: Row[]; flashKey: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800">
      <div className="flex border-b border-zinc-800 bg-zinc-900/60 px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-500">
        <span className="flex-1">{title}</span>
        <span className="w-12 text-right">Before</span>
        <span className="w-12 text-right">Δ</span>
        <span className="w-12 text-right">After</span>
      </div>
      <div className="mono text-[12px]">
        {rows.map((row) => {
          const moved = Math.abs(row.delta) > 1e-9
          return (
            <div
              key={`${row.key}-${moved ? flashKey : 'still'}`}
              className={`flex items-center px-3 py-1 ${row.bold ? 'border-t border-zinc-800/80 font-semibold text-zinc-100' : 'text-zinc-400'} ${
                moved ? (row.delta > 0 ? 'flash-up bg-emerald-500/[0.07]' : 'flash-down bg-rose-500/[0.07]') : ''
              }`}
            >
              <span className={`flex-1 truncate font-sans ${row.indent ? 'pl-2' : ''}`}>{row.label}</span>
              <span className="w-12 text-right text-zinc-500">{fmt(row.before)}</span>
              <span className={`w-12 text-right ${moved ? (row.delta > 0 ? 'text-emerald-400' : 'text-rose-400') : 'text-zinc-700'}`}>
                {moved ? signed(row.delta, Math.abs(row.delta) % 1 ? 1 : 0) : '·'}
              </span>
              <span className="w-12 text-right">{fmt(row.before + row.delta, Math.abs((row.before + row.delta) % 1) > 1e-9 ? 1 : 0)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
