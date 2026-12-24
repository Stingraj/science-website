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
/** What the player needs. The pages of the atlas bring their own text and sources. */
export type Script = Pick<Topic, 'id' | 'lab' | 'title' | 'preset' | 'set' | 'shots' | 'yours'>
/** Seconds a shot stays: its own time, or the time it takes to read. */
export const lasts = (s: Shot) => s.secs ?? Math.max(6.5, 2.4 + s.say.replace(/\{[^}]*\}/g, '0000').length / 14)
export const minutes = (t: { shots: Shot[] }) => t.shots.reduce((a, s) => a + lasts(s), 0) / 60
/** The settings in force when shot i begins. */
export function settings(t: Script, base: Params, i: number): Params { const p = { ...base, ...t.set }; for (let k = 0; k <= i; k++) { const s = t.shots[k]; Object.assign(p, s.set); for (const [q, [a, b]] of Object.entries(s.ramp ?? {})) p[q] = k < i ? b : a } return p }
