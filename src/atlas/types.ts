import type { Reference } from '@/core/experiment'
import type { DeptId } from '@/catalog'
import type { Script } from '@/topics/types'
/** Reads a data file by its name under public/data. The browser fetches it, the build and the tests read it from disk. */
export type Get = <T = any>(file: string) => Promise<T>
export type Row = Record<string, any>
export interface Thing { kind: string; id: string; name: string; /** Diameter in metres for the map of sizes. Null when nobody has measured it. */ size: number | null; /** Other names people search for, with | between them. */ aka?: string; row: Row }
/** Something every object of a kind can be compared by. */
export interface Measure { label: string; unit: string; /** A value in words, where number and unit do not read well side by side. */ show?: (v: number) => string; log?: boolean; of: (r: Row) => number | null | undefined; /** Words for a high and a low value: largest, smallest, larger, smaller. */ top: string; low: string; over: string; under: string; /** Whose value is known: "planets with a measured radius". */ who: string }
export interface Fact { label: string; value: string; note?: string; /** Name of a measure: shows where this one stands among all of its kind. */ m?: string }
export interface Near { why: string; list: [kind: string, id: string, name: string][] }
export interface PageText {
  title: string; /** What it is, in one sentence. */ line: string; about: string[]; facts: Fact[]
  /** What nobody has measured or published for this object. */
  unknown: string[]
  near: Near[]; film: Script; scene: Scene; visit: { lab: string; set?: Row; text: string }; src: Reference[]; how: string[]
}
export interface Kind { id: string; one: string; many: string; dept: DeptId; line: string; color: string; measures: Record<string, Measure>; load(get: Get): Promise<Thing[]>; page(t: Thing, all: Thing[]): PageText }

/** One closed path. Angles in degrees; missing angles mean that nobody knows how the orbit is turned. */
export interface Path { name: string; a: number; e: number; i?: number; node?: number; peri?: number; /** Days for one round. */ P: number; /** Julian date of the closest point. */ tp?: number; color: string; faint?: boolean }
export interface Ball { name: string; /** Radius in km. */ R: number; shape?: [number, number, number]; tex?: string; color: string; ring?: boolean; /** Seconds for one turn. */ spin?: number; plain?: boolean }
export interface OrbitScene {
  type: 'orbit'; unit: 'au' | 'km'; centre: { name: string; /** Radius in the unit of the paths. */ R: number; T?: number; tex?: string; ring?: boolean; kind: 'star' | 'planet' }
  body: Path | null; others: Path[]; home: Path[]; ball: Ball | null; beside: Ball[]
  /** Gravity of the centre in unit³/day². */ mu: number; comet?: boolean; plane?: string
  /** Star and planet radius as a ratio, and the speed of the star in m/s. */ dip?: number; wobble?: number; loose?: boolean
}
export interface StarScene { type: 'star'; index: number; con: string; T: number; R: number | null }
export interface NucleusScene { type: 'nucleus'; Z: number; N: number; half: number | null; to: { Z: number; N: number; name: string; q: number }[] }
export interface ElementScene { type: 'element'; z: number }
export interface LabScene { type: 'lab'; lab: string }
export type Scene = OrbitScene | StarScene | NucleusScene | ElementScene | LabScene
