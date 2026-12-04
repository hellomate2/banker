import { useMemo, useState } from 'react'
import type { Resource, ResourceKind } from '../types'
import { library } from '../data/library'
import { modules } from '../data'
import { Rich } from './Rich'

const KIND_LABEL: Record<ResourceKind, string> = {
  guide: 'Guide',
  book: 'Book',
  course: 'Course',
  tool: 'Tool',
  data: 'Data',
  forum: 'Forum',
  video: 'Video',
  news: 'News',
  podcast: 'Podcast',
  filing: 'Primary docs',
}

const COST_STYLE = {
  free: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30',
  freemium: 'bg-sky-500/10 text-sky-300 ring-sky-500/30',
  paid: 'bg-amber-500/10 text-amber-300 ring-amber-500/30',
}

export function LibraryPage() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [cost, setCost] = useState<'all' | Resource['cost']>('all')
  const [kind, setKind] = useState<'all' | ResourceKind>('all')
  const q = query.trim().toLowerCase()

  const topics = useMemo(
    () => [...modules.map((m) => ({ id: m.id, label: m.shortTitle })), { id: 'recruiting', label: 'Recruiting' }],
    [],
  )
  const kinds = useMemo(() => [...new Set(library.flatMap((s) => s.resources.map((r) => r.kind)))], [])

  const sections = useMemo(
    () =>
      library
        .map((s) => ({
          ...s,
          resources: s.resources.filter(
            (r) =>
              (topic === 'all' || r.topics.includes(topic)) &&
              (cost === 'all' || r.cost === cost) &&
              (kind === 'all' || r.kind === kind) &&
              (!q || `${r.name} ${r.why} ${r.startWith ?? ''} ${s.title}`.toLowerCase().includes(q)),
          ),
        }))
        .filter((s) => s.resources.length),
    [q, topic, cost, kind],
  )
  const total = library.reduce((n, s) => n + s.resources.length, 0)
  const shown = sections.reduce((n, s) => n + s.resources.length, 0)

  return (
    <div>
      <div className="mono mb-2 text-xs text-violet-300">LIBRARY</div>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">The best outside resources, organized</h1>
      <p className="mb-6 max-w-2xl text-zinc-400">
        Every guide, book, dataset, podcast and forum worth your time, with a note on why and where to start. Links open in a new tab. Use the filters to
        pull up everything for the module you are studying.
      </p>

      <div className="sticky top-0 z-10 -mx-2 mb-8 flex flex-wrap items-center gap-2 bg-zinc-950/95 px-2 py-3 backdrop-blur">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: Damodaran, 10-K, podcast..."
          className="w-60 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-sky-500/60"
        />
        <Select value={topic} onChange={setTopic} options={[{ value: 'all', label: 'All topics' }, ...topics.map((t) => ({ value: t.id, label: t.label }))]} />
        <Select
          value={kind}
          onChange={(v) => setKind(v as typeof kind)}
          options={[{ value: 'all', label: 'All types' }, ...kinds.map((k) => ({ value: k, label: KIND_LABEL[k] }))]}
        />
        <Select
          value={cost}
          onChange={(v) => setCost(v as typeof cost)}
          options={[
            { value: 'all', label: 'Any cost' },
            { value: 'free', label: 'Free' },
            { value: 'freemium', label: 'Freemium' },
            { value: 'paid', label: 'Paid' },
          ]}
        />
        <span className="mono ml-auto text-xs text-zinc-500">
          {shown} / {total}
        </span>
      </div>

      {sections.length === 0 && <p className="text-sm text-zinc-500">Nothing matches those filters.</p>}

      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-semibold text-zinc-100">{s.title}</h2>
            <p className="mb-4 mt-1 text-sm text-zinc-500">
              <Rich text={s.blurb} />
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {s.resources.map((r) => (
                <a
                  key={r.url + r.name}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 hover:border-zinc-700 hover:bg-zinc-900/70"
                >
                  <div className="mb-1.5 flex items-start gap-2">
                    <span className="flex-1 font-medium text-zinc-100 group-hover:text-white">{r.name}</span>
                    <span className="shrink-0 rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400 ring-1 ring-zinc-700">{KIND_LABEL[r.kind]}</span>
                    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wider ring-1 ${COST_STYLE[r.cost]}`}>{r.cost}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    <Rich text={r.why} />
                  </p>
                  {r.startWith && (
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
                      <span className="text-zinc-300">Start with: </span>
                      <Rich text={r.startWith} />
                    </p>
                  )}
                  <span className="mono mt-auto truncate pt-2 text-[11px] text-zinc-600">{r.url.replace(/^https?:\/\/(www\.)?/, '')}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1.5 text-sm text-zinc-200 outline-none"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}
