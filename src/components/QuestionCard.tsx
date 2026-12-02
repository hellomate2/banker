import { useEffect, useState, type ReactNode } from 'react'
import type { Question } from '../types'
import { Rich } from './Rich'
import { questionKey, useAppState } from '../lib/storage'

interface Props {
  moduleId: string
  question: Question
  index?: number
  /** When set, a countdown runs and auto-reveals at zero. */
  timerSeconds?: number
  /** Start revealed (e.g. after the timer). */
  defaultOpen?: boolean
  onRated?: () => void
  context?: string
}

// Remount whenever the question or timer mode changes, so the countdown always
// starts from fresh state (never from a stale 0 left over from untimed mode).
export function QuestionCard(props: Props) {
  return <QuestionCardInner key={`${props.moduleId}/${props.question.id}/${props.timerSeconds ?? 0}`} {...props} />
}

function QuestionCardInner({ moduleId, question: q, index, timerSeconds, defaultOpen = false, onRated, context }: Props) {
  const { state, rate } = useAppState()
  const key = questionKey(moduleId, q.id)
  const rec = state.ratings[key]
  const [open, setOpen] = useState(defaultOpen)
  const [left, setLeft] = useState(timerSeconds ?? 0)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    if (!timerSeconds || open) return
    if (left <= 0) {
      setTimedOut(true)
      setOpen(true)
      return
    }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000)
    return () => clearTimeout(t)
  }, [left, open, timerSeconds])

  const hard = q.kind === 'hard'

  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
      <header className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`rounded-md px-2 py-0.5 font-medium ${
            hard ? 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/30' : 'bg-sky-500/10 text-sky-300 ring-1 ring-sky-500/30'
          }`}
        >
          {hard ? 'Hard · Superday twist' : 'Easy · Baseline'}
        </span>
        {index !== undefined && <span className="mono text-zinc-500">Q{index + 1}</span>}
        {context && <span className="text-zinc-500">{context}</span>}
        {rec && (
          <span className={`ml-auto mono ${rec.latest === 'nailed' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {rec.latest === 'nailed' ? 'last: nailed' : 'last: missed'} · {rec.nailCount}/{rec.nailCount + rec.missCount}
          </span>
        )}
      </header>

      <h3 className="text-[15px] font-medium leading-relaxed text-zinc-100">
        <Rich text={q.prompt} />
      </h3>

      {timerSeconds && !open && (
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs text-zinc-500">
            <span>Answer out loud. Clock is running.</span>
            <span className={`mono ${left <= 10 ? 'text-rose-400' : 'text-zinc-300'}`}>{left}s</span>
          </div>
          <div className="h-1 overflow-hidden rounded bg-zinc-800">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${left <= 10 ? 'bg-rose-500' : 'bg-sky-500'}`}
              style={{ width: `${(left / timerSeconds) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md border border-zinc-700 bg-zinc-800/60 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800"
        >
          {open ? 'Hide answer' : 'Reveal answer'}
        </button>
        {timedOut && <span className="text-xs text-rose-400">Time. In the room, that was a hesitation.</span>}
      </div>

      {open && (
        <div className="mt-4 space-y-4 border-t border-zinc-800 pt-4">
          {q.kind === 'easy' ? (
            <>
              <div className="space-y-2">
                {q.answer.map((a, i) => (
                  <p key={i} className="leading-relaxed text-zinc-300">
                    <Rich text={a} />
                  </p>
                ))}
              </div>
              <Callout tone="sky" title="Say this out loud (30 sec)">
                <p className="leading-relaxed text-zinc-200">
                  <Rich text={q.script} />
                </p>
              </Callout>
            </>
          ) : (
            <>
              <Callout tone="sky" title="Direct answer (30 sec)">
                <p className="leading-relaxed text-zinc-200">
                  <Rich text={q.direct} />
                </p>
              </Callout>
              <div>
                <div className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">Step-by-step math / logic</div>
                <ol className="space-y-2">
                  {q.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-zinc-300">
                      <span className="mono mt-0.5 shrink-0 text-xs text-zinc-500">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <Rich text={s} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <Callout tone="rose" title="Interviewer trap">
                <p className="leading-relaxed text-zinc-200">
                  <Rich text={q.trap} />
                </p>
              </Callout>
            </>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => {
                rate(key, 'nailed')
                onRated?.()
              }}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ring-1 transition ${
                rec?.latest === 'nailed'
                  ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-500/50'
                  : 'bg-zinc-800/60 text-zinc-300 ring-zinc-700 hover:text-emerald-300 hover:ring-emerald-500/40'
              }`}
            >
              Nailed it
            </button>
            <button
              onClick={() => {
                rate(key, 'missed')
                onRated?.()
              }}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ring-1 transition ${
                rec?.latest === 'missed'
                  ? 'bg-rose-500/20 text-rose-300 ring-rose-500/50'
                  : 'bg-zinc-800/60 text-zinc-300 ring-zinc-700 hover:text-rose-300 hover:ring-rose-500/40'
              }`}
            >
              Missed / hesitated
            </button>
          </div>
        </div>
      )}
    </article>
  )
}

export function Callout({ tone, title, children }: { tone: 'sky' | 'rose' | 'emerald' | 'amber'; title: string; children: ReactNode }) {
  const styles = {
    sky: 'border-sky-500/30 bg-sky-500/5 text-sky-300',
    rose: 'border-rose-500/30 bg-rose-500/5 text-rose-300',
    emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300',
    amber: 'border-amber-500/30 bg-amber-500/5 text-amber-300',
  }[tone]
  return (
    <div className={`rounded-lg border-l-2 px-4 py-3 ${styles}`}>
      <div className="mb-1 text-xs font-medium uppercase tracking-wider">{title}</div>
      {children}
    </div>
  )
}
