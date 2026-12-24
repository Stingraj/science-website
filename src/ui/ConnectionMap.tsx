import { useMemo, useState } from 'react'
import { DEPARTMENTS, LABS, type LabEntry } from '@/catalog'
import type { Link } from '@/connections'
import { go } from '@/router'
import { tint } from './ConnectionCard'

const W = 1400, FLOOR = 372, PAD = 34, GAP = 46
/** Every laboratory on one line, from the smallest thing to the largest, and every film as arcs between the laboratories it walks through. */
export function ConnectionMap({ films, all, at, pick }: { films: Link[]; all: Link[]; at: string; pick: (lab: string) => void }) {
  const [hot, setHot] = useState<string | null>(null)
  const { X, rank, first } = useMemo(() => {
    const used = new Set(all.flatMap(c => c.labs)), L = LABS.filter(l => used.has(l.id)), sized = L.filter(l => l.scale !== null).sort((a, b) => a.scale! - b.scale! || a.title.localeCompare(b.title)), ideas = L.filter(l => l.scale === null), step = (W - 2 * PAD - GAP) / Math.max(1, L.length - 1), X = new Map<string, number>()
    sized.forEach((l, i) => X.set(l.id, PAD + i * step)); ideas.forEach((l, i) => X.set(l.id, PAD + GAP + (sized.length + i) * step)); return { X, rank: [...sized, ...ideas], first: ideas[0]?.id }
  }, [all])
  const marks = useMemo(() => { const M: [number, string][] = [[-15, 'nucleus'], [-9, 'molecule'], [-5, 'cell'], [0, 'you'], [7, 'planet'], [13, 'Solar System'], [21, 'galaxy']], S = rank.filter(l => l.scale !== null) as (LabEntry & { scale: number })[]; return M.map(([s, n]) => { const near = S.reduce((a, b) => (Math.abs(b.scale - s) < Math.abs(a.scale - s) ? b : a), S[0]); return near && [X.get(near.id)!, n] as const }).filter(Boolean) }, [rank, X])
  const arc = (a: number, b: number) => { const r = Math.abs(b - a) / 2, h = Math.min(FLOOR - 26, r * 0.92); return `M${a} ${FLOOR}C${a} ${FLOOR - h * 1.33} ${b} ${FLOOR - h * 1.33} ${b} ${FLOOR}` }
  const focus = all.find(c => c.id === hot), shown = at ? LABS.find(l => l.id === at) : undefined, lit = new Set(films.map(c => c.id))
  /* All films of the laboratory, whatever shelf or search is chosen besides. */
  const through = all.filter(c => c.labs.includes(at)).length
  return <figure className="c-map" onPointerLeave={() => setHot(null)}><svg viewBox={`0 0 ${W} 452`} role="group" aria-label="Laboratories from the smallest to the largest, with the films as arcs between them">
    {all.map(c => <g key={c.id} className={`c-arc ${lit.has(c.id) ? '' : 'dim'} ${hot === c.id ? 'hot' : ''}`} onPointerEnter={() => setHot(c.id)} onClick={() => go(`/connections/${c.id}`)}>{c.labs.slice(1).map((l, i) => { const a = X.get(c.labs[i])!, b = X.get(l)!; return <g key={i} style={{ '--accent': tint(l) } as React.CSSProperties}><path className="grip" d={arc(a, b)} /><path d={arc(a, b)} /></g> })}</g>)}
    <line x1={PAD - 12} x2={W - PAD + 12} y1={FLOOR} y2={FLOOR} className="c-floor" />
    {rank.map(l => { const n = all.filter(c => c.labs.includes(l.id)).length; return <g key={l.id} className={`c-lab ${at === l.id ? 'on' : ''} ${focus?.labs.includes(l.id) ? 'hot' : ''}`} style={{ '--accent': tint(l.id) } as React.CSSProperties} transform={`translate(${X.get(l.id)} ${FLOOR})`} role="button" tabIndex={0} aria-pressed={at === l.id} aria-label={`${l.title}, ${n} ${n === 1 ? 'film' : 'films'}`} onClick={() => pick(at === l.id ? '' : l.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(at === l.id ? '' : l.id) } }}><rect x={-9} y={-12} width={18} height={34} fill="transparent" /><circle r={3 + Math.sqrt(n) * 0.9} /><title>{l.title}</title></g> })}
    {marks.map(([x, n]) => <text key={n} x={x} y={FLOOR + 34} textAnchor="middle">{n}</text>)}{first && <text x={X.get(first)! + 40} y={FLOOR + 34} textAnchor="middle">ideas</text>}
  </svg><figcaption aria-live="polite">{focus ? <><b>{focus.title}</b><span>{focus.labs.map(l => LABS.find(q => q.id === l)!.title).join(', then ')}</span></> : shown ? <><b>{shown.title}</b><span>{through} {through === 1 ? 'film passes' : 'films pass'} through this laboratory. <button type="button" className="as-link" onClick={() => pick('')}>Show all</button></span></> : <><b>{all.length} films between {rank.length} laboratories</b><span>Each arc is a crossing in a film. Touch an arc to see its film, or a dot to see all films of a laboratory.</span></>}</figcaption>
    <p className="c-key">{DEPARTMENTS.map(d => <span key={d.id} style={{ '--accent': d.accent } as React.CSSProperties}>{d.name}</span>)}</p></figure>
}
