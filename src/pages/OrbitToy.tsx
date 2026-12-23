import { useEffect, useRef, useState } from 'react'
import { NBody } from '@/science/nbody'
import { elements } from '@/science/orbital'
import { shareURL } from '@/core/export'

/** A working two- or three-body experiment, solved with the same integrator as the Gravity Experiment. */
export function OrbitToy() {
  const cv = useRef<HTMLCanvasElement>(null), [v, setV] = useState(0.82), [ang, setAng] = useState(0), [third, setThird] = useState(false), sim = useRef<{ b: NBody; trail: number[]; path: number[]; hit: boolean } | null>(null), hold = useRef(false), P = useRef({ v, ang, third }); P.current = { v, ang, third }
  const a = (ang * Math.PI) / 180, vel = [Math.sin(a) * v, Math.cos(a) * v, 0] as [number, number, number], el = elements(1, [1, 0, 0], vel), e = el.e
  const make = () => { const q = P.current, t = (q.ang * Math.PI) / 180, m = [1, 1e-6, q.third ? 0.35 : 0], c = q.third ? 2.35 : 90, w = Math.sqrt(1.35 / c), x = q.third ? 0.35 / 1.35 : 0; return new NBody(m, [[-c * x, 0, 0], [1 - c * x, 0, 0], [c * (1 - x), 0, 0]], [[0, -w * x * (q.third ? 1 : 0), 0], [Math.sin(t) * q.v, Math.cos(t) * q.v - w * x * (q.third ? 1 : 0), 0], [0, q.third ? w * (1 - x) : 0, 0]], 1, 0.012) }
  const reset = () => { const b = make(), path: number[] = [], T = P.current.third ? 9 : 14; for (let t = 0; t < T; t += 0.02) { path.push(b.x[3], b.x[4]); for (let i = 0; i < 4; i++) b.step(0.005); const d = Math.hypot(b.x[3] - b.x[0], b.x[4] - b.x[1]); if (d < 0.06 || d > 9) break } sim.current = { b: make(), trail: [], path, hit: false } }
  useEffect(reset, [v, ang, third])
  useEffect(() => {
    const c = cv.current!, g = c.getContext('2d')!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let raf = 0, seen = false, last = 0
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) { last = 0; raf = requestAnimationFrame(draw) } }); io.observe(c)
    function draw(now: number) {
      if (!seen) return; const r = c.getBoundingClientRect(), k = Math.min(2, devicePixelRatio), W = r.width, H = r.height; if (c.width !== Math.round(W * k)) { c.width = Math.round(W * k); c.height = Math.round(H * k) } g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H)
      const s = sim.current!, b = s.b, dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; if (!hold.current && !s.hit) for (let i = 0; i < 24; i++) { b.step((dt * 1.35) / 24, 'yoshida4'); if (i % 6 === 0) { s.trail.push(b.x[3], b.x[4]); if (s.trail.length > 5200) s.trail.splice(0, 2) } if (Math.hypot(b.x[3] - b.x[0], b.x[4] - b.x[1]) < 0.06) s.hit = true }
      const z = Math.min(W, H) / 5.3, ox = W * 0.44, oy = H / 2, X = (x: number) => ox + x * z, Y = (y: number) => oy - y * z
      g.strokeStyle = 'rgba(150,180,255,.09)'; g.lineWidth = 1; for (const q of [1, 2, 3, 4]) { g.beginPath(); g.arc(X(b.x[0]), Y(b.x[1]), q * z, 0, 7); g.stroke() }
      g.strokeStyle = 'rgba(180,205,255,.38)'; g.lineWidth = 1; g.setLineDash([2, 5]); g.beginPath(); for (let i = 0; i < s.path.length; i += 2) g.lineTo(X(s.path[i]), Y(s.path[i + 1])); g.stroke(); g.setLineDash([])
      const n = s.trail.length / 2; g.lineWidth = 1.8; g.lineCap = 'round'; for (let i = 1; i < n; i += 5) { const j = Math.min(n - 1, i + 5); g.strokeStyle = `rgba(67,217,245,${(0.05 + 0.85 * (i / n)).toFixed(3)})`; g.beginPath(); g.moveTo(X(s.trail[i * 2 - 2]), Y(s.trail[i * 2 - 1])); for (let q = i; q <= j; q++) g.lineTo(X(s.trail[q * 2]), Y(s.trail[q * 2 + 1])); g.stroke() }
      const ball = (x: number, y: number, q: number, col: string, halo: number) => { const d = g.createRadialGradient(x, y, 0, x, y, q * halo); d.addColorStop(0, col); d.addColorStop(0.28, col + '66'); d.addColorStop(1, col + '00'); g.fillStyle = d; g.beginPath(); g.arc(x, y, q * halo, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill() }
      ball(X(b.x[0]), Y(b.x[1]), 11, '#ffc36b', 4.4); if (P.current.third) ball(X(b.x[6]), Y(b.x[7]), 7.5, '#ff9166', 4); if (!s.hit) ball(X(b.x[3]), Y(b.x[4]), 5.5, '#d9f6ff', 3.4)
      const { v, ang, third } = P.current, t = (ang * Math.PI) / 180, x0 = X(third ? 1 - 2.35 * (0.35 / 1.35) : 1), y0 = Y(0), L = v * z * 0.92, x1 = x0 + Math.sin(t) * L, y1 = y0 - Math.cos(t) * L; g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.beginPath(); g.arc(x1, y1, 8, 0, 7); g.fillStyle = '#03060f'; g.fill(); g.stroke(); g.beginPath(); g.arc(x0, y0, 3, 0, 7); g.fillStyle = '#fff'; g.fill()
      if (calm && !hold.current && s.trail.length > 4000) return; raf = requestAnimationFrame(draw)
    }
    return () => { seen = false; io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  const aim = (ev: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(), z = Math.min(r.width, r.height) / 5.3, x0 = r.left + r.width * 0.44 + (third ? 1 - 2.35 * (0.35 / 1.35) : 1) * z, y0 = r.top + r.height / 2, dx = ev.clientX - x0, dy = y0 - ev.clientY; return { v: Math.round((Math.hypot(dx, dy) / (z * 0.92)) * 100) / 100, ang: Math.round((Math.atan2(dx, dy) * 180) / Math.PI), near: Math.hypot(dx - Math.sin(a) * v * z * 0.92, dy - Math.cos(a) * v * z * 0.92) } }
  const say = third ? 'With a second star there is no formula. The path has to be computed step by step, and small changes grow.' : e < 0.02 ? 'A circle. Its falling and its sideways motion balance exactly.' : v * v >= 2 ? 'Fast enough to leave for ever. The path is open and never returns.' : el.a * (1 - e) < 0.06 ? 'Too slow. It falls into the star.' : `An ellipse with the star at one focus, as Kepler found in 1609.`
  return <div className="toy"><canvas ref={cv} role="img" aria-label="A planet moving around a star along the path set by the launch speed and direction below" onPointerDown={ev => { const q = aim(ev); if (q.near < 34) { hold.current = true; ev.currentTarget.setPointerCapture(ev.pointerId) } }} onPointerMove={ev => { if (hold.current) { const q = aim(ev); setV(Math.max(0, Math.min(1.8, q.v))); setAng(Math.max(-180, Math.min(180, q.ang))) } }} onPointerUp={() => { hold.current = false; reset() }} onPointerCancel={() => { hold.current = false }} />
    <div className="toy-panel"><p className="toy-say" aria-live="polite">{say}</p>
      <label><span>Launch speed <b>{v.toFixed(2)}</b> of a circular orbit</span><input type="range" min="0" max="1.8" step="0.01" value={v} onChange={x => setV(+x.target.value)} style={{ '--p': `${(v / 1.8) * 100}%` } as React.CSSProperties} /></label><label><span>Direction <b>{ang}°</b> from sideways</span><input type="range" min="-180" max="180" step="1" value={ang} onChange={x => setAng(+x.target.value)} style={{ '--p': `${((ang + 180) / 360) * 100}%` } as React.CSSProperties} /></label>
      <label className="check-row"><input type="checkbox" checked={third} onChange={x => setThird(x.target.checked)} />Add a second star</label>
      {!third && <dl><div><dt>Eccentricity</dt><dd>{e.toFixed(3)}</dd></div><div><dt>Closest approach</dt><dd>{v * v < 2 || Number.isFinite(el.a) ? Math.max(0, el.a * (1 - e)).toFixed(2) : '0.50'}</dd></div><div><dt>One lap</dt><dd>{v * v < 2 ? `${Math.sqrt(el.a ** 3).toFixed(2)} years` : 'never closes'}</dd></div></dl>}
      <p className="hint">Simulated with a fourth-order symplectic integrator. Distances in astronomical units, one Sun of mass.</p>
      <a className="btn" href={`#${shareURL('gravity', { setup: 'orbit', m1: 1, m2: 3e-6, d: 1, v: Math.min(1.7, v) }, 1).split('#')[1]}`}>Continue in the Gravity Experiment</a></div></div>
}
