import { useCallback, useEffect, useState } from 'react'

export type Rating = 'nailed' | 'missed'

export interface RatingRecord {
  latest: Rating
  missCount: number
  nailCount: number
  updatedAt: number
}

export interface AppState {
  completedLessons: Record<string, number> // lessonKey -> timestamp
  ratings: Record<string, RatingRecord> // questionKey -> record
  pressureMode: boolean
}

const KEY = 'banker:v1'

const empty: AppState = { completedLessons: {}, ratings: {}, pressureMode: false }

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<AppState>
    return { ...empty, ...parsed }
  } catch {
    return empty
  }
}

type Listener = (s: AppState) => void
let state: AppState = typeof localStorage === 'undefined' ? empty : load()
const listeners = new Set<Listener>()

function setState(next: AppState) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage full or blocked: keep in-memory state */
  }
  listeners.forEach((l) => l(next))
}

export function useAppState() {
  const [s, setS] = useState(state)
  useEffect(() => {
    listeners.add(setS)
    return () => {
      listeners.delete(setS)
    }
  }, [])

  const toggleLesson = useCallback((key: string) => {
    const done = { ...state.completedLessons }
    if (done[key]) delete done[key]
    else done[key] = Date.now()
    setState({ ...state, completedLessons: done })
  }, [])

  const rate = useCallback((key: string, rating: Rating) => {
    const prev = state.ratings[key]
    const rec: RatingRecord = {
      latest: rating,
      missCount: (prev?.missCount ?? 0) + (rating === 'missed' ? 1 : 0),
      nailCount: (prev?.nailCount ?? 0) + (rating === 'nailed' ? 1 : 0),
      updatedAt: Date.now(),
    }
    setState({ ...state, ratings: { ...state.ratings, [key]: rec } })
  }, [])

  const setPressure = useCallback((on: boolean) => {
    setState({ ...state, pressureMode: on })
  }, [])

  const reset = useCallback(() => setState(empty), [])

  return { state: s, toggleLesson, rate, setPressure, reset }
}

export const lessonKey = (moduleId: string, lessonId: string) => `${moduleId}/${lessonId}`
export const questionKey = (moduleId: string, questionId: string) => `${moduleId}/${questionId}`
