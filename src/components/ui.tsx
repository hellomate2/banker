import type { ReactNode } from 'react'

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  display: string
}) {
  return (
    <label className="block">
      <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
        <span className="text-zinc-400">{label}</span>
        <span className="mono text-sm text-zinc-100">{display}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
    </label>
  )
}

export function SandboxFrame({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">Live sandbox</span>
        <span className="text-sm font-medium text-zinc-200">{title}</span>
        {subtitle && <span className="ml-auto hidden text-xs text-zinc-500 md:block">{subtitle}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

export function Stat({ label, value, tone = 'default', sub }: { label: string; value: string; tone?: 'default' | 'good' | 'bad' | 'accent'; sub?: string }) {
  const color = { default: 'text-zinc-100', good: 'text-emerald-400', bad: 'text-rose-400', accent: 'text-sky-300' }[tone]
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2">
      <div className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</div>
      <div className={`mono text-lg font-semibold ${color}`}>{value}</div>
      {sub && <div className="mono text-[11px] text-zinc-500">{sub}</div>}
    </div>
  )
}

export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-md bg-zinc-900 p-0.5 ring-1 ring-zinc-800">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`rounded px-2.5 py-1 text-xs ${value === o.value ? 'bg-zinc-700 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
