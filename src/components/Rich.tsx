import { Fragment, type ReactNode } from 'react'

// Tiny inline markup renderer. See src/types.ts for the syntax.
const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\+\{[^}]+\}|-\{[^}]+\})/g

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN)
  return (
    <>
      {parts.map((p, i) => {
        let node: ReactNode = p
        if (p.startsWith('**') && p.endsWith('**')) {
          node = <strong className="font-semibold text-zinc-50">{p.slice(2, -2)}</strong>
        } else if (p.startsWith('`') && p.endsWith('`') && p.length > 1) {
          node = <code className="mono rounded bg-zinc-800/70 px-1 py-0.5 text-[0.88em] text-sky-200">{p.slice(1, -1)}</code>
        } else if (p.startsWith('+{') && p.endsWith('}')) {
          node = <span className="mono font-medium text-emerald-400">{p.slice(2, -1)}</span>
        } else if (p.startsWith('-{') && p.endsWith('}')) {
          node = <span className="mono font-medium text-rose-400">{p.slice(2, -1)}</span>
        }
        return <Fragment key={i}>{node}</Fragment>
      })}
    </>
  )
}

export function Paragraphs({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((t, i) => (
        <p key={i} className="leading-relaxed text-zinc-300">
          <Rich text={t} />
        </p>
      ))}
    </div>
  )
}
