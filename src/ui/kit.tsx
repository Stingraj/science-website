import { useEffect, useId, useMemo, useRef, useState, type ReactNode, type ButtonHTMLAttributes } from 'react'
import katex from 'katex'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { EVIDENCE, type Evidence, type ParamDef, type Params, type Value } from '@/core/experiment'
import { fmt, SCALE_MARKS, length, sup } from '@/core/units'
import { useWorkspace } from '@/workspace/store'

const I: Record<string, string> = {
  play: 'M7 4.5v15l12-7.5z', pause: 'M8 5v14M16 5v14', reset: 'M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4', step: 'M6 5v14l9-7zM18 5v14', camera: 'M4 8h3l1.5-2.5h7L17 8h3v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4', record: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10',
  save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', share: 'M12 14V4M8.5 7 12 3.5 15.5 7M6 11v9h12v-9', export: 'M12 4v11M8 11l4 4 4-4M5 19.5h14', close: 'M6 6l12 12M18 6 6 18', menu: 'M4 7h16M4 12h16M4 17h16', search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13M15.5 15.5 20 20', sliders: 'M5 6h14M5 12h14M5 18h14M9 4v4M15 10v4M8 16v4', chart: 'M4 4v16h16M7 15l4-5 3 3 5-7', book: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  info: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16M12 11v5M12 8v.2', check: 'M5 12.5 10 17 19 7', plus: 'M12 5v14M5 12h14', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', copy: 'M8 8h11v12H8zM5 16V4h11', folder: 'M4 6h6l2 2h8v11H4z', table: 'M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14', up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', edit: 'M5 19l1-4L16 5l3 3L9 18z', history: 'M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4M12 8v4.5l3 2',
}
export const Icon = ({ name, size = 18 }: { name: string; size?: number }) => <svg viewBox="0 0 24 24" width={size} height={size} fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={name === 'pause' ? 2.6 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={I[name] ?? ''} /></svg>
export function Btn({ icon, children, tone, small, active, ...p }: { icon?: string; tone?: 'primary' | 'ghost' | 'danger'; small?: boolean; active?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) { return <button type="button" {...p} aria-pressed={active} className={`btn ${tone ?? ''} ${small ? 'small' : ''} ${!children ? 'icon' : ''} ${p.className ?? ''}`}>{icon && <Icon name={icon} size={small ? 16 : 18} />}{children && <span>{children}</span>}</button> }

/** Plain text with subscripts written as x_a or x_{ab}. */
export function Sub({ children, svg }: { children: string; svg?: boolean }) { return <>{children.split(/_(\{[^}]*\}|[A-Za-z0-9])/).map((t, i) => (i % 2 ? (svg ? [<tspan key={i} dy="3" fontSize="0.8em">{t.replace(/[{}]/g, '')}</tspan>, <tspan key={i + 'b'} dy="-3">{'\u200b'}</tspan>] : <sub key={i} className="s">{t.replace(/[{}]/g, '')}</sub>) : t))}</> }
export function Tex({ children, block }: { children: string; block?: boolean }) { const h = useMemo(() => katex.renderToString(children, { throwOnError: false, displayMode: block, output: 'htmlAndMathml', trust: false }), [children, block]); return <span className={block ? 'tex block' : 'tex'} dangerouslySetInnerHTML={{ __html: h }} /> }
/** Markdown with $…$ and $$…$$ mathematics. Sanitised before it reaches the page. */
export function Md({ children }: { children: string }) {
  const h = useMemo(() => { const M: string[] = [], key = (b: string, d: boolean) => { M.push(katex.renderToString(b, { throwOnError: false, displayMode: d, output: 'html' })); return `\u0001${M.length - 1}\u0002` }
    const t = children.replace(/\$\$([\s\S]+?)\$\$/g, (_, b) => key(b, true)).replace(/(?<![\\\w])\$([^$\n]+?)\$(?!\d)/g, (_, b) => key(b, false))
    return DOMPurify.sanitize(marked.parse(t, { async: false, gfm: true }) as string, { FORBID_TAGS: ['style', 'form', 'input', 'iframe'], ADD_ATTR: ['target'] }).replace(/\u0001(\d+)\u0002/g, (_, i) => M[+i]) }, [children])
  return <div className="md" dangerouslySetInnerHTML={{ __html: h }} />
}
export const EvidenceTag = ({ kind }: { kind: Evidence }) => <span className={`evidence ${kind}`} title={EVIDENCE[kind].means}><i />{EVIDENCE[kind].name}</span>

export function Field({ d, value, onChange, disabled }: { d: ParamDef; value: any; onChange: (v: Value) => void; disabled?: boolean }) {
  const id = useId(), [text, setText] = useState<string | null>(null)
  const label = <label htmlFor={id}>{d.label}{d.symbol && <em className="sym"><Sub>{d.symbol}</Sub></em>}</label>
  if (d.type === 'toggle') return <div className="field toggle"><button id={id} type="button" role="switch" aria-checked={!!value} disabled={disabled} onClick={() => onChange(!value)} className="switch"><i /></button>{label}{d.help && <small>{d.help}</small>}</div>
  if (d.type === 'select') return <div className="field">{label}<select id={id} value={String(value)} disabled={disabled} onChange={e => onChange(e.target.value)}>{d.options!.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>{d.help && <small>{d.help}</small>}</div>
  if (d.type === 'text') return <div className="field">{label}<input id={id} type="text" spellCheck={false} placeholder={d.placeholder} value={text ?? String(value)} disabled={disabled} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { onChange((e.target as HTMLInputElement).value); setText(null) } }} onBlur={() => { if (text !== null && text !== value) onChange(text); setText(null) }} />{d.help && <small>{d.help}</small>}</div>
  const min = d.min ?? 0, max = d.max ?? 1, v = Number(value), to = (x: number) => (d.log ? Math.log10(x) : x), from = (x: number) => (d.log ? +(10 ** x).toPrecision(4) : x), lo = to(min), hi = to(max), step = d.log ? (hi - lo) / 200 : (d.step ?? (hi - lo) / 100)
  const shown = d.format ? d.format(v) : fmt(v, 4)
  const commit = (s: string) => { const n = d.parse ? d.parse(s) : Number(s.replace('−', '-').replace(/\s/g, '')); if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n))); setText(null) }
  return <div className="field range" style={{ '--p': `${((to(v) - lo) / (hi - lo)) * 100}%` } as React.CSSProperties}>{label}
    <span className="num"><input type="text" inputMode="decimal" aria-label={`${d.label}, exact value`} disabled={disabled} value={text ?? shown} style={{ width: `${Math.max(6.4, Math.min(16, (text ?? shown).length) * 0.98 + 1.6)}ch` }} onFocus={e => { setText(d.parse && d.format ? d.format(v) : String(v)); requestAnimationFrame(() => e.target.select()) }} onChange={e => setText(e.target.value)} onBlur={e => text !== null && text !== String(v) ? commit(e.target.value) : setText(null)} onKeyDown={e => e.key === 'Enter' && (e.target as HTMLInputElement).blur()} />{d.unit && <span>{d.unit}</span>}</span>
    <input id={id} type="range" min={lo} max={hi} step={step} value={to(v)} disabled={disabled} aria-valuetext={`${d.format ? d.format(v) : fmt(v, 4)} ${d.unit ?? ''}`} onChange={e => onChange(from(+e.target.value))} />{d.help && <small>{d.help}</small>}</div>
}
export function ParamPanel({ defs, params, set }: { defs: ParamDef[]; params: Params; set: (k: string, v: Value) => void }) {
  const groups = useMemo(() => { const m = new Map<string, ParamDef[]>(); for (const d of defs) { const g = d.group ?? ''; if (!m.has(g)) m.set(g, []); m.get(g)!.push(d) } return [...m] }, [defs])
  return <>{groups.map(([g, L]) => { const on = L.filter(d => !d.when || d.when(params)); return on.length ? <fieldset key={g} className="params"><legend className={g ? '' : 'sr'}>{g || 'Parameters'}</legend>{on.map(d => <Field key={d.key} d={d} value={params[d.key]} onChange={v => set(d.key, v)} />)}</fieldset> : null })}</>
}

