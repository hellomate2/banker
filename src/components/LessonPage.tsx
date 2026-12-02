import type { ReactNode } from 'react'
import type { Lesson, Module, WorkedExample } from '../types'
import { Paragraphs, Rich } from './Rich'
import { QuestionCard } from './QuestionCard'
import { Sandbox } from '../sandboxes'
import { href } from '../lib/router'
import { lessonKey, useAppState } from '../lib/storage'

export function LessonPage({ module: m, lesson: l }: { module: Module; lesson: Lesson }) {
  const { state, toggleLesson } = useAppState()
  const key = lessonKey(m.id, l.id)
  const done = !!state.completedLessons[key]
  const idx = m.lessons.findIndex((x) => x.id === l.id)
  const prev = m.lessons[idx - 1]
  const next = m.lessons[idx + 1]
  const easy = m.questions.filter((q) => q.kind === 'easy' && q.lessonId === l.id)
  const hard = m.questions.filter((q) => q.kind === 'hard' && q.lessonId === l.id)

  return (
    <article>
      <div className="mono mb-2 flex items-center gap-2 text-xs text-zinc-500">
        <a href={href.module(m.id)} className="hover:text-zinc-300">
          M{m.number} · {m.shortTitle}
        </a>
        <span>/</span>
        <span>
          Lesson {idx + 1} of {m.lessons.length}
        </span>
        <span className="ml-auto">{l.minutes} min</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">{l.title}</h1>
      <p className="mt-2 text-lg leading-relaxed text-zinc-400">
        <Rich text={l.hook} />
      </p>

      <Stage n={1} title="The intuition" sub="No jargon yet.">
        <Paragraphs items={l.intuition} />
        {l.analogy && (
          <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-amber-300">{l.analogy.title}</div>
            <Paragraphs items={l.analogy.body} />
          </div>
        )}
        {l.terms.length > 0 && (
          <div className="mt-6">
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">Now the official names</div>
            <dl className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800">
              {l.terms.map((t, ti) => (
                <div key={ti} className="grid gap-1 px-4 py-3 md:grid-cols-[200px_1fr] md:gap-4">
                  <dt className="font-medium text-zinc-100">{t.term}</dt>
                  <dd className="text-sm leading-relaxed text-zinc-400">
                    <Rich text={t.definition} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Stage>

      <Stage n={2} title="Worked example" sub="Simple numbers. Every step shown.">
        <div className="space-y-6">
          {l.worked.map((w, wi) => (
            <Worked key={wi} w={w} />
          ))}
        </div>
        {l.sandbox && (
          <div className="mt-8 xl:-mx-20">
            {l.sandboxPrompt && (
              <p className="mb-3 text-sm text-zinc-400">
                <span className="font-medium text-emerald-300">Try this: </span>
                <Rich text={l.sandboxPrompt} />
              </p>
            )}
            <Sandbox id={l.sandbox} />
          </div>
        )}
      </Stage>

      <Stage n={3} title="Easy questions" sub="Answer out loud before revealing.">
        {easy.length ? (
          <div className="space-y-4">
            {easy.map((q) => (
              <QuestionCard key={q.id} moduleId={m.id} question={q} />
            ))}
          </div>
        ) : (
          <Empty moduleId={m.id} />
        )}
      </Stage>

      <Stage n={4} title="Hard questions" sub="The Superday twists.">
        {hard.length ? (
          <div className="space-y-4">
            {hard.map((q) => (
              <QuestionCard key={q.id} moduleId={m.id} question={q} />
            ))}
          </div>
        ) : (
          <Empty moduleId={m.id} />
        )}
      </Stage>

      <section className="mt-12 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
        <div className="mb-3 text-xs font-medium uppercase tracking-wider text-emerald-300">Lock it in</div>
        <ul className="space-y-2">
          {l.keyPoints.map((k, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-zinc-300">
              <span className="mono mt-0.5 text-xs text-emerald-500">{i + 1}</span>
              <span>
                <Rich text={k} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          onClick={() => toggleLesson(key)}
          className={`rounded-md px-4 py-2 text-sm font-medium ring-1 ${
            done ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40' : 'bg-zinc-100 text-zinc-900 ring-zinc-100 hover:bg-white'
          }`}
        >
          {done ? 'Completed (click to undo)' : 'Mark lesson complete'}
        </button>
        <div className="ml-auto flex gap-2 text-sm">
          {prev && (
            <a href={href.lesson(m.id, prev.id)} className="rounded-md px-3 py-2 text-zinc-400 ring-1 ring-zinc-800 hover:text-zinc-200">
              Prev: {prev.title}
            </a>
          )}
          {next ? (
            <a href={href.lesson(m.id, next.id)} className="rounded-md px-3 py-2 text-zinc-200 ring-1 ring-zinc-700 hover:bg-zinc-900">
              Next: {next.title}
            </a>
          ) : (
            <a href={href.questions(m.id)} className="rounded-md px-3 py-2 text-sky-300 ring-1 ring-sky-500/40 hover:bg-sky-500/10">
              Full question bank
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Stage({ n, title, sub, children }: { n: number; title: string; sub: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <div className="mb-5 flex items-baseline gap-3 border-b border-zinc-800 pb-3">
        <span className="mono text-xs text-sky-400">STAGE {n}</span>
        <h2 className="text-xl font-semibold text-zinc-100">{title}</h2>
        <span className="text-sm text-zinc-500">{sub}</span>
      </div>
      {children}
    </section>
  )
}

function Worked({ w }: { w: WorkedExample }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/30">
      <div className="border-b border-zinc-800 px-5 py-3">
        <div className="font-medium text-zinc-100">{w.title}</div>
        <p className="mt-1 text-sm leading-relaxed text-zinc-400">
          <Rich text={w.setup} />
        </p>
      </div>
      <ol className="divide-y divide-zinc-800/60">
        {w.steps.map((s, i) => (
          <li key={i} className="grid gap-2 px-5 py-3 md:grid-cols-[1fr_auto] md:items-center md:gap-6">
            <div className="flex gap-3">
              <span className="mono mt-0.5 text-xs text-zinc-600">{i + 1}</span>
              <div>
                <div className="text-sm text-zinc-200">
                  <Rich text={s.label} />
                </div>
                {s.note && (
                  <div className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                    <Rich text={s.note} />
                  </div>
                )}
              </div>
            </div>
            {s.math && <div className="mono whitespace-pre-wrap pl-6 text-sm text-sky-200 md:pl-0 md:text-right">{renderMath(s.math)}</div>}
          </li>
        ))}
      </ol>
      <div className="border-t border-zinc-800 bg-zinc-900/50 px-5 py-3 text-sm text-zinc-300">
        <span className="font-medium text-amber-300">Takeaway: </span>
        <Rich text={w.takeaway} />
      </div>
    </div>
  )
}

// Math strings may contain +{..} / -{..} delta markers too.
function renderMath(m: string) {
  return <Rich text={m} />
}

function Empty({ moduleId }: { moduleId: string }) {
  return (
    <p className="text-sm text-zinc-500">
      This lesson's questions are in the{' '}
      <a href={href.questions(moduleId)} className="text-sky-300">
        module question bank
      </a>
      .
    </p>
  )
}
