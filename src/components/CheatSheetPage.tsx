import { useMemo, useState } from 'react'
import type { CheatItem, Module } from '../types'
import { modules } from '../data'
import { Rich } from './Rich'

const text = (i: CheatItem) =>
  i.kind === 'formula'
    ? `${i.label} ${i.formula} ${i.note ?? ''}`
    : i.kind === 'rule'
      ? i.text
      : i.kind === 'qa'
        ? `${i.q} ${i.a}`
        : `${i.caption ?? ''} ${i.headers.join(' ')} ${i.rows.flat().join(' ')}`

export function CheatSheetPage() {
  const [query, setQuery] = useState('')
  const [only, setOnly] = useState<string>('all')
  const q = query.trim().toLowerCase()

  const visible = useMemo(
    () =>
      modules
        .filter((m) => m.cheatSheet?.length && (only === 'all' || only === m.id))
        .map((m) => ({
          m,
          sections: m
            .cheatSheet!.map((s) => ({
              ...s,
              items: q ? s.items.filter((i) => (s.title + ' ' + text(i)).toLowerCase().includes(q)) : s.items,
            }))
            .filter((s) => s.items.length),
        }))
        .filter((x) => x.sections.length),
    [q, only],
  )

  const count = visible.reduce((s, x) => s + x.sections.reduce((a, b) => a + b.items.length, 0), 0)

  return (
    <div className="cheatsheet">
      <div className="no-print">
        <div className="mono mb-2 text-xs text-amber-300">THE NIGHT BEFORE</div>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">Cheat Sheet</h1>
        <p className="mb-6 max-w-2xl text-zinc-400">
          Every formula, rule of thumb, convention and one-line answer from every module, on one page. Search it, filter it, or print it (the print
          layout drops the dark theme and the navigation).
        </p>
        <div className="sticky top-0 z-10 -mx-2 mb-6 flex flex-wrap items-center gap-2 bg-zinc-950/95 px-2 py-3 backdrop-blur">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: WACC, PIK, TSM, goodwill..."
            className="w-64 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-sky-500/60"
          />
          <select
            value={only}
            onChange={(e) => setOnly(e.target.value)}
            className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1.5 text-sm text-zinc-200 outline-none"
          >
            <option value="all">All modules</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.shortTitle}
              </option>
            ))}
          </select>
          <span className="mono text-xs text-zinc-500">{count} items</span>
          <button onClick={() => window.print()} className="ml-auto rounded-md bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-900 hover:bg-white">
            Print / save PDF
          </button>
        </div>
      </div>

      <h1 className="print-only mb-1 text-xl font-bold">IB Technical Cheat Sheet</h1>

      {visible.length === 0 && <p className="text-sm text-zinc-500">No matches.</p>}

      <div className="space-y-12">
        {visible.map(({ m, sections }) => (
          <ModuleSheet key={m.id} m={m} sections={sections} />
        ))}
      </div>
    </div>
  )
}

function ModuleSheet({ m, sections }: { m: Module; sections: NonNullable<Module['cheatSheet']> }) {
  return (
    <section className="sheet-module">
      <div className="mb-4 flex items-baseline gap-3 border-b border-zinc-800 pb-2">
        <span className="mono text-xs text-sky-400">M{m.number}</span>
        <h2 className="text-xl font-semibold text-zinc-100">{m.title}</h2>
      </div>
      <div className="columns-1 gap-6 lg:columns-2 print:columns-2">
        {sections.map((s, si) => (
          <div key={si} className="sheet-section mb-6 break-inside-avoid-column">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-300">{s.title}</h3>
            <div className="space-y-1.5">
              {s.items.map((i, idx) => (
                <Item key={idx} i={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
      {m.sources && m.sources.length > 0 && (
        <div className="mt-2 text-[11px] leading-relaxed text-zinc-600">
          Researched from:{' '}
          {m.sources.map((s, i) => (
            <span key={i}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-zinc-400">
                  {s.name}
                </a>
              ) : (
                s.name
              )}
              {i < m.sources!.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

function Item({ i }: { i: CheatItem }) {
  if (i.kind === 'formula')
    return (
      <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 px-3 py-1.5 text-[13px]">
        <div className="text-zinc-400">
          <Rich text={i.label} />
        </div>
        <div className="mono text-sky-200">
          <Rich text={i.formula} />
        </div>
        {i.note && (
          <div className="text-[12px] text-zinc-500">
            <Rich text={i.note} />
          </div>
        )}
      </div>
    )
  if (i.kind === 'rule')
    return (
      <div className="flex gap-2 text-[13px] leading-relaxed text-zinc-300">
        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
        <span>
          <Rich text={i.text} />
        </span>
      </div>
    )
  if (i.kind === 'qa')
    return (
      <div className="text-[13px] leading-relaxed">
        <span className="font-medium text-zinc-100">
          <Rich text={i.q} />
        </span>{' '}
        <span className="text-zinc-400">
          <Rich text={i.a} />
        </span>
      </div>
    )
  return (
    <div className="overflow-x-auto rounded-md border border-zinc-800 break-inside-avoid">
      {i.caption && <div className="border-b border-zinc-800 px-2 py-1 text-[11px] text-zinc-500">{i.caption}</div>}
      <table className="w-full text-left text-[12px]">
        <thead className="bg-zinc-900/60 text-zinc-400">
          <tr>
            {i.headers.map((h, hi) => (
              <th key={hi} className="px-2 py-1 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/70 text-zinc-300">
          {i.rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) => (
                <td key={ci} className={`px-2 py-1 align-top ${ci === 0 ? 'text-zinc-200' : 'mono'}`}>
                  <Rich text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
