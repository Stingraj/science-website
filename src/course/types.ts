import type { GuideStep, Params, Reference } from '@/core/experiment'
import type { Trap } from './answer'
import type { Given } from './lines'
export type Vals = Record<string, number>
/** One reading. of names the thing that was measured, when that is not x itself. */
export interface Pt { x: number | string; y: number; of?: number | string }
export interface Choice { q: string; a: string[]; right: number; why: string }
/** A series of readings: y is an instrument of the laboratory, x a setting or another instrument. */
export interface Table {
  x: string; y: string
  /** The setting to change, when x is an instrument: choose a planet, read its distance and its speed. */
  by?: string
  /** Settings worth trying, of by or of x. The laboratory can take these readings by itself. */
  at?: (number | string)[]
  /** For page laboratories, where one step may change several settings at once: all settings that belong to one value of at. x is then only a name. */
  put?: (v: number | string) => Params
  /** Names for the values of at. */
  say?: Record<string, string>
  /** How many readings to take when x is an instrument, such as a clock. */
  n?: number
  /** Seconds the model has to run before a reading means something. */
  run?: number
  /** Start the experiment anew for each reading, in laboratories that otherwise carry on when a setting changes. */
  fresh?: boolean
  set?: Params
  /** Said beside the table: when to read. */
  wait?: string
  /** A third column worked out from the other two. */
  also?: [label: string, f: (x: number, y: number) => number]
  /** Names for settings of page laboratories, which do not name their settings themselves. */
  names?: { x?: [string, string?]; y?: [string, string?] }
  log?: boolean
}
export interface Calc {
  /** The problem. {L:2} is the drawn number L with two digits. */
  q: string
  /** From, to, step. A new set of numbers is drawn each time. */
  v: Record<string, [number, number, number]>
  /** Numbers in between, used in the solution. */
  more?: (v: Vals) => Vals
  a: (v: Vals) => number
  u: string; tol?: number
  hint: string; sol: string
  traps?: Trap[]
  /** The same numbers in the laboratory. read is the instrument that shows the answer. */
  lab?: { set: (v: Vals) => Params; read: string; run?: number; tol?: number; as?: (reading: number, v: Vals) => number }
}
export interface Derive {
  goal: string
  /** Numbers for the test. Every right line holds for them, every wrong one does not. */
  given: Given; near?: number
  start: string
  steps: { ask: string; ok: [line: string, why: string]; no: [line: string, why: string][] }[]
  end: string
}
export interface Research {
  q: string; text: string
  guess: string[]; right: number
  t: Table; need?: number
  /** Which expectation do these readings support? null when they cannot tell. */
  find: (p: Pt[]) => { i: number | null; say: string }
  why: string
  /** What is not known, or where this stops being true. */
  open: string
  /** Beyond the sources of the laboratory itself, which are always shown. */
  src?: Reference[]
}
export interface Course {
  /** What one can do afterwards. */
  aim: string
  /** For laboratories without a guide of their own. */
  see?: GuideStep[]
  measure: { text: string; t: Table; ask: Choice; holds: (p: Pt[]) => boolean }
  calc: Calc[]
  derive: Derive
  research: Research
}
export type Courses = Record<string, Course>
