import { useCallback, useEffect, useRef, useState } from 'react'
import { LABS } from '@/catalog'
import { ATLAS } from '@/atlas/names'
import { FAME } from './fame'
import { fmt } from '@/core/units'
import { address, go, useMedia } from '@/router'
import { Btn } from '@/ui/kit'

export type Index = Record<string, [id: string, name: string, size?: number | null, aka?: string][]>
interface Dot { k: number; i: number; x: number; y: number; id: string; name: string; rank: number }
/** From smaller than a nucleus to wider than the orbit of Saturn, in powers of ten of a metre. */
const LO = -15.6, HI = 13, FULL = HI - LO, NEAREST = 0.004
/** Which band each kind takes, as a share of the height, and how thick its cloud may get. */
const BAND: Record<string, [number, number]> = { star: [0.125, 0.2], exoplanet: [0.37, 0.27], planet: [0.545, 0.03], moon: [0.605, 0.07], asteroid: [0.76, 0.26], comet: [0.935, 0.07], nucleus: [0.47, 0.76], element: [0.47, 0.5], molecule: [0.47, 0.24] }
const UNITS: [number, string][] = [[-15, 'fm'], [-12, 'pm'], [-9, 'nm'], [-6, 'µm'], [-3, 'mm'], [0, 'm'], [3, 'km']]
/** A power of ten of metres in a unit people use. */
export function metres(x: number, digits = 2) { if (x >= 9) return x >= 11.6 ? `${fmt(10 ** (x - 11.174927), digits)} au` : `${fmt(10 ** (x - 9), digits)} million km`; const u = UNITS.findLast(q => x >= q[0] - 1e-9) ?? UNITS[0]; return `${fmt(10 ** (x - u[0]), digits)} ${u[1]}` }
const spin = (n: number) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
/** Every object as a dot. Where many share a size the cloud is thick, as in a drawing of grains thrown on a table. */
export function dots(index: Index): Dot[] {
  const out: Dot[] = []; ATLAS.forEach((k, ki) => {
    const L = (index[k.id] ?? []).map((q, i) => ({ q, i })).filter(z => typeof z.q[2] === 'number'), B = BAND[k.id]; if (!L.length || !B) return; const cell = 0.03, n = new Map<number, number>(); for (const { q } of L) { const c = Math.round(q[2]! / cell); n.set(c, (n.get(c) ?? 0) + 1) } const near = (c: number) => (n.get(c - 1) ?? 0) + 2 * (n.get(c) ?? 0) + (n.get(c + 1) ?? 0), top = Math.max(...[...n.keys()].map(near))
    for (const { q, i } of L) { const d = Math.sqrt(near(Math.round(q[2]! / cell)) / top); out.push({ k: ki, i, x: q[2]!, y: B[0] + (spin(i * 7919 + ki) - 0.5) * B[1] * (L.length < 30 ? 1 : Math.max(0.12, d)), id: q[0], name: q[1], rank: i }) }
  }); return out
}

