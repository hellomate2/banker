import { useMemo, useState } from 'react'
import type { Question } from '../types'
import { QuestionCard } from './QuestionCard'
import { questionKey, useAppState } from '../lib/storage'

export interface QItem {
  moduleId: string
  question: Question
  context?: string
}

type Filter = 'all' | 'easy' | 'hard' | 'unrated' | 'missed'

export function QuestionSet({ items, showFilters = true, title }: { items: QItem[]; showFilters?: boolean; title?: string }) {
  const { state, setPressure } = useAppState()
  const [filter, setFilter] = useState<Filter>('all')
  const [cursor, setCursor] = useState(0)
  const pressure = state.pressureMode

  const filtered = useMemo(
    () =>
      items.filter(({ moduleId, question }) => {
        const r = state.ratings[questionKey(moduleId, question.id)]
        if (filter === 'easy') return question.kind === 'easy'
        if (filter === 'hard') return question.kind === 'hard'
        if (filter === 'unrated') return !r
        if (filter === 'missed') return r?.latest === 'missed'
        return true
      }),
    // Ratings intentionally excluded while drilling so cards don't vanish mid-session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, filter],
  )

  const idx = Math.min(cursor, Math.max(filtered.length - 1, 0))
  const current = filtered[idx]

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {title && <h2 className="mr-2 text-lg font-semibold text-zinc-100">{title}</h2>}
        {showFilters &&
          (['all', 'easy', 'hard', 'unrated', 'missed'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f)
                setCursor(0)
              }}
              className={`rounded-md px-2.5 py-1 text-xs capitalize ring-1 ${
                filter === f ? 'bg-zinc-100 text-zinc-900 ring-zinc-100' : 'text-zinc-400 ring-zinc-800 hover:text-zinc-200'
              }`}
            >
              {f}
            </button>
          ))}
        <label className="ml-auto flex cursor-pointer select-none items-center gap-2 text-xs text-zinc-400">
          <span>Pressure mode (60s)</span>
          <button
            role="switch"
            aria-checked={pressure}
            onClick={() => {
              setPressure(!pressure)
              setCursor(0)
            }}
            className={`relative h-5 w-9 rounded-full transition ${pressure ? 'bg-rose-500' : 'bg-zinc-700'}`}
          >
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${pressure ? 'left-4.5' : 'left-0.5'}`} />
          </button>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-800 p-6 text-center text-sm text-zinc-500">Nothing here for this filter.</p>
      ) : pressure && current ? (
        <div>
          <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
            <span className="mono">
              {idx + 1} / {filtered.length}
            </span>
            <div className="flex gap-2">
              <button disabled={idx === 0} onClick={() => setCursor(idx - 1)} className="rounded px-2 py-1 ring-1 ring-zinc-800 disabled:opacity-30">
                Prev
              </button>
              <button
                disabled={idx >= filtered.length - 1}
                onClick={() => setCursor(idx + 1)}
                className="rounded px-2 py-1 ring-1 ring-zinc-800 disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
          <QuestionCard
            key={`${current.moduleId}/${current.question.id}`}
            moduleId={current.moduleId}
            question={current.question}
            context={current.context}
            index={idx}
            timerSeconds={60}
            onRated={() => idx < filtered.length - 1 && setTimeout(() => setCursor(idx + 1), 350)}
          />
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(({ moduleId, question, context }, i) => (
            <QuestionCard key={`${moduleId}/${question.id}`} moduleId={moduleId} question={question} index={i} context={context} />
          ))}
        </div>
      )}
    </section>
  )
}
