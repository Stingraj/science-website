import * as A from 'astronomy-engine'
/** What the sky is doing at one moment, from the Astronomy Engine ephemeris (VSOP87 and NOVAS based, good to about one arcminute). */
const AU_MIN = 499.004784 / 60, BODIES = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'] as const
export interface Planet { name: string; minutes: number; into: string; elongation: number; morning: boolean; mag: number }
export interface Happening { at: Date; title: string; text: string }
export function planetsAt(d: Date): Planet[] {
  return BODIES.map(name => { const b = A.Body[name], g = A.GeoVector(b, d, true), e = A.Elongation(b, d), eq = A.EquatorFromVector(g); return { name, minutes: g.Length() * AU_MIN, into: A.Constellation(eq.ra, eq.dec).name, elongation: e.elongation, morning: e.visibility === 'morning', mag: A.Illumination(b, d).mag } }).sort((a, b) => a.minutes - b.minutes)
}
export function moonAt(d: Date) {
  const phase = A.MoonPhase(d), lit = A.Illumination(A.Body.Moon, d).phase_fraction, km = A.GeoMoon(d).Length() * 149597870.7, next = A.SearchMoonPhase(180, d, 40)!.date
  const name = phase < 6 || phase > 354 ? 'New Moon' : phase < 84 ? 'Waxing crescent' : phase < 96 ? 'First quarter' : phase < 174 ? 'Waxing gibbous' : phase < 186 ? 'Full Moon' : phase < 264 ? 'Waning gibbous' : phase < 276 ? 'Last quarter' : 'Waning crescent'
  return { phase, lit, km, next, name }
}
const KIND: Record<string, string> = { total: 'Total', partial: 'Partial', annular: 'Annular', penumbral: 'Penumbral', hybrid: 'Hybrid' }
const place = (lat?: number, lon?: number) => (lat === undefined || lon === undefined ? '' : ` Greatest near ${Math.abs(lat).toFixed(0)}° ${lat < 0 ? 'south' : 'north'}, ${Math.abs(lon).toFixed(0)}° ${lon < 0 ? 'west' : 'east'}.`)
export function happenings(d: Date, n = 5): Happening[] {
  const out: Happening[] = [], sun = A.SearchGlobalSolarEclipse(d), sun2 = A.NextGlobalSolarEclipse(sun.peak), moon = A.SearchLunarEclipse(d), y = d.getUTCFullYear()
  for (const s of [sun, sun2]) out.push({ at: s.peak.date, title: `${KIND[s.kind]} eclipse of the Sun`, text: (s.kind === 'partial' ? 'The Moon’s full shadow misses Earth.' : s.kind === 'annular' ? 'The Moon is too far away to cover the Sun, so a bright ring remains.' : 'The Moon covers the Sun completely along a narrow track.') + place(s.latitude, s.longitude) })
  out.push({ at: moon.peak.date, title: `${KIND[moon.kind]} eclipse of the Moon`, text: moon.kind === 'total' ? 'The Moon turns red inside Earth’s shadow, for everyone who can see it.' : moon.kind === 'partial' ? 'Earth’s shadow takes a bite out of the Moon.' : 'The Moon dims slightly in the outer shadow.' })
  for (const s of [A.Seasons(y), A.Seasons(y + 1)]) for (const [k, t, x] of [['mar_equinox', 'March equinox', 'Day and night are nearly equal everywhere.'], ['jun_solstice', 'June solstice', 'The Sun stands furthest north.'], ['sep_equinox', 'September equinox', 'Day and night are nearly equal everywhere.'], ['dec_solstice', 'December solstice', 'The Sun stands furthest south.']] as const) out.push({ at: s[k].date, title: t, text: x })
  for (const b of ['Mars', 'Jupiter', 'Saturn'] as const) out.push({ at: A.SearchRelativeLongitude(A.Body[b], 0, d).date, title: `${b} at its brightest`, text: `Earth passes between ${b} and the Sun, so ${b} is up all night.` })
  return out.filter(h => h.at > d).sort((a, b) => +a.at - +b.at).slice(0, n)
}
/** Outline of the lit part of a disc of radius r, for a phase angle in degrees (0 new, 180 full). Lit side as seen from the northern hemisphere. */
export function moonPath(phase: number, r: number) { const p = ((phase % 360) + 360) % 360, right = p < 180, k = Math.cos((p * Math.PI) / 180), rx = Math.abs(k) * r, outer = right ? 1 : 0, inner = k > 0 ? 1 - outer : outer; return `M0 ${-r}A${r} ${r} 0 0 ${outer} 0 ${r}A${rx.toFixed(3)} ${r} 0 0 ${inner} 0 ${-r}Z` }
