// Every atomic nucleus that has been observed, from the NUBASE2020 evaluation: mass, half-life, ways of decay, share in nature, year of discovery.
// usage: node scripts/assets/build_nubase.mjs <nubase_1.mas20>
// The table: https://www-nds.iaea.org/amdc/ (Kondev, Wang, Huang, Naimi, Audi 2021, doi:10.1088/1674-1137/abddae)
import fs from 'node:fs'
const Y = 31556926, UNIT = { ys: 1e-24, zs: 1e-21, as: 1e-18, fs: 1e-15, ps: 1e-12, ns: 1e-9, us: 1e-6, ms: 1e-3, s: 1, m: 60, h: 3600, d: 86400, y: Y, ky: 1e3 * Y, My: 1e6 * Y, Gy: 1e9 * Y, Ty: 1e12 * Y, Py: 1e15 * Y, Ey: 1e18 * Y, Zy: 1e21 * Y, Yy: 1e24 * Y }
/* Slips in the file: some shares are broken by a space after the first digits, and tellurium-126 has lost a digit (the shares of tellurium add up to 100 only with 18.84). */
const FIX = { '52-126': 18.84 }, isomer = {}
const rows = [], more = [], left = [], num = s => (s && Number.isFinite(+s) ? +s : null)
for (const l of fs.readFileSync(process.argv[2], 'latin1').split('\n')) {
  if (!l || l[0] === '#') continue
  if (l[7] !== '0') { const m = /IS=([\d.]+)/.exec(l.slice(119)); if (m) isomer[`${+l.slice(4, 7)}-${+l.slice(0, 3)}`] = +m[1]; continue }
  const A = +l.slice(0, 3), Z = +l.slice(4, 7), cut = (a, b) => l.slice(a - 1, b).trim(), me = cut(19, 31), T = cut(70, 78), unit = cut(79, 80), dT = cut(82, 88), year = num(cut(115, 118)), br = cut(120, 209).replace(/IS=(\d+\.\d) (\d{4,})/, 'IS=$1$2'); if (Z < 1 || A < 2) continue
  if (!year || !me) { left.push(cut(12, 16)); if (me) more.push([Z, A - Z, +me.replace('#', '')]); continue }
  /* How the half-life is known: m measured, e estimated from neighbours, > lower limit, < upper limit, ~ rough, s stable, u falls apart at once, ? not known */
  const n = num(T.replace(/[#<>~]/g, '')), sec = n === null ? null : +(n * UNIT[unit]).toPrecision(6), how = T === 'stbl' ? 's' : T.startsWith('p-unst') ? 'u' : n === null ? '?' : T.includes('#') ? 'e' : /[<>~]/.exec(T)?.[0] ?? 'm', limit = /^>\s*([\d.]+)\s*([a-zA-Z]+)$/.exec(dT); if (sec !== null && !UNIT[unit]) throw new Error(`${l.slice(0, 20)} unit ${unit}`)
  const is = /IS=([\d.]+)/.exec(br), ways = br.split(';').map(s => s.trim()).filter(s => s && !s.startsWith('IS') && !s.startsWith('IT')).map(s => { const m = /^([^\s=~<>?]+)\s*(=|~|<|>|\?|$)\s*([\d.]*(?:e-?\d+)?)/i.exec(s); if (!m) throw new Error(`${l.slice(0, 20)} way ${s}`); return [m[1], m[2] === '?' || m[3] === '' ? (m[2] === '=' && s.includes('=?') ? 'seen' : null) : m[2] === '<' ? null : +m[3]] })
  rows.push([Z, A - Z, +me.replace('#', ''), me.includes('#') ? 1 : 0, how, sec, limit ? +(limit[1] * UNIT[limit[2]]).toPrecision(4) : null, FIX[`${Z}-${A}`] ?? (is ? +is[1] : 0), year, ways])
}
for (const r of rows) r[7] ||= isomer[`${r[0]}-${r[0] + r[1]}`] ?? 0 /* tantalum-180 occurs in nature as an excited form */
for (const z of new Set(rows.filter(r => r[7]).map(r => r[0]))) { const sum = rows.filter(r => r[0] === z).reduce((a, r) => a + r[7], z === 1 ? 99.9855 : 0); if (Math.abs(sum - 100) > 0.06) throw new Error(`shares of element ${z} add up to ${sum}`) }
rows.sort((a, b) => a[0] - b[0] || a[1] - b[1])
const f = 'public/data/atlas/nuclides.json'; fs.writeFileSync(f, JSON.stringify({ about: 'NUBASE2020: every nucleus with a year of discovery, in its normal state. me: mass excess in keV; est: 1 when the mass is estimated from neighbours; how: m measured, e estimated from neighbours, > lower limit, < upper limit, ~ rough, s no decay seen, u falls apart at once, ? not known; s: half-life in seconds; min: lower limit in seconds for those without a seen decay; ab: percent of the element in nature; ways: kind of decay with its percentage, "seen" when seen without a percentage, null when only possible. more: Z, N and estimated mass excess of nuclei nobody has observed, to work out energies', fields: ['Z', 'N', 'me', 'est', 'how', 's', 'min', 'ab', 'year', 'ways'], more, rows }).replace(/\],\[(?=\d+,\d+,-?[\d.]+,[01],")/g, '],\n['))
console.log(rows.length, 'nuclei', (fs.statSync(f).size / 1000).toFixed(0), 'kB; left out, never observed or without a mass:', left.length)