export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const r = useRef<HTMLDialogElement>(null); useEffect(() => { const d = r.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close() }, [open])
  return <dialog ref={r} className={wide ? 'wide' : ''} aria-label={title} onClose={onClose} onClick={e => { if (e.target === r.current) onClose() }}>{open && <div className="dialog"><header><h2>{title}</h2><Btn icon="close" aria-label="Close" onClick={onClose} /></header>{children}</div>}</dialog>
}
export function Menu({ label, icon, children, align = 'right' }: { label: string; icon?: string; children: ReactNode; align?: 'left' | 'right' }) {
  const [open, set] = useState(false), r = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!open) return; const f = (e: Event) => { if (!r.current?.contains(e.target as Node)) set(false) }, k = (e: KeyboardEvent) => { if (e.key === 'Escape') { set(false); r.current?.querySelector('button')?.focus() } }; addEventListener('pointerdown', f); addEventListener('keydown', k); return () => { removeEventListener('pointerdown', f); removeEventListener('keydown', k) } }, [open])
  return <div className={`menu ${align}`} ref={r}><Btn icon={icon} aria-expanded={open} aria-haspopup="true" onClick={() => set(!open)}>{label}</Btn>{open && <div className="menu-items" onClick={e => (e.target as HTMLElement).closest('button,a') && set(false)}>{children}</div>}</div>
}
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: [T, string][]; value: T; onChange: (t: T) => void; label: string }) { return <div className="tabs" role="tablist" aria-label={label}>{tabs.map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={k === value} tabIndex={k === value ? 0 : -1} onClick={() => onChange(k)} onKeyDown={e => { const i = tabs.findIndex(q => q[0] === value), d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length][0]; onChange(n); ((e.currentTarget.parentElement!.children[(i + d + tabs.length) % tabs.length]) as HTMLElement).focus() } }}>{t}</button>)}</div> }
export function Toasts() { const { toasts, dismiss } = useWorkspace(); return <div className="toasts" role="status" aria-live="polite">{toasts.map(t => <div key={t.id} className={`toast ${t.tone}`}><span>{t.text}</span>{t.link && <a href={t.link.href}>{t.link.text}</a>}<Btn icon="close" small aria-label="Dismiss" onClick={() => dismiss(t.id)} /></div>)}</div> }
export const Loading = ({ children }: { children: ReactNode }) => <div className="loading" role="status"><span className="orbit"><i /></span><p>{children}</p></div>
export const Empty = ({ title, children }: { title: string; children: ReactNode }) => <div className="empty"><h3>{title}</h3><div>{children}</div></div>

