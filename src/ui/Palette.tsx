import { useEffect, useMemo, useRef, useState } from 'react'
import { DEPARTMENTS, LABS } from '@/catalog'
import { TOTAL } from '@/atlas/names'
import { plain, search, type Hit } from '@/atlas/ui/find'
import { whole } from '@/atlas/text'
import { go } from '@/router'
import { CONNECTIONS } from '@/connections'
import { TOPICS } from '@/topics'
import { CHAPTERS } from '@/theory'
import { useWorkspace } from '@/workspace/store'
import { Icon } from './kit'

let show: (() => void) | null = null
export const openPalette = () => show?.()
const PAGES = [['Home', '/'], ['Atlas: every object on one map', '/atlas'], ['Theory: physics from the ground up', '/theory'], [`Topics: ${TOPICS.length} films`, '/topics'], [`Connections: ${CONNECTIONS.length} films across subjects`, '/connections'], ['Learn: guided explorations', '/learn'], ['Workspace', '/workspace'], ['Compare runs', '/compare'], ['About the evidence labels', '/about'], ['Credits and licences', '/about/credits']]
/** Search over laboratories, films, chapters, objects of the atlas, projects and pages. Opens with Ctrl or Command K, or the slash key. */
export function Palette() {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [i, setI] = useState(0), d = useRef<HTMLDialogElement>(null), list = useRef<HTMLUListElement>(null), projects = useWorkspace(s => s.projects)
  show = () => { setQ(''); setI(0); setOpen(true) }
  useEffect(() => { const f = (e: KeyboardEvent) => { const t = e.target as HTMLElement, typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable; if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey)) { e.preventDefault(); show?.() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => { if (open) d.current?.showModal(); else d.current?.close() }, [open])
  const [things, setThings] = useState<{ q: string; L: Hit[] }>({ q: '', L: [] }); useEffect(() => { if (!open || plain(q).length < 2) return; let live = true; void search(q, 24).then(r => live && setThings({ q, L: r.hits })).catch(() => {}); return () => { live = false } }, [q, open])
  const hits = useMemo(() => {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean), items = [...LABS.map(l => ({ t: l.title, s: DEPARTMENTS.find(x => x.id === l.dept)!.name, to: `/lab/${l.id}`, k: `${l.title} ${l.group} ${l.tags} ${l.blurb}`.toLowerCase(), c: DEPARTMENTS.find(x => x.id === l.dept)!.accent })), ...TOPICS.map(t => ({ t: t.title, s: 'Film', to: `/topic/${t.id}`, k: `${t.title} ${t.line}`.toLowerCase(), c: DEPARTMENTS.find(x => x.id === t.dept)!.accent })), ...CONNECTIONS.map(c => ({ t: c.title, s: 'Connection', to: `/connections/${c.id}`, k: `${c.title} ${c.line} ${c.thread}`.toLowerCase(), c: '#c9d6f5' })), ...CHAPTERS.map(c => ({ t: c.title, s: 'Theory', to: `/theory/${c.id}`, k: `${c.title} ${c.line} ${c.words.map(q => q[0]).join(' ')}`.toLowerCase(), c: '#5b95ff' })), ...DEPARTMENTS.map(x => ({ t: x.name, s: 'Department', to: `/dept/${x.id}`, k: x.name.toLowerCase(), c: x.accent })), ...PAGES.map(([t, to]) => ({ t, s: 'Page', to, k: t.toLowerCase(), c: '' })), ...projects.map(p => ({ t: p.name, s: 'Your project', to: `/workspace/${p.id}`, k: p.name.toLowerCase(), c: '' }))]
    const own = items.map(x => ({ x, n: w.every(v => x.k.includes(v)) ? w.reduce((n, v) => n + (x.t.toLowerCase().startsWith(v) ? 4 : x.t.toLowerCase().includes(v) ? 2 : 1), 1) : 0 })).filter(h => h.n).sort((a, b) => b.n - a.n).map(h => h.x), me = plain(q), real = me.length < 2 || things.q !== q ? [] : things.L.map(h => ({ t: h.name, s: h.one, to: `/atlas/${h.kind}/${h.id}`, k: '', c: h.color, same: plain(h.name) === me }))
    return [...real.filter(h => h.same), ...own.slice(0, real.length ? 16 : 40), ...real.filter(h => !h.same)]
  }, [q, projects, things])
  const pick = (n: number) => { const h = hits[n]; if (h) { setOpen(false); go(h.to) } }
  useEffect(() => { list.current?.children[i]?.scrollIntoView({ block: 'nearest' }) }, [i])
  return <dialog className="palette" ref={d} aria-label="Find a laboratory or a film" onCancel={e => { e.preventDefault(); setOpen(false) }} onClose={() => { if (!d.current?.open) setOpen(false) }} onClick={e => e.target === d.current && setOpen(false)}>{open && <><div className="palette-in"><Icon name="search" /><input autoFocus role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={hits[i] ? `hit-${i}` : undefined} aria-label="Find a laboratory, film, object, project or page" placeholder={`Try gravity, heart, or any of ${whole(TOTAL)} real things`} value={q} onChange={e => { setQ(e.target.value); setI(0) }} onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setI(v => Math.max(0, Math.min(hits.length - 1, v + (e.key === 'ArrowDown' ? 1 : -1)))) } else if (e.key === 'Enter') pick(i) }} /></div>
    {hits.length ? <ul id="palette-list" role="listbox" ref={list} aria-label="Results">{hits.map((h, n) => <li key={h.to} id={`hit-${n}`} role="option" aria-selected={n === i} onPointerMove={() => n !== i && setI(n)} onClick={() => pick(n)}><i style={{ background: h.c || 'var(--dim)' }} /><span>{h.t}</span><small>{h.s}</small></li>)}</ul> : <p className="palette-none">Nothing matches “{q}”. Try a broader word, such as light, cell or data.</p>}</>}</dialog>
}
