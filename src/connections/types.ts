import type { Params } from '@/core/experiment'
import { minutes, crossing, type Reads, type Script, type Shot, type Topic } from '@/topics/types'
import { read } from './numbers'
import type { SourceKey } from './sources'

/** The shelves. */
export const THEMES = [
  ['sizes', 'From the smallest to the largest', 'Change the size and see what stays and what does not.'],
  ['laws', 'One law, many places', 'The same rule at work in things that seem to have nothing in common.'],
  ['body', 'Your body is physics', 'Breath, heartbeat, sight and warmth, followed down to the atoms.'],
  ['earth', 'Our planet', 'What keeps the Earth warm, shielded and alive.'],
  ['sky', 'Reading the sky', 'How we learn about places nobody can visit.'],
  ['machines', 'Machines and nature', 'What we built, and what nature had built before.'],
  ['maths', 'Mathematics that nature uses', 'Ideas made of thought alone that turned up in the world.'],
  ['quantum', 'Quantum things you know', 'The strange rules behind quite ordinary things.'],
  ['life', 'Life', 'How matter came to eat, move, inherit and heal.'],
  ['big', 'Big questions', 'Time, mass, the unseen and the end.'],
] as const
export type ThemeId = (typeof THEMES)[number][0]

/** A shot whose claim is checked. In these films every shot says something that the running experiment can confirm or refute. */
export type Proven = Shot & { holds: (r: Reads, p: Params) => boolean }
export interface Act {
  lab: string; preset?: string; set?: Params
  /** What the narrator says on the way into this laboratory. Every act but the first has one. */
  over?: string
  /** What the common idea looks like in this place, in a few words. */
  here: string
  shots: Proven[]
}
/** A number in the text and where it comes from: a value worked out here, or the source it was read from. */
export type Sum = [phrase: string, from: number | SourceKey]
export interface Connection {
  id: string; theme: ThemeId; title: string; line: string; level: 1 | 2 | 3
  /** The common idea in one sentence. */
  thread: string
  acts: Act[]
  yours: Topic['yours']; deep: string; ask: Topic['ask']; src: SourceKey[]; sums: Sum[]; also?: string[]
}
/** The film as the player reads it: all shots in a row, and where each laboratory begins. */
export function script(c: Connection): Script {
  let from = 0; const legs = c.acts.map(a => { const l = { from, lab: a.lab, preset: a.preset, set: a.set, over: a.over }; from += a.shots.length; return l })
  return { id: c.id, lab: c.acts[0].lab, title: c.title, shots: c.acts.flatMap(a => a.shots), yours: c.yours, legs }
}
export const length = (c: Connection) => minutes({ shots: c.acts.flatMap(a => a.shots) }) + c.acts.reduce((a, q) => a + crossing({ from: 0, lab: q.lab, over: q.over }), 0) / 60
/** Every sentence a reader or listener meets, with the live numbers taken out. */
export const wording = (c: Connection) => [c.title, c.line, c.thread, ...c.acts.flatMap(a => [a.over ?? '', a.here, ...a.shots.flatMap(s => [s.title, s.say])]), c.yours.text, read(c.deep), c.ask.q, ...c.ask.a, c.ask.why].map(s => s.replace(/\{[^}]*\}(\s+(hundred|thousand|million|billion|trillion)(?:ths?)?\b)*/g, ' '))