/** The platform's signature instrument: where a subject sits between a proton and the observable universe. */
export function ScaleRuler({ at, onChange, min = -16, max = 27, label = 'Size of the view' }: { at: number; onChange?: (v: number) => void; min?: number; max?: number; label?: string }) {
  const r = useRef<HTMLDivElement>(null), [wide, setWide] = useState(900), x = (v: number) => ((v - min) / (max - min)) * 100, marks = SCALE_MARKS.filter(m => m[0] >= min && m[0] <= max)
  useEffect(() => { if (!onChange || !r.current) return; const o = new ResizeObserver(([e]) => setWide(e.contentRect.width)); o.observe(r.current); return () => o.disconnect() }, [!onChange])
  const shown = useMemo(() => { const out: [number, string][] = [], room = (v: number, t: string) => { const c = (x(v) / 100) * wide, h = t.length * 3.5 + 7; return out.every(([b, u]) => Math.abs((x(b) / 100) * wide - c) > h + u.length * 3.5 + 7) }; for (const v of [0, 7, 21, -10, 13, -5, 17, -7, 3, -3, 27, -15, 23, 9, 11, -9]) { const m = marks.find(q => q[0] === v); if (m && room(m[0], m[1])) out.push(m) } return out }, [wide, min, max])
  const move = (e: React.PointerEvent) => { const b = r.current!.getBoundingClientRect(); onChange?.(Math.max(min, Math.min(max, min + ((e.clientX - b.left) / b.width) * (max - min)))) }
  const near = marks.reduce((a, b) => (Math.abs(b[0] - at) < Math.abs(a[0] - at) ? b : a))
  const inter = onChange ? { role: 'slider', tabIndex: 0, 'aria-label': label, 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': +at.toFixed(1), 'aria-valuetext': `${length(10 ** at)}, near ${near[1]}`, onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); move(e) }, onPointerMove: (e: React.PointerEvent) => e.buttons && move(e), onKeyDown: (e: React.KeyboardEvent) => { const d = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5, PageUp: 3, PageDown: -3 }[e.key] ?? (e.key === 'Home' ? min - at : e.key === 'End' ? max - at : 0); if (d) { e.preventDefault(); onChange(Math.max(min, Math.min(max, at + d))) } } } : { role: 'img', 'aria-label': `This view is about ${length(10 ** at)} across` }
  return <div className={`ruler ${onChange ? 'live' : ''}`} ref={r} {...(inter as object)}><div className="ruler-ticks">{Array.from({ length: max - min + 1 }, (_, i) => <i key={i} className={(i + min) % 3 === 0 ? 'major' : ''} style={{ left: `${x(i + min)}%` }}>{(i + min) % 3 === 0 && <b>10{sup(i + min)}</b>}</i>)}</div>{onChange && shown.map(([v, t]) => <span key={v} className={`ruler-mark ${Math.abs(v - at) < 0.8 ? 'near' : ''}`} style={{ left: `${x(v)}%` }}>{t}</span>)}<div className="ruler-hand" style={{ left: `${x(at)}%` }}><output>{length(10 ** at)}</output></div></div>
}
