import type { ComponentType } from 'react'
import type { UniverseEngine } from './engine'

export type Evidence = 'measured' | 'published' | 'simulated' | 'illustrative' | 'hypothetical' | 'ai'
export const EVIDENCE: Record<Evidence, { name: string; means: string }> = {
  measured: { name: 'Measured data', means: 'Values recorded by instruments or observation and shown as published by the source.' },
  published: { name: 'Published data', means: 'Reference values or structures taken from a cited publication or database.' },
  simulated: { name: 'Simulated', means: 'Computed here from stated equations, parameters and numerical method.' },
  illustrative: { name: 'Illustrative', means: 'Drawn to explain. Shapes, colours or positions are not measurements.' },
  hypothetical: { name: 'Hypothetical', means: 'A what-if model with parameters you choose, not a claim about nature.' },
  ai: { name: 'AI-generated', means: 'Written by a language model. No content in this build carries this label.' },
}
export type Value = number | string | boolean
export type Params = Record<string, any>
export interface ParamDef {
  key: string; label: string; type: 'range' | 'select' | 'toggle' | 'text'; value: Value; symbol?: string; unit?: string; min?: number; max?: number; step?: number; log?: boolean
  options?: [string, string][]; group?: string; help?: string; when?: (p: Params) => boolean; format?: (v: number) => string; parse?: (s: string) => number; placeholder?: string
}
export interface Preset { name: string; note?: string; set: Params }
export interface Reference { text: string; url?: string }
export interface Method {
  version: string; engine: string; numerics: string; resolution?: string; timestep?: string; initial?: string; uncertainty?: string
  evidence: Evidence[]; evidenceNote: string; assumptions: string[]; limitations: string[]; references: Reference[]
}
export interface GuideStep { title: string; text: string; set?: Params; play?: boolean; check?: { ask: string; test: (p: Params, r: Record<string, number | string>) => boolean } }
export interface Readout {
  key: string; label: string; value: number | string; unit?: string; symbol?: string; digits?: number
  /** The number behind a value that is shown as text, such as "10 min 07 s", with its unit. Tables and charts use it. */
  raw?: [value: number, unit: string]
}
/** The number that a table should note, and what it stands for. */
export const plain = (r: Readout): Readout => (r.raw ? { ...r, value: r.raw[0], unit: r.raw[1] } : r)
export interface Series { name: string; x: ArrayLike<number>; y: ArrayLike<number>; kind?: 'line' | 'dots' | 'bars' | 'area'; color?: string; dash?: boolean }
export interface ChartDef { id: string; title: string; x: string; y: string; series: () => Series[]; xLog?: boolean; yLog?: boolean; yMin?: number; yMax?: number; xMin?: number; xMax?: number; mark?: () => number | null; note?: string; when?: () => boolean }
export interface Info { title: string; subtitle?: string; rows?: [string, string][]; text?: string; link?: { text: string; url: string } }
export interface Download { name: string; label: string; make: () => string | Blob | Promise<Blob | string>; type?: string }

export interface LabContext {
  engine: UniverseEngine; params: Params; seed: number
  /** Show details about a selected object. */
  select(i: Info | null): void
  setParam(k: string, v: Value): void
  notify(message: string, tone?: 'info' | 'error'): void
  busy(message: string | null): void
  setPlaying(p: boolean): void
}
export interface LabInstance {
  /** Advance the model. dt is seconds of wall-clock time multiplied by the speed control. */
  update?(dt: number): void
  /** Advance presentation only (rotation, easing). Runs whether or not the model is playing. */
  frame?(dt: number): void
  /** React to a parameter. Return 'reset' to rebuild from initial conditions. */
  param?(k: string, v: any, all: Params): void | 'reset'
  reset?(): void
  readouts?(): Readout[]
  charts?: ChartDef[]
  actions?: { label: string; run: () => void; help?: string; when?: () => boolean }[]
  downloads?: Download[]
  files?: { accept: string; label: string; load: (name: string, text: string) => void | Promise<void> }
  /** Metres per scene unit, so the scale ruler can follow the camera. */
  unit?(): number
  time?(): string
  Panel?: ComponentType
  /** Named places a film can point its camera at, beyond the labels in the scene. r is the size of the thing, in scene units. */
  /** False while readings are still being worked out in the background. A film waits for them before it starts a shot. */
  settled?: () => boolean
  spot?(name: string): { at: import('three').Vector3; r?: number } | null
  /** Object tree offered for GLB and STL export. Defaults to everything in the scene. */
  exportRoot?: (format: 'glb' | 'stl') => import('three').Object3D
  dispose?(): void
}
export interface Experiment {
  params: ParamDef[]; presets?: Preset[]; method: Method; guide?: GuideStep[]
  /** false for laboratories with nothing to play. */
  plays?: boolean; autoplay?: boolean; speeds?: number[]
  create(ctx: LabContext): LabInstance | Promise<LabInstance>
}
export const defaults = (e: Experiment): Params => Object.fromEntries(e.params.map(p => [p.key, p.value]))
/** Keep only known parameters with sane values. Used for share links and imported files. */
export function sanitize(e: Experiment, raw: unknown): Params {
  const out = defaults(e); if (!raw || typeof raw !== 'object') return out
  for (const d of e.params) { const v = (raw as Params)[d.key]; if (v === undefined) continue
    if (d.type === 'range') { const n = Number(v); if (Number.isFinite(n)) { const q = Math.min(d.max ?? n, Math.max(d.min ?? n, n)); out[d.key] = Number.isInteger(d.step) ? Math.round(q) : q /* half a planet or half an overtone makes no sense */ } } else if (d.type === 'toggle') out[d.key] = !!v
    else if (d.type === 'select') { if (d.options!.some(o => o[0] === String(v))) out[d.key] = String(v) } else out[d.key] = String(v).slice(0, 4000) }
  return out
}
/** Fixed-capacity time series that thins itself instead of growing without limit. */
export class Track { x: number[] = []; y: number[][]; private skip = 1; private n = 0; readonly max: number; constructor(channels = 1, max = 900) { this.max = max; this.y = Array.from({ length: channels }, () => []) }
  push(x: number, ...y: number[]) { if (this.n++ % this.skip) return; this.x.push(x); y.forEach((v, i) => this.y[i].push(v)); if (this.x.length >= this.max) { const f = (_: unknown, i: number) => i % 2 === 0; this.x = this.x.filter(f); this.y = this.y.map(c => c.filter(f)); this.skip *= 2; this.n = 0 } }
  clear() { this.x = []; this.y = this.y.map(() => []); this.skip = 1; this.n = 0 } }