export function SizeMap({ index, at }: { index: Index; at?: string | null }) {
  const touch = useMedia('(hover: none)')
  const cv = useRef<HTMLCanvasElement>(null), view = useRef({ a: LO, b: HI }), goal = useRef<{ a: number; b: number } | null>(null), D = useRef<Dot[]>([]), [tip, setTip] = useState<{ d: Dot; x: number; y: number } | null>(null), [span, setSpan] = useState({ a: LO, b: HI }), [said, setSaid] = useState(''), pick = useRef<Dot | null>(null), raf = useRef(0), moved = useRef(false)
  const X = (x: number, w: number) => ((x - view.current.a) / (view.current.b - view.current.a)) * w
  const draw = useCallback(() => {
    raf.current = 0; const c = cv.current; if (!c) return; const g = c.getContext('2d')!, r = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r) } g.setTransform(r, 0, 0, r, 0, 0); const v = view.current, q = goal.current
    if (q) { const f = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.16; v.a += (q.a - v.a) * f; v.b += (q.b - v.b) * f; if (Math.abs(q.a - v.a) + Math.abs(q.b - v.b) < (v.b - v.a) * 0.002) { v.a = q.a; v.b = q.b; goal.current = null; setSpan({ ...v }) } else raf.current = requestAnimationFrame(draw) }
    const W = v.b - v.a, zoom = FULL / W, H = h - 54; g.clearRect(0, 0, w, h); g.font = '12px "Archivo Variable",system-ui,sans-serif'; g.textBaseline = 'middle'
    /* the axis */
    const steps = [6, 3, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005], step = steps.findLast(s => (s / W) * w >= 74) ?? 6; g.textAlign = 'center'; for (let t = Math.ceil(v.a / step) * step; t <= v.b; t += step) { const x = X(t, w); g.strokeStyle = 'rgba(150,180,255,.1)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H + 6); g.stroke(); g.fillStyle = '#9eacca'; if (x > 26 && x < w - 26) g.fillText(metres(t, step < 0.05 ? 4 : step < 1 ? 3 : 2), x, H + 20) } g.strokeStyle = 'rgba(150,180,255,.3)'; g.beginPath(); g.moveTo(0, H + 6.5); g.lineTo(w, H + 6.5); g.stroke()
    /* the laboratories, on the same axis */
    for (const l of LABS) if (l.scale !== null && l.scale > v.a && l.scale < v.b) { const x = X(l.scale, w); g.fillStyle = 'rgba(158,172,202,.55)'; g.fillRect(x - 0.5, H + 2, 1, 9) }
    const size = Math.min(7, 1.85 + Math.log2(zoom) * 0.6), vis: Dot[] = [], dim = zoom < 3 ? 0.72 : 0.9
    for (const d of D.current) { if (d.x < v.a - W * 0.01 || d.x > v.b + W * 0.01) continue; vis.push(d) } ATLAS.forEach((k, ki) => { g.fillStyle = k.color; g.globalAlpha = dim; for (const d of vis) { if (d.k !== ki) continue; const x = X(d.x, w), y = d.y * H, s = k.n < 200 ? size * 1.35 + 0.5 : size; if (s < 2.1) g.fillRect(x - s / 2, y - s / 2, s, s); else { g.beginPath(); g.arc(x, y, s / 2 + 0.3, 0, 6.2832); g.fill() } } }); g.globalAlpha = 1
    /* names, the best known first, wherever there is room */
    const boxes: [number, number, number, number][] = [], fit = (x: number, y: number, tw: number, th = 16) => { const b: [number, number, number, number] = [x - 3, y - th / 2, x + tw + 3, y + th / 2]; if (b[0] < 2 || b[2] > w - 2 || b[1] < 0 || b[3] > H) return false; for (const o of boxes) if (b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) return false; boxes.push(b); return true }
    if (zoom < 2.6) ATLAS.forEach(k => { const B = BAND[k.id], L = D.current.filter(d => ATLAS[d.k] === k); if (!B || !L.length) return; let lo = 99, hi = -99; for (const d of L) { lo = Math.min(lo, d.x); hi = Math.max(hi, d.x) } g.font = '560 13px "Archivo Variable",system-ui,sans-serif'; const tw = g.measureText(k.many).width, small = k.dept === 'research', x = small ? Math.max(6, X((lo + hi) / 2, w) - tw / 2) : X(lo, w) - tw - 12, y = small ? H * (B[0] - B[1] / 2) - 14 : H * B[0]; if (x > 0 && fit(x, y, tw)) { g.fillStyle = k.color; g.textAlign = 'left'; g.fillText(k.many, x, y) } })
    g.font = '12.5px "Archivo Variable",system-ui,sans-serif'; g.textAlign = 'left'; const first = vis.filter(d => FAME[ATLAS[d.k].id]?.includes(d.id) || ATLAS[d.k].id === 'planet'), rest = vis.length < 1400 ? vis : vis.filter(d => d.rank < 60 * Math.sqrt(zoom)); let n = 0; for (const d of [...(pick.current ? [pick.current] : []), ...(zoom > 1.3 ? first : first.filter(d => FAME[ATLAS[d.k].id]?.indexOf(d.id) === 0 || ATLAS[d.k].id === 'planet')), ...(zoom > 2.2 ? rest : [])]) { if (n > 90) break; const x = X(d.x, w) + size / 2 + 5, y = d.y * H; if (fit(x, y, g.measureText(d.name).width)) { n++; g.lineWidth = 3.5; g.lineJoin = 'round'; g.strokeStyle = 'rgba(5,10,26,.88)'; g.strokeText(d.name, x, y); g.lineWidth = 1; g.fillStyle = d === pick.current ? '#ffffff' : '#e2eaf9'; g.fillText(d.name, x, y) } }
    if (pick.current) { const d = pick.current; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(X(d.x, w), d.y * H, size / 2 + 5, 0, 6.2832); g.stroke(); g.lineWidth = 1 }
  }, [])
  const ask = useCallback(() => { if (!raf.current) raf.current = requestAnimationFrame(draw) }, [draw])
  const to = useCallback((a: number, b: number, soft = true) => { let W = Math.min(FULL, Math.max(NEAREST, b - a)), m = (a + b) / 2; if (m - W / 2 < LO) m = LO + W / 2; if (m + W / 2 > HI) m = HI - W / 2; const q = { a: m - W / 2, b: m + W / 2 }; setSaid(''); if (soft) goal.current = q; else { goal.current = null; view.current = q; setSpan(q) } ask() }, [ask])
  const zoom = useCallback((f: number, x?: number, soft = true) => { const v = goal.current ?? view.current, W = v.b - v.a, c = x ?? (v.a + v.b) / 2, n = Math.min(FULL, Math.max(NEAREST, W * f)); to(c - ((c - v.a) / W) * n, c + ((v.b - c) / W) * n, soft) }, [to])
  useEffect(() => { D.current = dots(index); if (at) { const [k, id] = at.split('/'), d = D.current.find(q => ATLAS[q.k].id === k && q.id === id); if (d) { pick.current = d; to(d.x - 0.6, d.x + 0.6) } } ask() }, [index, at, ask, to])
  useEffect(() => { const o = new ResizeObserver(ask); o.observe(cv.current!); document.fonts?.ready.then(ask); return () => { o.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0 } }, [ask])
  const find = (x: number, y: number, reach: number) => { const c = cv.current!, w = c.clientWidth, H = c.clientHeight - 54; let best: Dot | null = null, m = reach * reach; for (const d of D.current) { const p = X(d.x, w) - x, q = d.y * H - y, e = p * p + q * q; if (e < m) { m = e; best = d } } return best }
  const open = (d: Dot, tab = false) => { const to = `/atlas/${ATLAS[d.k].id}/${d.id}`; if (tab) window.open(address(to), '_blank', 'noopener'); else go(to) }
  useEffect(() => {
    const c = cv.current!, P = new Map<number, [number, number]>(); let base = 0
    const xy = (e: PointerEvent | WheelEvent): [number, number] => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }, val = (x: number) => view.current.a + (x / c.clientWidth) * (view.current.b - view.current.a)
    const down = (e: PointerEvent) => { if (e.button) return; P.set(e.pointerId, xy(e)); moved.current = false; goal.current = null; if (P.size === 2) { const [a, b] = [...P.values()]; base = Math.abs(a[0] - b[0]) } if (e.pointerType !== 'touch') c.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      const p = xy(e), o = P.get(e.pointerId); if (!o) { const d = find(p[0], p[1], 16); c.style.cursor = d ? 'pointer' : 'grab'; setTip(d ? { d, x: X(d.x, c.clientWidth), y: d.y * (c.clientHeight - 54) } : null); return }
      if (P.size === 1) { const dx = p[0] - o[0]; if (!moved.current && Math.abs(dx) < 5) return; moved.current = true; setTip(null); const k = (dx / c.clientWidth) * (view.current.b - view.current.a); to(view.current.a - k, view.current.b - k, false); P.set(e.pointerId, p) }
      else { P.set(e.pointerId, p); const [a, b] = [...P.values()], n = Math.max(20, Math.abs(a[0] - b[0])); moved.current = true; if (base) zoom(base / n, val((a[0] + b[0]) / 2), false); base = n }
    }
    const up = (e: PointerEvent) => { const had = P.delete(e.pointerId); if (had && !moved.current && e.type === 'pointerup') { const p = xy(e), d = find(p[0], p[1], e.pointerType === 'touch' ? 24 : 17); if (d) { if (e.pointerType === 'touch' && pick.current !== d) { pick.current = d; setTip({ d, x: X(d.x, c.clientWidth), y: d.y * (c.clientHeight - 54) }); ask() } else open(d, e.ctrlKey || e.metaKey || e.shiftKey) } } }
    const middle = (e: MouseEvent) => { if (e.button !== 1) return; const b = c.getBoundingClientRect(), d = find(e.clientX - b.left, e.clientY - b.top, 17); if (d) { e.preventDefault(); open(d, true) } }, calm = (e: MouseEvent) => { if (e.button === 1) e.preventDefault() } /* no automatic scrolling */
    const wheel = (e: WheelEvent) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(Math.exp(e.deltaY * (e.deltaMode ? 0.05 : 0.0035)), val(xy(e)[0]), false); setTip(null) } else if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); const k = (e.deltaX / c.clientWidth) * (view.current.b - view.current.a); to(view.current.a + k, view.current.b + k, false); setTip(null) } }
    const twice = (e: MouseEvent) => { const b = c.getBoundingClientRect(); zoom(0.35, val(e.clientX - b.left)) }, off = () => setTip(null)
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', off); c.addEventListener('wheel', wheel, { passive: false }); c.addEventListener('dblclick', twice); c.addEventListener('auxclick', middle); c.addEventListener('mousedown', calm)
    return () => { c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); c.removeEventListener('pointerleave', off); c.removeEventListener('wheel', wheel); c.removeEventListener('dblclick', twice); c.removeEventListener('auxclick', middle); c.removeEventListener('mousedown', calm) }
  }, [to, zoom, ask])
  const near = (n: number) => { const v = goal.current ?? view.current, S = D.current.filter(d => d.x >= v.a && d.x <= v.b).sort((a, b) => a.x - b.x || a.k - b.k || a.i - b.i); if (!S.length) return; const i = pick.current ? S.indexOf(pick.current) : -1, d = S[i < 0 ? Math.floor(S.length / 2) : (i + n + S.length) % S.length]; pick.current = d; setSaid(`${d.name}, ${ATLAS[d.k].one}, ${metres(d.x)} wide`); ask() }
  const key = (e: React.KeyboardEvent) => { const v = goal.current ?? view.current, W = v.b - v.a, k = e.key; if (k === 'ArrowLeft' || k === 'ArrowRight') { const s = k === 'ArrowLeft' ? -0.2 : 0.2; to(v.a + s * W, v.b + s * W) } else if (k === '+' || k === '=') zoom(0.55, pick.current?.x); else if (k === '-') zoom(1.8); else if (k === 'Home') to(LO, HI); else if (k === 'ArrowDown' || k === 'ArrowUp') near(k === 'ArrowDown' ? 1 : -1); else if (k === 'Enter' && pick.current) open(pick.current); else return; e.preventDefault() }
  return <div className="size-map">
    <div className="kinds" role="group" aria-label="Show on the map">{ATLAS.filter(k => BAND[k.id]).map(k => <button key={k.id} type="button" style={{ '--c': k.color } as React.CSSProperties} onClick={() => { const L = D.current.filter(d => ATLAS[d.k] === k); let a = 99, b = -99; for (const d of L) { a = Math.min(a, d.x); b = Math.max(b, d.x) } to(a - Math.max(0.08, (b - a) * 0.12), b + Math.max(0.08, (b - a) * 0.12)) }}><i />{k.many}</button>)}<button type="button" onClick={() => { pick.current = null; to(LO, HI) }}>Everything</button></div>
    <div className="map-box"><canvas ref={cv} tabIndex={0} role="application" aria-label="Map of sizes. Left and right move, plus and minus zoom, up and down step from object to object, Enter opens the page." aria-describedby="map-said" onKeyDown={key} onFocus={() => { if (!pick.current) return; ask() }} />
      {tip && <a className="map-tip" ref={el => { if (!el) return; const w = el.offsetWidth / 2 + 4, W = cv.current!.clientWidth, x = Math.max(w, Math.min(W - w, tip.x)), low = tip.y < el.offsetHeight + 18; el.style.left = `${x}px`; el.style.transform = low ? 'translate(-50%,14px)' : '' }} href={address(`/atlas/${ATLAS[tip.d.k].id}/${tip.d.id}`)} tabIndex={-1} style={{ left: tip.x, top: tip.y, '--c': ATLAS[tip.d.k].color } as React.CSSProperties}><b>{tip.d.name}</b><span>{ATLAS[tip.d.k].one}, {metres(tip.d.x, 3)}</span></a>}
      <div className="map-act"><Btn icon="plus" aria-label="Zoom in" onClick={() => zoom(0.4)} /><Btn icon="minus" aria-label="Zoom out" onClick={() => zoom(2.5)} /></div></div>
    <p className="hint" id="map-said" role="status">{said || `From ${metres(span.a, 1)} to ${metres(span.b, 1)}. ${touch ? 'Drag sideways to move, spread two fingers to zoom, tap a dot for its name and again for its page.' : 'Drag to move, double-click or hold Ctrl and turn the wheel to zoom, click a dot to open its page.'} The short ticks at the bottom are the laboratories.`}</p>
  </div>
}
