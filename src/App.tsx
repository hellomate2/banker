import { useMemo, useState } from 'react'
import { modules, findModule } from './data'
import { href, useRoute } from './lib/router'
import { lessonKey, questionKey, useAppState } from './lib/storage'
import { LessonPage } from './components/LessonPage'
import { QuestionSet, type QItem } from './components/QuestionSet'
import { Paragraphs } from './components/Rich'
import { CheatSheetPage } from './components/CheatSheetPage'
import { SandboxLab } from './components/SandboxLab'
import { LibraryPage } from './components/LibraryPage'
import { library } from './data/library'

export default function App() {
  const route = useRoute()
  const [navOpen, setNavOpen] = useState(false)

  let content
  if (route.page === 'home') content = <Home />
  else if (route.page === 'errors') content = <ErrorLog />
  else if (route.page === 'cheatsheet') content = <CheatSheetPage />
  else if (route.page === 'library') content = <LibraryPage />
  else if (route.page === 'lab') content = <SandboxLab active={route.sandbox} />
  else {
    const mod = findModule(route.moduleId)
    if (!mod) content = <NotFound />
    else if (route.page === 'module') content = <ModulePage moduleId={mod.id} />
    else if (route.page === 'questions') content = <ModuleQuestions moduleId={mod.id} />
    else {
      const lesson = mod.lessons.find((l) => l.id === route.lessonId)
      content = lesson ? <LessonPage module={mod} lesson={lesson} /> : <NotFound />
    }
  }

  return (
    <div className="flex h-full">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 shrink-0 transform border-r border-zinc-800/80 bg-zinc-950 transition md:static md:translate-x-0 ${
          navOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar onNavigate={() => setNavOpen(false)} />
      </aside>
      {navOpen && <div className="fixed inset-0 z-20 bg-black/60 md:hidden" onClick={() => setNavOpen(false)} />}
      <main id="main-scroll" className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-2 backdrop-blur md:hidden">
          <button onClick={() => setNavOpen(true)} className="rounded px-2 py-1 text-sm ring-1 ring-zinc-800">
            Menu
          </button>
          <span className="text-sm font-medium text-zinc-200">Banker</span>
        </div>
        <div className="mx-auto max-w-4xl px-5 py-10 md:px-10">{content}</div>
      </main>
    </div>
  )
}

function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const route = useRoute()
  const { state } = useAppState()
  const missedCount = Object.values(state.ratings).filter((r) => r.latest === 'missed').length
  const activeModule = 'moduleId' in route ? route.moduleId : null
  const activeLesson = route.page === 'lesson' ? route.lessonId : null

  return (
    <nav className="flex h-full flex-col overflow-y-auto px-3 py-5 text-sm" onClick={(e) => (e.target as HTMLElement).closest('a') && onNavigate()}>
      <a href={href.home()} className="mb-5 flex items-center gap-2 px-2">
        <span className="mono flex h-6 w-6 items-center justify-center rounded bg-zinc-100 text-xs font-bold text-zinc-900">IB</span>
        <span className="font-semibold text-zinc-100">Banker</span>
        <span className="text-xs text-zinc-500">zero to Superday</span>
      </a>

      <a
        href={href.errors()}
        className={`mb-4 flex items-center justify-between rounded-md px-2 py-1.5 ${
          route.page === 'errors' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
        }`}
      >
        <span>Weak Spots (Error Log)</span>
        <span className={`mono rounded px-1.5 text-xs ${missedCount ? 'bg-rose-500/15 text-rose-300' : 'text-zinc-600'}`}>{missedCount}</span>
      </a>
      <a
        href={href.cheatsheet()}
        className={`-mt-3 mb-4 flex items-center justify-between rounded-md px-2 py-1.5 ${
          route.page === 'cheatsheet' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
        }`}
      >
        <span>Cheat Sheet</span>
        <span className="mono text-xs text-amber-300/70">print</span>
      </a>
      <a
        href={href.lab()}
        className={`-mt-3 mb-4 flex items-center justify-between rounded-md px-2 py-1.5 ${
          route.page === 'lab' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
        }`}
      >
        <span>Sandbox Lab</span>
        <span className="mono text-xs text-emerald-300/70">6</span>
      </a>
      <a
        href={href.library()}
        className={`-mt-3 mb-4 flex items-center justify-between rounded-md px-2 py-1.5 ${
          route.page === 'library' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
        }`}
      >
        <span>Library</span>
        <span className="mono text-xs text-violet-300/70">{library.reduce((n, s) => n + s.resources.length, 0)}</span>
      </a>

      <div className="space-y-4">
        {modules.map((m) => {
          const done = m.lessons.filter((l) => state.completedLessons[lessonKey(m.id, l.id)]).length
          const open = activeModule === m.id
          return (
            <div key={m.id}>
              <a
                href={href.module(m.id)}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                  open && route.page === 'module' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                <span className="mono text-xs text-zinc-500">{String(m.number).padStart(2, '0')}</span>
                <span className="flex-1 font-medium">{m.shortTitle}</span>
                <span className={`mono text-[11px] ${done === m.lessons.length ? 'text-emerald-400' : 'text-zinc-500'}`}>
                  {done}/{m.lessons.length}
                </span>
              </a>
              {open && (
                <div className="ml-4 mt-1 space-y-0.5 border-l border-zinc-800 pl-2">
                  {m.lessons.map((l) => {
                    const isDone = !!state.completedLessons[lessonKey(m.id, l.id)]
                    return (
                      <a
                        key={l.id}
                        href={href.lesson(m.id, l.id)}
                        className={`flex items-start gap-2 rounded px-2 py-1 text-[13px] ${
                          activeLesson === l.id ? 'bg-zinc-800/80 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isDone ? 'bg-emerald-400' : 'bg-zinc-700'}`} />
                        <span className="flex-1">{l.title}</span>
                        <span className="mono shrink-0 text-[11px] text-zinc-600">{l.minutes}m</span>
                      </a>
                    )
                  })}
                  <a
                    href={href.questions(m.id)}
                    className={`flex items-center gap-2 rounded px-2 py-1 text-[13px] ${
                      route.page === 'questions' ? 'bg-zinc-800/80 text-zinc-50' : 'text-sky-300/80 hover:text-sky-200'
                    }`}
                  >
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500/60" />
                    Question bank ({m.questions.length})
                  </a>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-auto px-2 pt-8 text-[11px] leading-relaxed text-zinc-600">Progress is saved in this browser (localStorage).</div>
    </nav>
  )
}

function Home() {
  const { state, reset } = useAppState()
  const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0)
  const doneLessons = Object.keys(state.completedLessons).length
  const totalQ = modules.reduce((s, m) => s + m.questions.length, 0)
  const nailed = Object.values(state.ratings).filter((r) => r.latest === 'nailed').length
  const missed = Object.values(state.ratings).filter((r) => r.latest === 'missed').length
  const totalMinutes = modules.reduce((s, m) => s + m.lessons.reduce((a, l) => a + l.minutes, 0), 0)

  const next = (() => {
    for (const m of modules) for (const l of m.lessons) if (!state.completedLessons[lessonKey(m.id, l.id)]) return { m, l }
    return null
  })()

  return (
    <div>
      <div className="mb-2 text-xs font-medium uppercase tracking-wider text-sky-400">Investment Banking, from first principles</div>
      <h1 className="mb-3 text-3xl font-semibold tracking-tight text-zinc-50">Zero to Superday.</h1>
      <p className="max-w-2xl leading-relaxed text-zinc-400">
        {modules.length} modules. Every concept runs the same loop: the intuition first, then the math with a sandbox you can push around, then easy questions
        for fluency, then the hard twists interviewers use to separate people. Miss a question and it lands in your Weak Spots queue.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile label="Lessons done" value={`${doneLessons}/${totalLessons}`} />
        <Tile label="Total study time" value={`${Math.round(totalMinutes / 60)}h ${totalMinutes % 60}m`} />
        <Tile label="Nailed" value={`${nailed}/${totalQ}`} tone="text-emerald-400" />
        <Tile label="In error log" value={String(missed)} tone={missed ? 'text-rose-400' : undefined} />
      </div>

      {next && (
        <a
          href={href.lesson(next.m.id, next.l.id)}
          className="mt-6 flex items-center justify-between rounded-xl border border-sky-500/30 bg-sky-500/5 px-5 py-4 hover:bg-sky-500/10"
        >
          <div>
            <div className="text-xs uppercase tracking-wider text-sky-400">Up next</div>
            <div className="mt-0.5 font-medium text-zinc-100">
              Module {next.m.number}: {next.l.title}
            </div>
          </div>
          <span className="mono text-sm text-zinc-400">{next.l.minutes} min</span>
        </a>
      )}

      <div className="mt-10 grid gap-3 md:grid-cols-2">
        {modules.map((m) => {
          const done = m.lessons.filter((l) => state.completedLessons[lessonKey(m.id, l.id)]).length
          const mins = m.lessons.reduce((a, l) => a + l.minutes, 0)
          return (
            <a key={m.id} href={href.module(m.id)} className="group rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 hover:border-zinc-700 hover:bg-zinc-900/60">
              <div className="mb-2 flex items-center justify-between">
                <span className="mono text-xs text-zinc-500">MODULE {String(m.number).padStart(2, '0')}</span>
                <span className="mono text-xs text-zinc-500">
                  {mins} min · {m.questions.length} Qs
                </span>
              </div>
              <div className="font-semibold text-zinc-100 group-hover:text-white">{m.title}</div>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{m.tagline}</p>
              <div className="mt-4 h-1 overflow-hidden rounded bg-zinc-800">
                <div className="h-full bg-emerald-500" style={{ width: `${(done / m.lessons.length) * 100}%` }} />
              </div>
            </a>
          )
        })}
      </div>

      <button
        onClick={() => confirm('Reset all progress and ratings? This cannot be undone.') && reset()}
        className="mt-10 text-xs text-zinc-600 hover:text-rose-400"
      >
        Reset all progress
      </button>
    </div>
  )
}

function Tile({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-3">
      <div className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</div>
      <div className={`mono mt-1 text-xl font-semibold ${tone ?? 'text-zinc-100'}`}>{value}</div>
    </div>
  )
}

function ModulePage({ moduleId }: { moduleId: string }) {
  const m = findModule(moduleId)!
  const { state } = useAppState()
  const easy = m.questions.filter((q) => q.kind === 'easy').length
  const hard = m.questions.length - easy
  return (
    <div>
      <div className="mono mb-2 text-xs text-zinc-500">MODULE {String(m.number).padStart(2, '0')}</div>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">{m.title}</h1>
      <p className="mb-6 text-zinc-400">{m.tagline}</p>
      <Paragraphs items={m.overview} />

      <h2 className="mb-3 mt-10 text-xs font-medium uppercase tracking-wider text-zinc-500">Lessons</h2>
      <div className="divide-y divide-zinc-800/80 overflow-hidden rounded-xl border border-zinc-800">
        {m.lessons.map((l, i) => {
          const done = !!state.completedLessons[lessonKey(m.id, l.id)]
          return (
            <a key={l.id} href={href.lesson(m.id, l.id)} className="flex items-center gap-4 bg-zinc-900/30 px-5 py-4 hover:bg-zinc-900/70">
              <span className={`mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${done ? 'bg-emerald-500/15 text-emerald-300' : 'bg-zinc-800 text-zinc-400'}`}>
                {done ? '✓' : i + 1}
              </span>
              <div className="flex-1">
                <div className="font-medium text-zinc-100">{l.title}</div>
                <div className="text-sm text-zinc-500">{l.hook}</div>
              </div>
              {l.sandbox && <span className="hidden rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300 md:inline">sandbox</span>}
              <span className="mono text-xs text-zinc-500">{l.minutes}m</span>
            </a>
          )
        })}
      </div>

      <a href={href.questions(m.id)} className="mt-6 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/30 px-5 py-4 hover:bg-zinc-900/70">
        <div>
          <div className="font-medium text-zinc-100">Question bank</div>
          <div className="text-sm text-zinc-500">
            {easy} easy, {hard} hard. Pressure mode available.
          </div>
        </div>
        <span className="text-sm text-sky-300">Drill</span>
      </a>
      <GoDeeper moduleId={m.id} />
    </div>
  )
}

function GoDeeper({ moduleId }: { moduleId: string }) {
  const picks = library.flatMap((s) => s.resources).filter((r) => r.topics.includes(moduleId)).slice(0, 6)
  if (!picks.length) return null
  return (
    <div className="mt-10">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">Go deeper: best outside resources</h2>
        <a href={href.library()} className="text-xs text-violet-300 hover:text-violet-200">
          Full library
        </a>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {picks.map((r) => (
          <a key={r.url + r.name} href={r.url} target="_blank" rel="noreferrer" className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-4 py-3 hover:border-zinc-700">
            <div className="text-sm font-medium text-zinc-100">{r.name}</div>
            <div className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-zinc-500">{r.why}</div>
          </a>
        ))}
      </div>
    </div>
  )
}

function ModuleQuestions({ moduleId }: { moduleId: string }) {
  const m = findModule(moduleId)!
  const items: QItem[] = useMemo(
    () =>
      m.questions.map((q) => ({
        moduleId: m.id,
        question: q,
        context: m.lessons.find((l) => l.id === q.lessonId)?.title,
      })),
    [m],
  )
  return (
    <div>
      <div className="mono mb-2 text-xs text-zinc-500">MODULE {String(m.number).padStart(2, '0')} · QUESTION BANK</div>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">{m.title}</h1>
      <p className="mb-8 text-zinc-400">Answer out loud before you reveal. Then be honest with the buttons: anything you miss goes to Weak Spots.</p>
      <QuestionSet items={items} />
    </div>
  )
}

function ErrorLog() {
  const { state } = useAppState()
  // Snapshot the queue on mount so nailing a question doesn't yank it away mid-review.
  const [items] = useState<QItem[]>(() =>
    modules.flatMap((m) =>
      m.questions
        .filter((q) => state.ratings[questionKey(m.id, q.id)]?.latest === 'missed')
        .sort((a, b) => (state.ratings[questionKey(m.id, b.id)]?.missCount ?? 0) - (state.ratings[questionKey(m.id, a.id)]?.missCount ?? 0))
        .map((q) => ({ moduleId: m.id, question: q, context: `M${m.number} · ${m.shortTitle}` })),
    ),
  )
  const stillMissed = items.filter((i) => state.ratings[questionKey(i.moduleId, i.question.id)]?.latest === 'missed').length

  return (
    <div>
      <div className="mono mb-2 text-xs text-rose-400">WEAK SPOTS</div>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-50">Error Log</h1>
      <p className="mb-6 max-w-2xl text-zinc-400">
        Every question you marked "Missed / hesitated", most-missed first. Drill them until you can mark them "Nailed it". Nailed questions leave the
        queue the next time you open this page.
      </p>
      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">
          Empty. Either you are cracked or you haven't drilled yet. Head to any module's question bank.
        </p>
      ) : (
        <>
          <div className="mb-6 text-sm text-zinc-400">
            <span className="mono text-rose-400">{stillMissed}</span> still open, <span className="mono text-emerald-400">{items.length - stillMissed}</span> cleared this
            session.
          </div>
          <QuestionSet items={items} showFilters={false} />
        </>
      )}
    </div>
  )
}

function NotFound() {
  return (
    <div className="text-zinc-400">
      Page not found.{' '}
      <a className="text-sky-300" href={href.home()}>
        Go home
      </a>
    </div>
  )
}
