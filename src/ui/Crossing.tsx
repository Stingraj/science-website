import { useEffect, useRef, useState } from 'react'
import { DEPARTMENTS, type LabEntry } from '@/catalog'

const LO = -20, HI = 26, at = (s: number) => `${((s - LO) / (HI - LO)) * 100}%`
const MARKS: [number, string][] = [[-15, 'atomic nucleus'], [-10, 'atom'], [-5, 'cell'], [0, 'you'], [7, 'Earth'], [13, 'Solar System'], [21, 'galaxy']]
const WORD = ['', 'ten', 'a hundred', 'a thousand', 'ten thousand', 'a hundred thousand', 'a million', 'ten million', 'a hundred million', 'a billion', 'ten billion', 'a hundred billion', 'a trillion'], sup = (n: number) => String(n).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c])
/** How far it is from the size of one laboratory to the size of the next, in words. */
export function leap(a: number | null, b: number | null) {
  if (a === null || b === null) return a === b ? 'From one idea to the next' : b === null ? 'From a thing to an idea' : 'From an idea to a thing'
  const n = Math.round(Math.abs(b - a)); return n < 1 ? 'About the same size' : `About ${n < WORD.length ? WORD[n] : `10${sup(n)}`} times ${b > a ? 'larger' : 'smaller'}`
}
/** The way from one laboratory to the next. The last picture grows or shrinks away, and a marker travels along the sizes of all things. */
export function Crossing({ from, to, still, off }: { from: LabEntry; to: LabEntry; still: HTMLCanvasElement | null; off?: boolean }) {
  const hold = useRef<HTMLDivElement>(null), [gone, setGone] = useState(false), a = from.scale, b = to.scale, way = a === null || b === null || Math.abs(b - a) < 0.5 ? 'fade' : b < a ? 'in' : 'out', tint = (l: LabEntry) => DEPARTMENTS.find(d => d.id === l.dept)!.accent
  useEffect(() => { if (still && hold.current) hold.current.replaceChildren(still) }, [still])
  useEffect(() => { const t = setTimeout(() => setGone(true), 60); return () => clearTimeout(t) }, [])
  const now = gone ? b : a, x = (now ?? a ?? b ?? 3), here = gone ? to : from
  return <div className={`xing ${way} ${off ? 'off' : ''}`} aria-hidden="true"><div className="xing-still" ref={hold} />
    <div className="xing-map"><p className="xing-leap">{leap(a, b)}</p>
      <div className={`xing-rule ${a === null && b === null ? 'none' : ''}`}><ol>{MARKS.map(([s, n]) => <li key={s} style={{ left: at(s) }}><span>{n}</span></li>)}</ol>{Array.from({ length: HI - LO + 1 }, (_, i) => <i key={i} style={{ left: at(LO + i) }} />)}
        <b className={now === null ? 'idea' : ''} style={{ left: at(x), '--accent': tint(here) } as React.CSSProperties}><span style={{ transform: `translateX(-${((x - LO) / (HI - LO)) * 100}%)` }}>{here.title}</span></b></div></div></div>
}
