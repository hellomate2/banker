import type { SandboxId } from '../types'
import { Sandbox } from '../sandboxes'
import { href } from '../lib/router'

const LAB: { id: SandboxId; name: string; module: string; blurb: string }[] = [
  { id: 'three-statement', name: '3-Statement Simulator', module: 'M1', blurb: 'Fire any classic transaction through IS, CFS and BS.' },
  { id: 'ev-bridge', name: 'EV Bridge + TSM', module: 'M2', blurb: 'Dilution, convertibles and the equity-to-enterprise bridge.' },
  { id: 'football-field', name: 'Football Field', module: 'M3', blurb: 'Comps vs. precedents vs. DCF on one price axis.' },
  { id: 'dcf', name: 'Mini-DCF', module: 'M4', blurb: 'WACC, terminal value and margins to implied share price.' },
  { id: 'accretion-dilution', name: 'Accretion / Dilution', module: 'M5', blurb: 'P/E, financing mix and synergies to pro forma EPS.' },
  { id: 'paper-lbo', name: 'Paper LBO', module: 'M6', blurb: 'Entry, leverage, growth and exit to MOIC and IRR.' },
]

export function SandboxLab({ active }: { active?: string }) {
  const current = LAB.find((x) => x.id === active) ?? LAB[0]
  return (
    <div>
      <div className="mono mb-2 text-xs text-emerald-400">SANDBOX LAB</div>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">Every calculator, one place</h1>
      <p className="mb-6 max-w-2xl text-zinc-400">
        The same sandboxes embedded in the lessons. Before you move a slider, say out loud which way the output will go. Then check yourself.
      </p>
      <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {LAB.map((x) => (
          <a
            key={x.id}
            href={href.lab(x.id)}
            className={`rounded-lg border px-4 py-3 ${
              x.id === current.id ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 bg-zinc-900/30 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-medium text-zinc-100">{x.name}</span>
              <span className="mono text-[11px] text-zinc-500">{x.module}</span>
            </div>
            <div className="mt-0.5 text-xs text-zinc-500">{x.blurb}</div>
          </a>
        ))}
      </div>
      <div className="xl:-mx-20">
        <Sandbox id={current.id} />
      </div>
    </div>
  )
}
