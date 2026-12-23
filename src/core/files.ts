/** Saving, spreadsheets and share links: everything about files that does not need the 3D engine. */
import { deflateSync, inflateSync, strFromU8, strToU8 } from 'fflate'
import type { Params } from './experiment'
export function save(name: string, data: Blob | string, type = 'text/plain') { const b = typeof data === 'string' ? new Blob([data], { type: `${type};charset=utf-8` }) : data, u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000) }
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'science'
const cell = (v: unknown) => { const s = v == null || (typeof v === 'number' && Number.isNaN(v)) ? '' : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
export const toCSV = (head: string[], rows: unknown[][]) => [head, ...rows].map(r => r.map(cell).join(',')).join('\n') + '\n'
/** Series with different sampling are written as separate x, y column pairs. */
export function seriesCSV(s: { name: string; x: string; y: string; xs: ArrayLike<number>; ys: ArrayLike<number> }[]) { const same = s.every(q => q.xs.length === s[0].xs.length && q.xs[0] === s[0].xs[0] && q.xs[q.xs.length - 1] === s[0].xs[s[0].xs.length - 1]), n = Math.max(...s.map(q => q.xs.length)); return same ? toCSV([s[0].x, ...s.map(q => `${q.name}: ${q.y}`)], Array.from({ length: n }, (_, i) => [s[0].xs[i], ...s.map(q => q.ys[i])])) : toCSV(s.flatMap(q => [`${q.name}: ${q.x}`, `${q.name}: ${q.y}`]), Array.from({ length: n }, (_, i) => s.flatMap(q => [q.xs[i], q.ys[i]]))) }
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
export const encodeState = (o: unknown) => b64(deflateSync(strToU8(JSON.stringify(o)), { level: 9 }))
export function decodeState(s: string): any { if (s.length > 12000) throw new Error('This link is too long to be a SCIENCE share link'); const u = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); const out = inflateSync(u, { out: new Uint8Array(200000) }); return JSON.parse(strFromU8(out)) }
export const shareURL = (lab: string, params: Params, seed: number, camera?: number[]) => `${document.querySelector('base') ? document.baseURI + location.search : location.href.split('#')[0]}#/lab/${lab}?s=${encodeState({ p: params, n: seed, c: camera?.map(v => +v.toPrecision(5)) })}`
