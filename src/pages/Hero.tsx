import { useEffect, useRef, useState } from 'react'
import type { Traverse as T, Stop } from '@/core/traverse'
import { lab, LABS } from '@/catalog'
import { Btn, EvidenceTag, ScaleRuler } from '@/ui/kit'

const FROM = -10, TO = 22, HOME = 7.25
const EARTH: Stop = { id: 'earth', at: HOME, title: 'Earth, right now', text: 'Lit by the Sun exactly as it is at this moment. The lights on the dark side are cities. The clouds are a composite, not today’s weather.', evidence: 'published', lab: 'solar' }
/** The scale traverse: one 3D scene that zooms from an electron to the Milky Way. */
export function Hero() {
  const host = useRef<HTMLDivElement>(null), tr = useRef<T | null>(null), [s, setS] = useState(HOME), [stop, setStop] = useState<Stop>(EARTH), [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading'), all = useRef<Stop[]>([EARTH])
  useEffect(() => {
    let dead = false, undo = () => {}
    void (async () => {
      const [{ UniverseEngine, webglAvailable }, { Traverse }] = await Promise.all([import('@/core/engine'), import('@/core/traverse')]); if (dead || !host.current) return
      if (!webglAvailable()) return setState('failed')
      const e = new UniverseEngine(host.current); e.background('#0a1430', '#03060f'); e.studio(0.62, 1.35); e.setBloom(0.28, 0.72, 0.6); e.canvas.setAttribute('aria-label', '3D view of the object at this scale. Drag to turn it.')
      const t = new Traverse(e); tr.current = t; all.current = t.stops; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; t.idle = calm; let last = NaN, id = ''
      t.onStop = (o, v) => { if (o.id !== id) { id = o.id; setStop(o) } if (Math.abs(v - last) > 0.015 || (v === t.goal && v !== last)) { last = v; setS(v) } }
      const frame = () => { const w = innerWidth; e.setInsets(w > 1080 ? w * 0.34 : 0, 0, w > 1080 ? 40 : 56, w > 1080 ? 96 : 84) }, ro = new ResizeObserver(frame); ro.observe(host.current); frame()
      const io = new IntersectionObserver(([x]) => { e.running = x.isIntersecting; if (x.isIntersecting) e.wake() }, { threshold: 0.05 }); io.observe(host.current)
      let intro = 0; e.tick = dt => { if (intro > 0 && t.goal === t.s && t.s > HOME) intro = 0; if (intro) { const k = Math.min(1, (performance.now() - intro) / 6500), q = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; t.jump(21.3 + (HOME - 21.3) * q); if (k === 1) { intro = 0; void t.preload() } } t.step(dt) }
      const stopIntro = () => { if (intro) { intro = 0; t.goal = t.s; void t.preload() } }; (t as any).halt = stopIntro
      if (import.meta.env.DEV) (window as any).__hero = t
      undo = () => { ro.disconnect(); io.disconnect(); t.dispose(); e.dispose(); tr.current = null }; e.running = true
      if (calm || e.software) { await t.load('earth'); if (dead) return; t.jump(HOME); setState('ready'); void t.preload() }
      else { t.jump(21.3); await t.load('galaxy'); if (dead) return; setState('ready'); await Promise.all(['stars', 'oort', 'solar', 'earth'].map(q => t.load(q))); if (dead) return; if (t.goal === 21.3) intro = performance.now() + 500 }
    })().catch(e => { console.warn('The opening scene could not start:', e); if (!dead) setState('failed') })
    return () => { dead = true; undo() }
  }, [])
  const to = (v: number) => { const t = tr.current; if (!t) return; (t as any).halt?.(); t.goal = Math.max(FROM, Math.min(TO, v)) }
  const order = all.current, i = order.findIndex(o => o.id === stop.id)
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-stage" ref={host}>{state === 'failed' && <p className="hero-fail">This browser cannot show 3D graphics, so the opening scene is missing. Turn on hardware acceleration or try another browser. The Scientific Computing laboratories work without it.</p>}</div>
    <div className="hero-copy">
      <h1 id="hero-title"><span>Explore everything.</span> <span>Understand anything.</span> <span>Discover more.</span></h1>
      <p className="hero-lead">SCIENCE is an observatory in your browser: {LABS.length} laboratories where you can change an experiment and measure what happens.</p>
      <div className="hero-stop" aria-live="polite"><h2>{stop.title}</h2><p>{stop.text}</p><div className="hero-act"><a className="btn primary" href={`#/lab/${stop.lab}`}>Open {lab(stop.lab)!.title}</a><EvidenceTag kind={stop.evidence} /></div></div>
    </div>
    <div className="hero-scale"><Btn icon="left" aria-label="Smaller object" disabled={i <= 0 || state !== 'ready'} onClick={() => to(order[i - 1].at)} /><ScaleRuler at={s} onChange={to} min={FROM} max={TO} /><Btn icon="right" aria-label="Larger object" disabled={i >= order.length - 1 || state !== 'ready'} onClick={() => to(order[i + 1].at)} /></div>
  </section>
}
