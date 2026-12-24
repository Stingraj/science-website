import type { Cam } from '@/core/director'
import type { Params, Reference } from '@/core/experiment'
export type Reads = Record<string, any>
export interface Shot {
  title: string
  /** What the narrator says. {key} is read from the running laboratory, {key:2} with that many digits, {p.key} is a setting. */
  say: string
  cam?: Cam
  /** Settings that change at the start, and settings that glide from one value to another during the shot. */
  set?: Params; ramp?: Record<string, [number, number]>
  play?: boolean; speed?: number
  /** Start the model again, and run it for this many of its own seconds before the shot begins. */
  reset?: boolean; skip?: number
  /** Readings, a graph and an equation to show beside the picture. */
  show?: string[]; chart?: string; eq?: string
  /** Notes pinned to places in the scene. */
  tags?: [string, NonNullable<Cam['at']>][]
  /** Something the narration claims, checked by the tests at the end of the shot. */
  holds?: (r: Reads, p: Params) => boolean
  secs?: number
}
export interface Topic {
  id: string; lab: string; title: string
  /** One sentence for the library and for search results. */
  line: string
  /** 1 needs nothing, 2 helps to have met the idea, 3 goes deep. */
  level: 1 | 2 | 3
  preset?: string; set?: Params; shots: Shot[]
  yours: { text: string; keys: string[]; set?: Params }
  /** The longer explanation, Markdown with $mathematics$. */
  deep: string
  ask: { q: string; a: string[]; right: number; why: string }
  src: Reference[]; also?: string[]
}
/** One stretch of a film that walks through several laboratories: the shots from here on are filmed in this one. */
export interface Leg { from: number; lab: string; preset?: string; set?: Params; /** What the narrator says on the way here. */ over?: string }
/** What the player needs. The pages of the atlas bring their own text and sources, the connections several laboratories. */
export type Script = Pick<Topic, 'id' | 'lab' | 'title' | 'preset' | 'set' | 'shots' | 'yours'> & { legs?: Leg[] }
export const legsOf = (t: Script): Leg[] => t.legs ?? [{ from: 0, lab: t.lab, preset: t.preset, set: t.set }]
/** In which stretch of the film a shot lies. */
export const legAt = (t: Script, i: number) => Math.max(0, legsOf(t).findLastIndex(q => q.from <= i))
/** Seconds a sentence needs to be read. */
export const reading = (say: string) => 2.4 + say.replace(/\{[^}]*\}/g, '0000').length / 14
/** Seconds a shot stays: its own time, or the time it takes to read. */
export const lasts = (s: Shot) => s.secs ?? Math.max(6.5, reading(s.say))
/** Seconds on the way from one laboratory to the next. */
export const crossing = (l: Leg) => (l.over ? Math.max(4.5, 1.4 + l.over.length / 17) : 0)
/** Length of a film with everything between its shots, up to shot i. */
export const until = (t: Script, i = t.shots.length) => t.shots.slice(0, i).reduce((a, s) => a + lasts(s), 0) + legsOf(t).reduce((a, l) => a + (l.from <= Math.min(i, t.shots.length - 1) ? crossing(l) : 0), 0)
export const minutes = (t: { shots: Shot[] }) => t.shots.reduce((a, s) => a + lasts(s), 0) / 60
/** The settings in force when shot i begins. */
export function settings(t: Script, base: Params, i: number): Params { const l = legsOf(t)[legAt(t, i)], p = { ...base, ...l.set }; for (let k = l.from; k <= i; k++) { const s = t.shots[k]; Object.assign(p, s.set); for (const [q, [a, b]] of Object.entries(s.ramp ?? {})) p[q] = k < i ? b : a } return p }
