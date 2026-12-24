import type { OrbitScene, Path, Row } from '../types'
import { fmt, list, times } from '../text'
/** Mean orbits of the planets at the start of 2000: a (au), e, i, longitude of the node, of the perihelion, mean longitude (degrees). E. M. Standish, JPL. */
const EL: [string, number, number, number, number, number, number, number, string][] = [
  ['Mercury', 0.38709927, 0.20563593, 7.00497902, 48.33076593, 77.45779628, 252.2503235, 87.969, '#a59c94'], ['Venus', 0.72333566, 0.00677672, 3.39467605, 76.67984255, 131.60246718, 181.9790995, 224.701, '#e6c58f'],
  ['Earth', 1.00000261, 0.01671123, 0, 0, 102.93768193, 100.46457166, 365.256, '#6fb7ff'], ['Mars', 1.52371034, 0.0933941, 1.84969142, 49.55953891, -23.94362959, -4.55343205, 686.98, '#d9764a'],
  ['Jupiter', 5.202887, 0.04838624, 1.30439695, 100.47390909, 14.72847983, 34.39644051, 4332.589, '#d6b38c'], ['Saturn', 9.53667594, 0.05386179, 2.48599187, 113.66242448, 92.59887831, 49.95424423, 10759.22, '#e3cf9f'],
  ['Uranus', 19.18916464, 0.04725744, 0.77263783, 74.01692503, 170.9542763, 313.23810451, 30685.4, '#a5dbe4'], ['Neptune', 30.06992276, 0.00859048, 1.77004347, 131.78422574, 44.96476227, -55.12002969, 60189, '#5877e8'],
]
export const PLANET: Path[] = EL.map(([name, a, e, i, node, w, L, P, color]) => ({ name, a, e, i, node, peri: w - node, P, tp: 2451545 - ((L - w) / 360) * P, color, faint: true }))
export const JD0 = 2461398 /* 23 December 2026, when the data were fetched */, MU = 0.01720209895 ** 2, SUN_AU = 695700 / 149597870.7
export const pathOf = (r: Row, name: string, color: string): Path => ({ name, a: r.a, e: r.e, i: r.i, node: r.node, peri: r.peri, tp: r.tp, P: r.P, color })
/** Planets worth drawing with an orbit: those it could meet, the next one outside, and always Earth. */
export function company(q: number, Q: number): Path[] { const out = PLANET.find(p => p.a * (1 - p.e) > Q); return PLANET.filter(p => p.name === 'Earth' || p === out || (p.a > q * 0.55 && p.a < Q * 1.15)) }
export const orbitsOf = (o: Path[]) => (o.length === 1 ? `the blue line is the orbit of ${o[0].name}` : `the blue lines are the orbits of ${o.length === 8 ? 'all eight planets' : list(o.map(q => q.name))}`)
export const sunScene = (o: Omit<OrbitScene, 'type' | 'unit' | 'centre' | 'mu' | 'home' | 'plane'>): OrbitScene => ({ type: 'orbit', unit: 'au', centre: { name: 'Sun', R: SUN_AU, T: 5772, kind: 'star' }, mu: MU, home: [], plane: 'the plane of Earth’s orbit', ...o })
/** Speed around the Sun in km/s at distance r. */
export const speedAt = (r: number, a: number) => 29.7847 * Math.sqrt(2 / r - 1 / a)
/** Something everyone knows, of a size that helps. Radii and heights in km. */
export function beside(d: number): OrbitScene['beside'] { return d > 9000 ? [{ name: 'Earth', R: 6371, tex: 'earth_day', color: '#6fb7ff' }] : d > 330 ? [{ name: 'Moon', R: 1737.4, tex: 'moon', color: '#c9c7c2' }] : d > 1.6 ? [{ name: 'Mount Everest', R: 4.4245, color: '#8d8a86', shape: [7, 4.4245, 7] }] : [{ name: 'Eiffel Tower', R: 0.165, color: '#a08a72', shape: [0.0625, 0.165, 0.0625] }] }
/** The same comparison in words. */
const as = (x: number, thing: string) => (x > 0.95 && x < 1.06 ? `it is about as wide as ${thing} is high` : `it is ${fmt(x, 2)} times as wide as ${thing} is high`)
export const besideSay = (d: number) => (d > 9000 ? `Earth is ${fmt(12742 / d, 2)} times as wide` : d > 330 ? (d > 3474.8 ? `it is ${times(d / 3474.8)} the width of our Moon` : `our Moon is ${fmt(3474.8 / d, 2)} times as wide`) : d > 8.4 ? as(d / 8.849, 'Mount Everest') : d > 1.6 ? `Mount Everest, 8.8 km high, is taller than this body is wide` : d > 0.31 ? as(d / 0.33, 'the Eiffel Tower') : `the Eiffel Tower, 330 m high, is taller than this body is wide`)
export const shapeOf = (s: string | null): [number, number, number] | undefined => { const v = (s ?? '').split(/\s*x\s*/).map(Number); return v.length === 3 && v.every(q => q > 0) ? [v[0] / 2, v[2] / 2, v[1] / 2] : v.length === 2 && v.every(q => q > 0) ? [v[0] / 2, v[1] / 2, v[1] / 2] : undefined }
/** Compared with things people have seen: how much light a surface throws back. */
export const shade = (p: number) => (p < 0.055 ? 'as dark as charcoal' : p < 0.1 ? 'as dark as an asphalt road' : p < 0.17 ? 'about as dark as our Moon, which returns 12%' : p < 0.3 ? 'brighter than our Moon, which returns 12%' : p < 0.6 ? 'bright, as pale rock is' : 'as bright as ice or snow')
