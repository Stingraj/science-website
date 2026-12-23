import { useSyncExternalStore } from 'react'
export interface Route { path: string[]; query: URLSearchParams; key: string }
/** The folder this site is served from. The pages of the atlas lie in folders of their own and say so with a base element. */
export const ROOT = new URL('.', document.querySelector('base')?.href ?? location.href.split(/[?#]/)[0]).href
/** Built sites have a file for every page of the atlas, so those have addresses without a hash. The development server has not. */
const REAL = import.meta.env.PROD, atlas = (p: string) => /^\/?atlas(?=[/?]|$)/.test(p), file = () => location.href.split(/[?#]/)[0].slice(ROOT.length)
const parse = (): Route => {
  const h = location.hash.replace(/^#\/?/, ''), f = file(), real = !h && atlas(f), [p, q] = real ? [f.replace(/(^|\/)index\.html$|\.html$/, ''), location.search.slice(1)] : h.split('?'), safe = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
  return { path: p.split('/').filter(Boolean).map(safe), query: new URLSearchParams(q ?? ''), key: real ? `${p}?${q}` : h }
}
let cur = parse(); const subs = new Set<() => void>(), look = () => { const n = parse(); if (n.key !== cur.key) { cur = n; subs.forEach(f => f()) } }
addEventListener('hashchange', look); addEventListener('popstate', look)
export const useRoute = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => cur)
export const route = () => cur
/** What to put into a link, so that it can be opened in a new tab, copied and found by search engines. */
export const address = (to: string) => { const p = to.replace(/^#?\/?/, ''); if (!REAL || !atlas(p)) return `#/${p}`; const [a, q] = p.split('?'); return `${ROOT}${a.replace(/\/$/, '')}.html${q ? `?${q}` : ''}` }
export const go = (to: string) => {
  const a = address(to), f = file(); if (a.startsWith('#') && (f === '' || f === 'index.html')) { location.hash = a.slice(1); return }
  if (!document.querySelector('base')) { const b = document.createElement('base'); b.href = ROOT; document.head.prepend(b) } /* from here on the address may lie in a folder */
  history.pushState(null, '', a.startsWith('#') ? `${ROOT}${location.search.includes('quality=') ? location.search : ''}${a}` : a); look()
}
addEventListener('click', (e: MouseEvent) => {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null; if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
  const h = a.getAttribute('href')!, f = file(), real = h.startsWith(`${ROOT}atlas`); if (!real && !(h.startsWith('#/') && f !== '' && f !== 'index.html')) return
  e.preventDefault(); go(real ? h.slice(ROOT.length).replace(/\.html(?=\?|$)/, '') : h)
})
const media = new Map<string, MediaQueryList>()
export const useMedia = (q: string) => useSyncExternalStore(f => { let m = media.get(q); if (!m) media.set(q, (m = matchMedia(q))); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, () => (media.get(q) ?? matchMedia(q)).matches)
