import { useSyncExternalStore } from 'react'
export interface Route { path: string[]; query: URLSearchParams; key: string }
/** The folder this site is served from. The pages of the atlas, the theory and the connections lie in folders of their own and say so with a base element. */
export const ROOT = new URL('.', document.querySelector('base')?.href ?? location.href.split(/[?#]/)[0]).href
/** Built sites have a file for every page of the atlas, every chapter of the theory and every connection, so those have addresses without a hash. The development server has not. */
const REAL = import.meta.env.PROD, filed = (p: string) => /^\/?(atlas|theory|connections)(?=[/?]|$)/.test(p), file = () => location.href.split(/[?#]/)[0].slice(ROOT.length)
const parse = (): Route => {
  const h = location.hash.replace(/^#\/?/, ''), f = file().replace(/(^|\/)index\.html$|\.html$/, ''), real = !h && filed(f), [p, q] = real ? [f, location.search.slice(1)] : h.split('?'), safe = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
  return { path: p.split('/').filter(Boolean).map(safe), query: new URLSearchParams(q ?? ''), key: real ? `${p}?${q}` : h }
}
let cur = parse(), steps = 0; const subs = new Set<() => void>(), look = () => { const n = parse(); if (n.key !== cur.key) { cur = n; steps++; subs.forEach(f => f()) } }
addEventListener('hashchange', look); addEventListener('popstate', look); history.scrollRestoration = 'manual'
/** Whether the visitor has moved on from the page first opened. */
export const moved = () => steps > 0
/** Remember how far this page was scrolled, for the way back. */
const mark = () => history.replaceState({ ...history.state, y: Math.round(scrollY) }, '')
/** Go to the top of a new page, or to the old place when coming back. The page may still be loading and grow. */
export function settle() {
  const y = (history.state?.y as number | undefined) ?? 0, key = cur.key, t0 = performance.now(); scrollTo(0, 0); if (!y) return; let off = false; const stop = () => { off = true }, on = ['wheel', 'touchstart', 'keydown', 'pointerdown']; on.forEach(n => addEventListener(n, stop, { once: true, passive: true }))
  const again = () => { if (off || cur.key !== key) return; scrollTo(0, y); if (Math.abs(scrollY - y) > 2 && performance.now() - t0 < 4000) requestAnimationFrame(again); else on.forEach(n => removeEventListener(n, stop)) }; again()
}
/** The picture quality asked for in the address stays while the visitor moves on. */
const quality = () => { const q = new URLSearchParams(location.search).get('quality'); return q ? `quality=${encodeURIComponent(q)}` : '' }
const keep = (a: string) => (quality() && !/[?&]quality=/.test(a) ? `${a}${a.includes('?') ? '&' : '?'}${quality()}` : a)
export const useRoute = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => cur)
export const route = () => cur
/** What to put into a link, so that it can be opened in a new tab, copied and found by search engines. */
export const address = (to: string) => { const p = to.replace(/^#?\/?/, ''); if (!REAL || !filed(p)) return `#/${p}`; const [a, q] = p.split('?'); return `${ROOT}${a.replace(/\/$/, '')}.html${q ? `?${q}` : ''}` }
export const go = (to: string) => {
  mark(); const a = address(to), f = file(); if (a.startsWith('#') && (f === '' || f === 'index.html')) { location.hash = a.slice(1); return }
  if (!document.querySelector('base')) { const b = document.createElement('base'); b.href = ROOT; document.head.prepend(b) } /* from here on the address may lie in a folder */
  history.pushState(null, '', a.startsWith('#') ? `${ROOT}${quality() && `?${quality()}`}${a}` : keep(a)); look()
}
/** Write the state of a page into its address without leaving it. */
export const note = (to: string) => { const a = address(to); history.replaceState(history.state, '', a.startsWith('#') ? `${location.pathname}${location.search}${a}` : keep(a)); cur = parse() }
addEventListener('click', (e: MouseEvent) => {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null; if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
  const h = a.getAttribute('href')!, real = h.startsWith(ROOT) && filed(h.slice(ROOT.length).replace(/\.html(?=[?#]|$)/, '')); if (!real && !h.startsWith('#/')) return; if (!real && !document.querySelector('base')) return mark() /* a plain link inside this page */
  e.preventDefault(); go(real ? h.slice(ROOT.length).replace(/\.html(?=\?|$)/, '') : h)
})
const media = new Map<string, MediaQueryList>()
export const useMedia = (q: string) => useSyncExternalStore(f => { let m = media.get(q); if (!m) media.set(q, (m = matchMedia(q))); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, () => (media.get(q) ?? matchMedia(q)).matches)
