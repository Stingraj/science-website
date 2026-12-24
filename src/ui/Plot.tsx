import { useCallback, useId, useMemo, useRef, useState } from 'react'
import { PALETTE } from '@/core/colors'
import type { Series } from '@/core/experiment'
import { fmt, sup } from '@/core/units'
import { save, seriesCSV, slug } from '@/core/files'
import { Icon, Sub } from './kit'

export interface PlotProps { title: string; x: string; y: string; series: Series[]; height?: number; xLog?: boolean; yLog?: boolean; xMin?: number; xMax?: number; yMin?: number; yMax?: number; mark?: number | null; note?: string; compact?: boolean; bands?: { x: ArrayLike<number>; lo: ArrayLike<number>; hi: ArrayLike<number>; name: string }[]; cats?: string[]; onPoint?: (s: number, i: number) => void; hideTitle?: boolean }
export function ticks(lo: number, hi: number, n: number, log?: boolean): number[] {
  if (log) { const a = Math.ceil(Math.log10(lo) - 1e-9), b = Math.floor(Math.log10(hi) + 1e-9), s = Math.max(1, Math.ceil((b - a) / n)); const t: number[] = []; for (let i = a; i <= b; i += s) t.push(10 ** i); return t.length > 1 ? t : [lo, hi] }
  const r = (hi - lo) / n || 1, p = 10 ** Math.floor(Math.log10(r)), fits = (k: number) => Math.floor(hi / (k * p) + 1e-9) - Math.ceil(lo / (k * p) - 1e-9) + 1, s = ([10, 5, 2.5, 2, 1, 0.5].find(k => fits(k) >= Math.min(3, n)) ?? 0.5) * p, t: number[] = []; for (let v = Math.ceil(lo / s - 1e-9) * s; v <= hi + s * 1e-6; v += s) t.push(Math.abs(v) < s * 1e-9 ? 0 : +v.toPrecision(12)); return t
}
const digits = (t: number[]) => { const m = Math.max(...t.map(Math.abs)), s = t.length > 1 ? Math.abs(t[1] - t[0]) : m || 1; return Math.min(9, Math.max(3, Math.ceil(Math.log10((m || 1) / s)) + 2)) }
const W = 640, pow = (v: number) => { const e = Math.log10(v); return Math.abs(e - Math.round(e)) < 1e-9 && Math.abs(e) > 3 ? `10${sup(Math.round(e))}` : fmt(v, 3) }
/** SVG chart used everywhere in the application: one y axis, legend for two or more series, crosshair, table view and vector export. */
export function Plot(o: PlotProps) {
  const id = useId(), svg = useRef<SVGSVGElement>(null), [hover, setHover] = useState<number | null>(null), [table, setTable] = useState(false), [box, setBox] = useState(W)
  const eye = useRef<ResizeObserver | null>(null), watch = useCallback((e: HTMLDivElement | null) => { eye.current?.disconnect(); if (!e) return; const f = () => { const q = e.clientWidth; if (q > 0) setBox(b => (Math.abs(q - b) > 1 ? q : b)) }; f(); (eye.current = new ResizeObserver(f)).observe(e) }, [])
  const H = o.height ?? 230, w = box, S = o.series.filter(s => s.x.length)
  const d = useMemo(() => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; const bars = S.some(s => s.kind === 'bars' || s.kind === 'area')
    const ok = (v: number, log?: boolean) => Number.isFinite(v) && (!log || v > 0)
    for (const s of S) for (let i = 0; i < s.x.length; i++) { const a = s.x[i], b = s.y[i]; if (ok(a, o.xLog)) { if (a < x0) x0 = a; if (a > x1) x1 = a } if (ok(b, o.yLog)) { if (b < y0) y0 = b; if (b > y1) y1 = b } }
    for (const b of o.bands ?? []) for (let i = 0; i < b.x.length; i++) { if (b.lo[i] < y0) y0 = b.lo[i]; if (b.hi[i] > y1) y1 = b.hi[i] }
    if (!Number.isFinite(x0)) { x0 = o.xLog ? 1 : 0; x1 = o.xLog ? 10 : 1 } if (!Number.isFinite(y0)) { y0 = o.yLog ? 1 : 0; y1 = o.yLog ? 10 : 1 }
    if (bars && !o.yLog) { y0 = Math.min(0, y0); y1 = Math.max(0, y1) }
    const bw = bars && S[0].x.length > 1 ? Math.abs(S[0].x[1] - S[0].x[0]) : bars ? 1 : 0; if (S.some(s => s.kind === 'bars')) { x0 -= bw / 2; x1 += bw / 2 }
    if (!bars && !o.xLog && x1 > x0 && S.some(s => s.kind === 'dots')) { const p = (x1 - x0) * 0.02; x0 -= p; x1 += p } if (o.xLog && x0 > 0 && x1 > x0 && S.some(s => s.kind === 'dots')) { const p = (x1 / x0) ** 0.025; x0 /= p; x1 *= p }
    if (x1 === x0) { x0 -= 0.5; x1 += 0.5 } if (y1 === y0) { const p = Math.abs(y0) * 0.1 || 0.5; y0 -= p; y1 += p } else if (!o.yLog) { const p = (y1 - y0) * 0.06; if (!bars || y0 < 0) y0 -= p; y1 += p }
    x0 = o.xMin ?? x0; x1 = o.xMax ?? x1; y0 = o.yMin ?? y0; y1 = o.yMax ?? y1; const f = (a: number, b: number, log?: boolean) => (log ? (v: number) => (Math.log10(v) - Math.log10(a)) / (Math.log10(b) - Math.log10(a)) : (v: number) => (v - a) / (b - a))
    const tx = ticks(x0, x1, Math.max(3, Math.floor(w / 105)), o.xLog), ty = ticks(y0, y1, Math.max(3, Math.floor(H / 48)), o.yLog), len = Math.max(...ty.map(t => (o.yLog ? pow(t) : fmt(t, digits(ty))).length)), m = { l: Math.min(92, Math.max(44, 32 + len * 6)), r: 14, t: 10, b: 38 }
    const fx = f(x0, x1, o.xLog), fy = f(y0, y1, o.yLog), X = (v: number) => m.l + fx(v) * (w - m.l - m.r), Y = (v: number) => H - m.b - fy(v) * (H - m.t - m.b)
    return { x0, x1, y0, y1, X, Y, bw, tx, ty, m }
  }, [o.series, o.bands, o.xMin, o.xMax, o.yMin, o.yMax, o.xLog, o.yLog, w, H])
  const { X, Y, m } = d, color = (s: Series, i: number) => s.color ?? PALETTE[i % PALETTE.length]
  const path = (s: Series, close?: boolean) => { let p = '', pen = false; const n = s.x.length, st = Math.max(1, Math.floor(n / 1200)); let fx = 0, lx = 0; for (let i = 0; i < n; i += st) { const a = s.x[i], b = s.y[i]; if (!Number.isFinite(a) || !Number.isFinite(b) || (o.yLog && b <= 0) || (o.xLog && a <= 0)) { pen = false; continue } const px = X(a), py = Math.max(-2000, Math.min(3000, Y(b))); p += `${pen ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`; if (!pen) fx = px; lx = px; pen = true } return close && p ? `${p}L${lx.toFixed(1)} ${Y(Math.max(d.y0, 0)).toFixed(1)}L${fx.toFixed(1)} ${Y(Math.max(d.y0, 0)).toFixed(1)}Z` : p }
  const at = (e: React.PointerEvent) => { const b = svg.current!.getBoundingClientRect(), k = (e.clientX - b.left - m.l) / (w - m.l - m.r); if (k < -0.02 || k > 1.02) return setHover(null); setHover(o.xLog ? d.x0 * (d.x1 / d.x0) ** k : d.x0 + k * (d.x1 - d.x0)) }
  const tip = hover === null || !S.length ? null : S.map((s, i) => { let b = -1, bd = Infinity; const st = Math.max(1, Math.floor(s.x.length / 3000)); for (let j = 0; j < s.x.length; j += st) { const q = Math.abs(X(s.x[j]) - X(hover)); if (q < bd && Number.isFinite(s.y[j])) { bd = q; b = j } } return b < 0 || bd > 40 ? null : { s, i, j: b, x: s.x[b], y: s.y[b] } }).filter(t => t !== null)
  const tx = tip?.length ? X(tip[0].x) : 0, lab = (v: number) => (o.cats ? (o.cats[Math.round(v)] ?? '') : fmt(v, 4))
  const saveSVG = () => { const c = svg.current!.cloneNode(true) as SVGSVGElement; c.querySelectorAll('.hover').forEach(n => n.remove()); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', String(w)); c.setAttribute('height', String(H)); const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = 'text{font:11px Archivo,Helvetica,sans-serif;fill:#8c9bbd}.ax{fill:#c3cde4}.grid{stroke:#96b4ff;stroke-opacity:.12}svg{background:#080f21}'; c.prepend(st); save(`${slug(o.title)}.svg`, new XMLSerializer().serializeToString(c), 'image/svg+xml') }
  const saveCSV = () => save(`${slug(o.title)}.csv`, seriesCSV(S.map(s => ({ name: s.name, x: o.x, y: o.y, xs: s.x, ys: s.y }))), 'text/csv')
  return <figure className={`plot ${o.compact ? 'compact' : ''}`} aria-labelledby={id}>
    <figcaption id={id} className={o.hideTitle ? 'bare' : ''}><strong>{o.title}</strong><span className="plot-tools"><button type="button" title={table ? 'Show chart' : 'Show values as a table'} aria-label={table ? 'Show chart' : 'Show values as a table'} onClick={() => setTable(!table)}><Icon name={table ? 'chart' : 'table'} size={15} /></button><button type="button" title="Save as SVG" aria-label="Save chart as SVG" disabled={!S.length || table} onClick={saveSVG}>SVG</button><button type="button" title="Save values as CSV" aria-label="Save values as CSV" disabled={!S.length} onClick={saveCSV}>CSV</button></span></figcaption>
    {S.length > 1 && !(S.length > 6 && S.every((s, i) => color(s, i) === color(S[0], 0))) && <ul className="legend">{S.map((s, i) => <li key={s.name + i}><i style={{ background: color(s, i) }} className={s.kind === 'dots' ? 'dot' : s.dash ? 'dash' : ''} /><span><Sub>{s.name}</Sub></span></li>)}</ul>}
    {table ? <div className="plot-table" style={{ maxHeight: H }} tabIndex={0}><table><thead><tr><th>{o.x}</th>{S.map((s, i) => <th key={i}>{s.name}</th>)}</tr></thead><tbody>{S[0] && Array.from({ length: Math.min(200, S[0].x.length) }, (_, i) => { const k = Math.floor((i * S[0].x.length) / Math.min(200, S[0].x.length)); return <tr key={i}><td>{lab(S[0].x[k])}</td>{S.map((s, j) => <td key={j}>{fmt(s.y[Math.min(k, s.y.length - 1)], 5)}</td>)}</tr> })}</tbody></table></div>
    : <div className="plot-box" ref={watch}>
      <svg ref={svg} viewBox={`0 0 ${w} ${H}`} height={H} role="img" aria-label={`${o.title}. ${o.y} against ${o.x}.`} onPointerMove={at} onPointerLeave={() => setHover(null)} onClick={() => tip?.length && o.onPoint?.(tip[0].i, tip[0].j)}>
        <clipPath id={`${id}c`}><rect x={m.l} y={m.t - 3} width={Math.max(1, w - m.l - m.r)} height={H - m.t - m.b + 6} /></clipPath>
        {d.ty.map(t => <g key={t}><line className="grid" x1={m.l} x2={w - m.r} y1={Y(t)} y2={Y(t)} /><text x={m.l - 7} y={Y(t) + 3.5} textAnchor="end">{o.yLog ? pow(t) : fmt(t, digits(d.ty))}</text></g>)}
        {o.cats ? o.cats.map((c, i) => <text key={i} x={X(i)} y={H - m.b + 15} textAnchor="middle">{c}</text>) : d.tx.map(t => <g key={t}><line className="grid" x1={X(t)} x2={X(t)} y1={H - m.b} y2={H - m.b + 4} /><text x={X(t)} y={H - m.b + 15} textAnchor="middle">{o.xLog ? pow(t) : fmt(t, digits(d.tx))}</text></g>)}
        <text className="ax" x={(w + m.l - m.r) / 2} y={H - 5} textAnchor="middle"><Sub svg>{o.x}</Sub></text><text className="ax" transform={`translate(12 ${(H - m.b + m.t) / 2}) rotate(-90)`} textAnchor="middle"><Sub svg>{o.y}</Sub></text>
        <g clipPath={`url(#${id}c)`}>
          {(o.bands ?? []).map((b, i) => { let p = ''; for (let j = 0; j < b.x.length; j++) p += `${j ? 'L' : 'M'}${X(b.x[j]).toFixed(1)} ${Y(b.hi[j]).toFixed(1)}`; for (let j = b.x.length - 1; j >= 0; j--) p += `L${X(b.x[j]).toFixed(1)} ${Y(b.lo[j]).toFixed(1)}`; return <path key={i} d={p + 'Z'} fill={PALETTE[0]} fillOpacity={0.16}><title>{b.name}</title></path> })}
          {S.map((s, i) => { const c = color(s, i); if (s.kind === 'bars') { const n = S.filter(q => q.kind === 'bars').length, j = S.filter(q => q.kind === 'bars').indexOf(s), bw = Math.max(1, ((X(d.x0 + d.bw) - X(d.x0)) - 2) / n), z = Y(Math.max(d.y0, 0)); return <g key={i} fill={c}>{Array.from(s.x, (v, k) => { const y = Y(s.y[k]); return s.y[k] ? <rect key={k} x={X(v) - ((X(d.x0 + d.bw) - X(d.x0)) - 2) / 2 + j * bw} y={Math.min(y, z)} width={Math.max(0.6, bw - (n > 1 ? 2 : 0))} height={Math.abs(z - y)} rx={bw > 9 ? 2 : 0} /> : null })}</g> }
            if (s.kind === 'dots') { const n = Math.max(...S.filter(q => q.kind === 'dots').map(q => q.x.length)), st = Math.max(1, Math.floor(n / 2500)), r = n > 600 ? 1.7 : n > 150 ? 2.6 : 4; return <g key={i} fill={c} fillOpacity={n > 600 ? 0.6 : 0.9} stroke="#080f21" strokeWidth={n > 600 ? 0 : 1}>{Array.from({ length: Math.floor((s.x.length - 1) / st) + 1 }, (_, k) => k * st).map(k => Number.isFinite(s.y[k]) && Number.isFinite(s.x[k]) ? <circle key={k} cx={X(s.x[k])} cy={Y(s.y[k])} r={r} /> : null)}</g> }
            return <g key={i}>{s.kind === 'area' && <path d={path(s, true)} fill={c} fillOpacity={0.18} />}<path d={path(s)} fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" strokeDasharray={s.dash ? '5 4' : undefined} /></g> })}
          {o.mark != null && Number.isFinite(o.mark) && <line x1={X(o.mark)} x2={X(o.mark)} y1={m.t} y2={H - m.b} stroke="#e8effc" strokeOpacity={0.55} strokeDasharray="3 3" />}
        </g>
        {!S.length && <text x={w / 2} y={H / 2} textAnchor="middle">Press play to collect data</text>}
        {tip && tip.length > 0 && <g className="hover" pointerEvents="none"><line x1={tx} x2={tx} y1={m.t} y2={H - m.b} stroke="#96b4ff" strokeOpacity={0.45} />{tip.map(t => <circle key={t.i} cx={X(t.x)} cy={Y(t.y)} r={4.5} fill={color(t.s, t.i)} stroke="#080f21" strokeWidth={2} />)}</g>}
      </svg>
      {tip && tip.length > 0 && <div className="tip" style={tx > w * 0.55 ? { right: w - tx + 12 } : { left: tx + 12 }}><b>{lab(tip[0].x)}</b>{tip.map(t => <span key={t.i}><i style={{ background: color(t.s, t.i) }} />{S.length > 1 && t.s.name}<em>{fmt(t.y, 4)}</em></span>)}</div>}
    </div>}
    {o.note && <p className="note">{o.note}</p>}
  </figure>
}
