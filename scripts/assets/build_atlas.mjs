// Data of the atlas: asteroids, comets and moons from NASA/JPL, half-lives from ENDF/B-VIII.0.
// usage: node scripts/assets/build_atlas.mjs [folder for the downloads]      Prints what was left out and why.
import fs from 'node:fs'
import path from 'node:path'
const OUT = 'public/data/atlas', KEEP = process.argv[2], today = new Date().toISOString().slice(0, 10); fs.mkdirSync(OUT, { recursive: true }); if (KEEP) fs.mkdirSync(KEEP, { recursive: true })
const get = async (name, url) => { const f = KEEP && path.join(KEEP, name); if (f && fs.existsSync(f)) return fs.readFileSync(f, 'utf8'); for (let i = 1; ; i++) { try { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${url}`); const t = await r.text(); if (f) fs.writeFileSync(f, t); return t } catch (e) { if (i === 4) throw e; await new Promise(q => setTimeout(q, 2000 * 2 ** i)) } } }
const num = (v, d = 6) => (v === null || v === undefined || v === '' || !Number.isFinite(+v) ? null : +(+v).toPrecision(d))
const write = (name, about, fields, rows) => { fs.writeFileSync(`${OUT}/${name}.json`, JSON.stringify({ about, made: today, fields, rows }).replace(/\],\[/g, '],\n[')); console.log(name, rows.length, 'rows', (fs.statSync(`${OUT}/${name}.json`).size / 1000).toFixed(0), 'kB') }

const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&plusmn;/g, '±').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&([aeiou])(acute|uml|grave|circ);/gi, (_, c, k) => (c + { acute: '\u0301', uml: '\u0308', grave: '\u0300', circ: '\u0302' }[k]).normalize('NFC')).replace(/\s+/g, ' ').trim()
const table = (html, n = 0) => (html.match(/<table[\s\S]*?<\/table>/g) ?? [])[n].match(/<tr[\s\S]*?<\/tr>/g).map(r => (r.match(/<t[dh][\s\S]*?<\/t[dh]>/g) ?? []).map(strip))

// ---- asteroids and comets
const F = ['pdes', 'name', 'full_name', 'class', 'neo', 'pha', 'H', 'diameter', 'albedo', 'rot_per', 'extent', 'GM', 'density', 'spec_B', 'spec_T', 'epoch', 'e', 'a', 'q', 'i', 'om', 'w', 'ma', 'tp', 'per', 'moid', 'condition_code']
const sb = async (kind, need) => { const u = new URL('https://ssd-api.jpl.nasa.gov/sbdb_query.api'); u.searchParams.set('fields', F.join()); u.searchParams.set('sb-kind', kind); u.searchParams.set('full-prec', '1'); if (need) u.searchParams.set('sb-cdata', JSON.stringify(need)); const j = JSON.parse(await get(`sbdb-${kind}.json`, u)); return j.data.map(r => Object.fromEntries(j.fields.map((k, i) => [k, r[i]]))) }
const BELT = new Set(['MBA', 'OMB', 'IMB']), A = await sb('a', { AND: ['diameter|DF', 'name|DF'] }), ast = A.filter(d => !BELT.has(d.class) || +d.diameter >= 10)
/* The database gives no size for the distant dwarf planets. JPL lists them with the planets: mean radius, mass in 10^18 kg, density, rotation in days. */
for (const r of table(await get('planets.html', 'https://ssd.jpl.nasa.gov/planets/phys_par.html'), 1).slice(2)) { if (r[0] === 'Ceres') continue; const j = JSON.parse(await get(`dwarf-${r[0]}.json`, `https://ssd-api.jpl.nasa.gov/sbdb_query.api?fields=${F.join()}&full-prec=1&sb-kind=a&sb-cdata=${encodeURIComponent(JSON.stringify({ AND: [`name|EQ|${r[0]}`] }))}`)); if (j.data?.length !== 1) throw new Error(`${r[0]}: ${j.data?.length} rows`); const d = Object.fromEntries(j.fields.map((k, i) => [k, j.data[0][i]])), f = s => (/^-?[\d.]+/.test(s) ? Math.abs(parseFloat(s)) : null); ast.push({ ...d, diameter: 2 * f(r[2]), GM: f(r[3]) ? f(r[3]) * 1e18 * 6.6743e-20 : null, density: f(r[4]), rot_per: f(r[5]) ? f(r[5]) * 24 : null, albedo: f(r[8]) }); console.log('dwarf planet', r.slice(0, 10).join(' | ')) }
ast.sort((x, y) => +x.pdes - +y.pdes)
console.log(`asteroids: ${A.length} named with a measured size, ${A.length - ast.length} left out because they are main-belt bodies under 10 km`)
const orbit = d => [num(d.a), num(d.e), num(d.i), num(d.om), num(d.w), num(d.tp, 10), num(d.per)]
write('asteroid', 'NASA/JPL Small-Body Database: named asteroids with a measured diameter, all outside the main belt and those of 10 km or more inside it. diameter km, rotation h, a au, angles degrees, tp Julian date, period days, moid au, GM km3/s2, density g/cm3', ['no', 'name', 'cls', 'near', 'H', 'd', 'albedo', 'rot', 'extent', 'GM', 'rho', 'type', 'a', 'e', 'i', 'node', 'peri', 'tp', 'P', 'moid'],
  ast.map(d => [+d.pdes, d.name, d.class, d.neo === 'Y' ? (d.pha === 'Y' ? 2 : 1) : 0, num(d.H, 4), num(d.diameter), num(d.albedo, 3), num(d.rot_per), d.extent, num(d.GM), num(d.density, 4), d.spec_B ?? d.spec_T, ...orbit(d), num(d.moid, 4)]))
const C = await sb('c'), seen = new Set(), com = C.filter(d => /^\d+[PD]$/.test(d.pdes)).filter(d => !seen.has(d.pdes) && seen.add(d.pdes)).sort((x, y) => parseInt(x.pdes) - parseInt(y.pdes))
console.log(`comets: ${C.length} in the database, ${com.length} with a number of their own; left out are pieces of broken comets and those without a number`)
write('comet', 'NASA/JPL Small-Body Database: every comet with a permanent number. P periodic, D lost or gone. Units as for asteroids; epoch is the date the orbit is given for', ['no', 'name', 'cls', 'near', 'd', 'albedo', 'rot', 'extent', 'a', 'e', 'i', 'node', 'peri', 'tp', 'P', 'moid', 'q', 'epoch'],
  com.map(d => [d.pdes, d.name, d.class, d.neo === 'Y' ? 1 : 0, num(d.diameter), num(d.albedo, 3), num(d.rot_per), d.extent, ...orbit(d), num(d.moid, 4), num(d.q), num(d.epoch, 9)]))

// ---- moons
/* The orbit table writes S2003_J_18 for S/2003 J 18, misspells one name and cuts off another. */
const FIX = { Magaclite: 'Megaclite', Philophrosyn: 'Philophrosyne' }, proper = s => FIX[s] ?? s.replace(/^S(\d{4})_?([A-Z])_?(\d+)$/, 'S/$1 $2 $3'), key = s => s.replace(/\W+/g, '').toLowerCase()
const J = 'https://ssd.jpl.nasa.gov/sats', elem = table(await get('sats-elem.html', `${J}/elem/`)).slice(1), phys = new Map(table(await get('sats-phys.html', `${J}/phys_par/`)).slice(2).map(r => [r[1], r])), disc = new Map()
for (const r of table(await get('sats-disc.html', `${J}/discovery.html`))) if (r.length >= 5) for (const n of [r[1], r[2]]) if (n) disc.set(key(n), r)
const val = s => { const m = /^([\d.]+)(?:\s+([\d.]+))?/.exec(s ?? ''); return m ? [+m[1], m[2] ? +m[2] : null] : [null, null] }, moons = [], twice = [], had = new Map()
for (const r of elem) {
  const [, planet, raw, , , frame, , a, e, , , i, , P] = r, name = proper(raw); if (had.has(name)) { twice.push(name); continue } had.set(name, 1)
  const q = (phys.get(raw) ?? phys.get(name)), [R, dR] = val(q?.[4]), [GM, dGM] = val(q?.[3]), [rho] = val(q?.[5]), d = disc.get(key(name))
  moons.push([planet, name, d?.[2] && key(d[2]) !== key(name) ? d[2].replace(/([JSUNP])(\d+)$/, '$1 $2') : null, { ecliptic: 'e', Laplace: 'L', equatorial: 'q' }[frame], +a, num(e), num(i), num(P), R, dR, GM, dGM, rho, d ? +d[3] || null : null, d?.[4]?.replace(/\s+,/g, ',') || null])
}
console.log(`moons: ${moons.length}; listed twice and used once: ${twice.join() || 'none'}; without a discoverer in the table: ${moons.filter(m => !m[14]).map(m => m[1]).join()}`)
write('moon', 'NASA/JPL Solar System Dynamics: mean orbits, physical parameters and discovery circumstances of the planetary satellites. a km, i degrees to the plane named by frame (e ecliptic, L Laplace plane, q equator), P days, R km, GM km3/s2, rho g/cm3', ['planet', 'name', 'first', 'frame', 'a', 'e', 'i', 'P', 'R', 'dR', 'GM', 'dGM', 'rho', 'year', 'who'], moons)

// ---- half-lives
const H = JSON.parse(await get('half_life.json', 'https://raw.githubusercontent.com/openmc-dev/openmc/develop/openmc/data/half_life.json')), N = JSON.parse(fs.readFileSync('public/data/nuclides.json', 'utf8')), hl = []
for (const [z, n] of N.nuclides) { const t = H[`${N.symbols[z].toLowerCase()}${z + n}`]; if (t) hl.push([z, n, num(t, 5)]) }
write('half-lives', 'Half-lives in seconds of the ground states, from the ENDF/B-VIII.0 decay sublibrary as packaged by OpenMC. Z, N, seconds. A nucleus of natural abundance that is missing here is stable as far as anyone has seen', ['Z', 'N', 's'], hl)
