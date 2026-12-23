// Orbits of asteroids and comets from NASA/JPL Horizons. Osculating elements are fetched every 50 days and thinned: one
// set is kept for as long as the two-body orbit through it stays within 0.004 au of all the others. A new set starts
// where the pull of a planet has changed the orbit. usage: node scripts/assets/build_small_bodies.mjs
import fs from 'node:fs'
const API = 'https://ssd.jpl.nasa.gov/api/horizons.api'
const ask = async o => { const q = new URLSearchParams({ format: 'json', OBJ_DATA: "'NO'", MAKE_EPHEM: "'YES'", CSV_FORMAT: "'YES'", REF_PLANE: "'ECLIPTIC'", CENTER: "'500@10'", ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, `'${v}'`])) }); const d = await (await fetch(`${API}?${q}`)).json(); if (d.error || !d.result.includes('$$SOE')) throw new Error(d.error ?? d.result.slice(-700)); return d.result }
const rows = t => t.slice(t.indexOf('$$SOE') + 5, t.indexOf('$$EOE')).trim().split('\n').map(l => l.split(',').map(s => s.trim()))
const B = { ceres: ['1;'], vesta: ['4;'], bennu: ['101955;'], halley: ['DES=1P;CAP;NOFRAG'], churyumov: ['DES=67P;CAP;NOFRAG'], encke: ['DES=2P;CAP;NOFRAG'] }
const D = Math.PI / 180
const place = (o, jd) => { const [, e, q, i, O, w, T] = o, a = q / (1 - e); let m = (0.01720209895 / a ** 1.5) * (jd - T); m = ((m + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; let E = e < 0.8 ? m : Math.PI * Math.sign(m || 1); for (let n = 0; n < 60; n++) { const d = (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-13) break } const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), c = Math.cos, s = Math.sin, W = w * D, N = O * D, I = i * D; return [(c(W) * c(N) - s(W) * s(N) * c(I)) * x - (s(W) * c(N) + c(W) * s(N) * c(I)) * y, (c(W) * s(N) + s(W) * c(N) * c(I)) * x + (c(W) * c(N) * c(I) - s(W) * s(N)) * y, s(W) * s(I) * x + c(W) * s(I) * y] }
/** Rows become [first date it serves, elements]. Each set is taken from the middle of the time it serves. */
const thin = R => { const P = R.map(r => place(r, r[0])), fits = (i, j) => { const o = R[(i + j) >> 1]; for (let k = i; k <= j; k++) { const p = place(o, R[k][0]); if (Math.hypot(p[0] - P[k][0], p[1] - P[k][1], p[2] - P[k][2]) > 0.004) return false } return true }, out = []; let i = 0; while (i < R.length) { let j = i, step = 1; while (j + step < R.length && fits(i, j + step)) { j += step; step *= 2 } while (step >= 1) { if (j + step < R.length && fits(i, j + step)) j += step; step = Math.floor(step / 2) } out.push([i ? (R[i - 1][0] + R[i][0]) / 2 : R[0][0], ...R[(i + j) >> 1].slice(1)]); i = j + 1 } return out }
const M = Object.fromEntries('JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ').map((m, i) => [m, String(i + 1).padStart(2, '0')])), out = { made: new Date().toISOString().slice(0, 10), bodies: {} }, check = {}
for (const [k, [cmd]] of Object.entries(B)) {
  let a = '1600-01-01', b = '2300-01-01', t
  for (let i = 0; i < 4 && !t; i++) try { t = await ask({ COMMAND: cmd, EPHEM_TYPE: 'ELEMENTS', START_TIME: a, STOP_TIME: b, STEP_SIZE: '50d', OUT_UNITS: 'AU-D' }) } catch (e) { const m = /(prior to|after) A\.D\. (\d{4})-([A-Z]{3})-(\d\d)/i.exec(e.message); if (!m) throw e; const d = `${m[2]}-${M[m[3].toUpperCase()]}-${m[4]}`, j = Date.parse(d) + (m[1] === 'after' ? -1 : 1) * 864e5; if (m[1] === 'after') b = new Date(j).toISOString().slice(0, 10); else a = new Date(j).toISOString().slice(0, 10) }
  // JDTDB, date, EC, QR, IN, OM, W, Tp, N, MA, TA, A, AD, PR
  const R = thin(rows(t).map(r => [+r[0], +(+r[2]).toFixed(7), +(+r[3]).toFixed(7), +(+r[4]).toFixed(5), +(+r[5]).toFixed(5), +(+r[6]).toFixed(5), +(+r[7]).toFixed(4)])); out.bodies[k] = { name: /Target body name:\s*(.+?)\s*\{/.exec(t)[1], from: a, to: b, el: R.flat() }
  // Independent positions half-way between the stored epochs, for the unit test.
  const v = rows(await ask({ COMMAND: cmd, EPHEM_TYPE: 'VECTORS', VEC_TABLE: '1', START_TIME: new Date(Date.parse(a) + 913 * 864e5).toISOString().slice(0, 10), STOP_TIME: b, STEP_SIZE: '9130d', OUT_UNITS: 'AU-D' })); check[k] = v.map(r => [+r[0], ...r.slice(2, 5).map(q => +(+q).toFixed(6))])
  console.log(k, out.bodies[k].name, a, b, R.length)
}
fs.writeFileSync('public/data/small-bodies.json', JSON.stringify(out)); fs.mkdirSync('tests/unit/data', { recursive: true }); fs.writeFileSync('tests/unit/data/small-bodies-check.json', JSON.stringify(check)); console.log(fs.statSync('public/data/small-bodies.json').size)
