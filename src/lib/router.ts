import { useEffect, useState } from 'react'

export type Route =
  | { page: 'home' }
  | { page: 'errors' }
  | { page: 'cheatsheet' }
  | { page: 'library' }
  | { page: 'lab'; sandbox?: string }
  | { page: 'module'; moduleId: string }
  | { page: 'lesson'; moduleId: string; lessonId: string }
  | { page: 'questions'; moduleId: string }

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts.length === 0) return { page: 'home' }
  if (parts[0] === 'errors') return { page: 'errors' }
  if (parts[0] === 'cheatsheet') return { page: 'cheatsheet' }
  if (parts[0] === 'library') return { page: 'library' }
  if (parts[0] === 'lab') return { page: 'lab', sandbox: parts[1] }
  const moduleId = parts[0]
  if (parts.length === 1) return { page: 'module', moduleId }
  if (parts[1] === 'questions') return { page: 'questions', moduleId }
  return { page: 'lesson', moduleId, lessonId: parts[1] }
}

export const href = {
  home: () => '#/',
  errors: () => '#/errors',
  cheatsheet: () => '#/cheatsheet',
  library: () => '#/library',
  lab: (id?: string) => (id ? `#/lab/${id}` : '#/lab'),
  module: (m: string) => `#/${m}`,
  lesson: (m: string, l: string) => `#/${m}/${l}`,
  questions: (m: string) => `#/${m}/questions`,
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => {
      setRoute(parseHash(window.location.hash))
      document.getElementById('main-scroll')?.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
