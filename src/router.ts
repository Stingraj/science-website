import { useSyncExternalStore } from 'react'
export interface Route { path: string[]; query: URLSearchParams; key: string }
const parse = (): Route => { const h = location.hash.replace(/^#\/?/, ''), [p, q] = h.split('?'); return { path: p.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q ?? ''), key: h } }
let cur = parse(); const subs = new Set<() => void>()
addEventListener('hashchange', () => { cur = parse(); subs.forEach(f => f()) })
export const useRoute = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => cur)
export const go = (to: string) => { location.hash = to.replace(/^#/, '') }
const media = new Map<string, MediaQueryList>()
export const useMedia = (q: string) => useSyncExternalStore(f => { let m = media.get(q); if (!m) media.set(q, (m = matchMedia(q))); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, () => (media.get(q) ?? matchMedia(q)).matches)
