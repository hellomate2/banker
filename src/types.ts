// Content schema shared by every module data file.
//
// Inline markup supported in any prose string (rendered by <Rich />):
//   **bold**        emphasis for the key idea in a sentence
//   `mono`          numbers, formulas, line items (rendered in monospace)
//   +{text}         green delta (increase / cash inflow)
//   -{text}         red delta (decrease / cash outflow)

export type SandboxId =
  | 'three-statement'
  | 'ev-bridge'
  | 'football-field'
  | 'dcf'
  | 'accretion-dilution'
  | 'paper-lbo'

export interface WorkedStep {
  /** What we are doing in this step, in plain English. */
  label: string
  /** The arithmetic, shown in monospace. Optional for pure-logic steps. */
  math?: string
  /** One-line why. */
  note?: string
}

export interface WorkedExample {
  title: string
  /** The setup: "Company has $100 revenue, 20% tax rate..." */
  setup: string
  steps: WorkedStep[]
  /** The one sentence to remember. */
  takeaway: string
}

export interface Term {
  term: string
  definition: string
}

export interface Lesson {
  id: string
  title: string
  /** Estimated minutes (10-15). */
  minutes: number
  /** One-line "why this exists in the real world". */
  hook: string
  /** Stage 1: short paragraphs (2-3 sentences each), no jargon first. */
  intuition: string[]
  /** A memorable analogy or real-company example. */
  analogy?: { title: string; body: string[] }
  /** Formal vocabulary, introduced only after the intuition. */
  terms: Term[]
  /** Stage 2: worked numeric examples. */
  worked: WorkedExample[]
  /** Optional interactive sandbox embedded in stage 2. */
  sandbox?: SandboxId
  /** What to try in the sandbox. */
  sandboxPrompt?: string
  /** Short "lock it in" list shown at the end of the lesson. */
  keyPoints: string[]
}

export interface EasyQuestion {
  id: string
  kind: 'easy'
  lessonId: string
  prompt: string
  /** The full answer, as short paragraphs or bullet-like lines. */
  answer: string[]
  /** "Say this out loud": a ~30-second interview script. */
  script: string
}

export interface HardQuestion {
  id: string
  kind: 'hard'
  lessonId: string
  prompt: string
  /** 30-second crisp answer. */
  direct: string
  /** Step-by-step math or logic. */
  steps: string[]
  /** What weak candidates say that gets them dinged. */
  trap: string
}

export type Question = EasyQuestion | HardQuestion

// ---------------------------------------------------------------- Cheat sheet
// Dense, printable reference. Every string supports the same inline markup.
export type CheatItem =
  | { kind: 'formula'; label: string; formula: string; note?: string }
  | { kind: 'rule'; text: string }
  | { kind: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { kind: 'qa'; q: string; a: string }

export interface CheatSheetSection {
  title: string
  items: CheatItem[]
}

export interface Module {
  id: string
  number: number
  title: string
  shortTitle: string
  tagline: string
  /** 2-3 short paragraphs: why this module matters in interviews. */
  overview: string[]
  lessons: Lesson[]
  questions: Question[]
  /** Printable one-stop reference for this module. */
  cheatSheet?: CheatSheetSection[]
  /** Where the content was researched from (shown on the cheat sheet page). */
  sources?: { name: string; url?: string }[]
}

// ---------------------------------------------------------------- Library
// Curated external resources, shown on the Library page.
export type ResourceKind = 'guide' | 'book' | 'course' | 'tool' | 'data' | 'forum' | 'video' | 'news' | 'podcast' | 'filing'

export interface Resource {
  name: string
  url: string
  kind: ResourceKind
  cost: 'free' | 'paid' | 'freemium'
  /** Why it is worth your time, in one or two sentences (own words). */
  why: string
  /** Optional: the specific page, chapter or section to start with. */
  startWith?: string
  /** Module ids this maps to, e.g. ['accounting', 'dcf'], or 'recruiting'. */
  topics: string[]
}

export interface ResourceSection {
  title: string
  blurb: string
  resources: Resource[]
}
