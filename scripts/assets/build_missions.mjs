// Recorded spacecraft paths and small-body orbits from NASA/JPL Horizons, reduced to small files for the browser.
// usage: node scripts/assets/build_missions.mjs   (needs network access to ssd.jpl.nasa.gov)
//
// Paths: heliocentric states (position and velocity, ecliptic J2000, au and au/day) once a day, and hourly around each
// flyby and wherever the craft swings quickly around the Sun. Rows are then dropped as long as a cubic Hermite curve through the kept rows stays within TOL of every
// dropped one. Flybys: planet-centred states every 10 minutes, reduced the same way in kilometres.
import fs from 'node:fs'
const API = 'https://ssd.jpl.nasa.gov/api/horizons.api', DAY = 86400, TOL = 2e-5
const wait = ms => new Promise(r => setTimeout(r, ms))
async function ask(o) {
  const q = new URLSearchParams({ format: 'json', OBJ_DATA: "'NO'", MAKE_EPHEM: "'YES'", CSV_FORMAT: "'YES'", REF_PLANE: "'ECLIPTIC'", ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, `'${v}'`])) })
  for (let i = 0; ; i++) { const r = await fetch(`${API}?${q}`).catch(e => ({ ok: false, status: e.message })); if (r.ok) { const d = await r.json(); return d.error ? { error: d.error } : { text: d.result } } if (i > 4) throw new Error(`Horizons answered ${r.status}`); await wait(2000 * 2 ** i) }
}
const rows = t => { const a = t.indexOf('$$SOE'), b = t.indexOf('$$EOE'); if (a < 0) throw new Error(t.slice(0, 900)); return t.slice(a + 5, b).trim().split('\n').map(l => l.split(',').map(s => s.trim())) }
const states = async (id, center, from, to, step, units = 'AU-D') => { const o = { COMMAND: id, EPHEM_TYPE: 'VECTORS', CENTER: center, START_TIME: from, STOP_TIME: to, STEP_SIZE: step, VEC_TABLE: '2', OUT_UNITS: units }; const r = await ask(o); if (r.error) throw new Error(r.error); if (!r.text.includes('$$SOE')) throw new Error(r.text.trim().split('\n').slice(-6).join(' ')); return rows(r.text).map(c => [+c[0], ...c.slice(2, 8).map(Number)]) }
/** Position on the Hermite curve between two states. dt is in the unit of velocity. */
const herm = (a, b, t) => { const h = b[0] - a[0], s = (t - a[0]) / h, s2 = s * s, s3 = s2 * s; return [1, 2, 3].map(i => (2 * s3 - 3 * s2 + 1) * a[i] + (s3 - 2 * s2 + s) * h * a[i + 3] + (3 * s2 - 2 * s3) * b[i] + (s3 - s2) * h * b[i + 3]) }
const reduce = (S, tol) => { const keep = [S[0]]; let i = 0; const ok = (i, j) => { for (let k = i + 1; k < j; k++) { const p = herm(S[i], S[j], S[k][0]); if (Math.hypot(p[0] - S[k][1], p[1] - S[k][2], p[2] - S[k][3]) > tol(S[k])) return false } return true }; while (i < S.length - 1) { let a = i + 1, step = 1; while (a + step < S.length && ok(i, a + step)) { a += step; step *= 2 } while (step >= 1) { if (a + step < S.length && ok(i, a + step)) a += step; step = Math.floor(step / 2) } keep.push(S[a]); i = a } return keep }
const jd = s => Date.parse(`${s}Z`.replace(/(\d)Z$/, (m, d) => (s.length > 10 ? m : `${d}T00:00Z`))) / 864e5 + 2440587.5, cal = j => new Date((j - 2440587.5) * 864e5).toISOString().slice(0, 16).replace('T', ' ')
const BODY = { mercury: ['199', 2439.7], venus: ['299', 6051.8], earth: ['399', 6371], mars: ['499', 3389.5], jupiter: ['599', 69911], saturn: ['699', 58232], uranus: ['799', 25362], neptune: ['899', 24622], pluto: ['999', 1188.3] }
// id, first day to try, last day wanted, flybys as [body, date]. Dates only say where to look; times and distances come from Horizons.
const M = {
  pioneer10: ['-23', '1972-03-04', '2003-01-23', [['jupiter', '1973-12-04']]], pioneer11: ['-24', '1973-04-07', '1995-11-24', [['jupiter', '1974-12-03'], ['saturn', '1979-09-01']]],
  voyager1: ['-31', '1977-09-06', '2030-12-31', [['jupiter', '1979-03-05'], ['saturn', '1980-11-12']]], voyager2: ['-32', '1977-08-21', '2030-12-31', [['jupiter', '1979-07-09'], ['saturn', '1981-08-26'], ['uranus', '1986-01-24'], ['neptune', '1989-08-25']]],
  galileo: ['-77', '1989-10-20', '1995-12-07', [['venus', '1990-02-10'], ['earth', '1990-12-08'], ['earth', '1992-12-08'], ['jupiter', '1995-12-07']]], ulysses: ['-55', '1990-10-07', '2009-06-30', [['jupiter', '1992-02-08']]],
  cassini: ['-82', '1997-10-16', '2004-07-01', [['venus', '1998-04-26'], ['venus', '1999-06-24'], ['earth', '1999-08-18'], ['jupiter', '2000-12-30'], ['saturn', '2004-07-01']]],
  rosetta: ['-226', '2004-03-03', '2016-09-30', [['earth', '2005-03-04'], ['mars', '2007-02-25'], ['earth', '2007-11-13'], ['earth', '2009-11-13']]],
  messenger: ['-236', '2004-08-04', '2011-03-18', [['earth', '2005-08-02'], ['venus', '2006-10-24'], ['venus', '2007-06-05'], ['mercury', '2008-01-14'], ['mercury', '2008-10-06'], ['mercury', '2009-09-29'], ['mercury', '2011-03-18']]],
  newhorizons: ['-98', '2006-01-20', '2030-12-31', [['jupiter', '2007-02-28'], ['pluto', '2015-07-14']]], dawn: ['-203', '2007-09-28', '2018-10-31', [['mars', '2009-02-18']]],
  juno: ['-61', '2011-08-06', '2016-07-05', [['earth', '2013-10-09'], ['jupiter', '2016-07-05']]], parker: ['-96', '2018-08-13', '2030-12-31', [['venus', '2018-10-03'], ['venus', '2019-12-26'], ['venus', '2020-07-11'], ['venus', '2021-02-20'], ['venus', '2021-10-16'], ['venus', '2023-08-21'], ['venus', '2024-11-06']]],
  osirisrex: ['-64', '2016-09-09', '2023-09-24', [['earth', '2017-09-22'], ['earth', '2023-09-24']]], clipper: ['-159', '2024-10-15', '2030-04-10', [['mars', '2025-03-01'], ['earth', '2026-12-03']]],
}
const only = process.argv.slice(2), file = 'public/data/missions.json', out = only.length && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : { made: '', missions: {} }; out.made = new Date().toISOString().slice(0, 10)
const month = Object.fromEntries('JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ').map((m, i) => [m, String(i + 1).padStart(2, '0')]))
/** Clip a time span to what Horizons holds, using the limits it names when asked for too much. */
async function span(id, center, a, b, step, units) { for (let i = 0; i < 4; i++) try { return await states(id, center, a, b, step, units) } catch (e) { const m = /(prior to|after) A\.D\. (\d{4})-([A-Z]{3})-(\d\d) (\d\d:\d\d)/.exec(e.message.toUpperCase().replace('PRIOR TO', 'prior to').replace('AFTER', 'after')); if (!m) throw e; const j = jd(`${m[2]}-${month[m[3]]}-${m[4]}T${m[5]}`); if (m[1] === 'prior to') a = cal(j + 2 / 1440); else b = cal(j - 2 / 1440) } throw new Error(`${id}: no coverage found`) }
for (const [key, [id, a, b, fly]] of Object.entries(M)) {
  if (only.length && !only.includes(key)) continue
  const S = await span(id, '500@10', a, b, '1d'), first = S[0][0], last = S.at(-1)[0], close = []
  // Daily rows are too far apart where the craft swings quickly around the Sun, so fetch those stretches hourly.
  const fast = q => Math.hypot(q[4], q[5], q[6]) / Math.hypot(q[1], q[2], q[3]) > 0.045, legs = []; S.forEach((q, i) => { if (!fast(q)) return; const l = legs.at(-1); if (l && l[1] === i - 1) l[1] = i; else legs.push([i, i]) })
  const N = S.length - 1; for (const [i, j] of legs) S.push(...(await states(id, '500@10', cal(S[Math.max(0, i - 1)][0] + 0.01), cal(S[Math.min(j + 1, N)][0] - 0.01), '1h')))
  for (const [body, date] of fly) {
    const [code, R] = BODY[body], mid = jd(date), days = ['jupiter', 'saturn'].includes(body) ? 6 : ['uranus', 'neptune', 'pluto'].includes(body) ? 3 : 2
    const lo = Math.max(mid - days, first), hi = Math.min(mid + days + 1, last + 0.9), L = await span(id, `500@${code}`, cal(lo), cal(hi), '10m', 'KM-S'), d = q => Math.hypot(q[1], q[2], q[3]); let n = L.reduce((m, q, i) => (d(q) < d(L[m]) ? i : m), 0)
    // The closest point between two rows, on the curve through them.
    let best = [L[n][0], d(L[n])]; for (const k of [n - 1, n]) if (L[k] && L[k + 1]) { const s = [L[k], L[k + 1]].map(q => [q[0] * DAY, ...q.slice(1)]); for (let i = 0; i <= 600; i++) { const t = s[0][0] + (i / 600) * (s[1][0] - s[0][0]), p = herm(s[0], s[1], t), r = Math.hypot(...p); if (r < best[1]) best = [t / DAY, r] } }
    const edge = n === 0 || n === L.length - 1
    // Low passes turn sharply between two rows, so look again minute by minute.
    if (!edge) { const near = await states(id, `500@${code}`, cal(best[0] - 40 / 1440), cal(best[0] + 40 / 1440), '1m', 'KM-S'); best = near.reduce((m, q) => (d(q) < m[1] ? [q[0], d(q)] : m), [0, 1e99]); L.push(...near); L.sort((p, q) => p[0] - q[0]); for (let i = L.length - 1; i > 0; i--) if (L[i][0] - L[i - 1][0] < 3e-4) L.splice(i, 1); n = L.reduce((m, q, i) => (d(q) < d(L[m]) ? i : m), 0) }
    const K = reduce(L.map(q => [q[0] * DAY, ...q.slice(1)]), q => Math.max(5, Math.hypot(q[1], q[2], q[3]) * 2e-4)).map(q => [+(q[0] / DAY).toFixed(6), ...q.slice(1, 4).map(v => Math.round(v)), ...q.slice(4).map(v => +v.toFixed(4))])
    close.push({ body, t: +best[0].toFixed(5), km: Math.round(best[1]), R, v: +Math.hypot(...L[n].slice(4)).toFixed(3), ends: edge || undefined, path: K.flat() })
    const H = await span(id, '500@10', cal(lo), cal(hi), '1h'); S.push(...H)
  }
  S.sort((p, q) => p[0] - q[0]); const U = S.filter((q, i) => !i || q[0] - S[i - 1][0] > 1e-4), K = reduce(U, q => Math.max(TOL, Math.hypot(q[1], q[2], q[3]) * 1e-5))
  out.missions[key] = { id, from: first, to: last, path: K.flatMap(q => [+q[0].toFixed(4), ...q.slice(1, 4).map(v => +v.toFixed(7)), ...q.slice(4).map(v => +v.toFixed(9))]), close }
  console.log(key, cal(first), cal(last), `${U.length} rows kept ${K.length}`, close.map(c => `${c.body} ${cal(c.t)} ${c.km} km${c.ends ? ' (path ends)' : ''}`).join('; '))
}
fs.writeFileSync(file, JSON.stringify(out)); console.log((fs.statSync(file).size / 1000).toFixed(0), 'kB')
