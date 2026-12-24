/** PDB, SDF/MOL and XYZ readers plus covalent-bond perception. */
export interface Atom { el: string; x: number; y: number; z: number; name?: string; res?: string; seq?: number; chain?: string; het?: boolean; b?: number; serial?: number; charge?: number }
export interface Residue { name: string; seq: number; chain: string; start: number; end: number; ca: number; o: number; ss: 'H' | 'E' | 'C'; nucleic: boolean; p: number }
export interface Structure { atoms: Atom[]; bonds: [number, number, number][]; residues: Residue[]; title: string; id?: string; method?: string; resolution?: number; format: string; chains: string[] }
export const COV: Record<string, number> = { H: 0.31, C: 0.76, N: 0.71, O: 0.66, F: 0.57, P: 1.07, S: 1.05, CL: 1.02, BR: 1.2, I: 1.39, B: 0.84, SI: 1.11, SE: 1.2, NA: 1.66, MG: 1.41, K: 2.03, CA: 1.76, MN: 1.39, FE: 1.32, CO: 1.26, NI: 1.24, CU: 1.32, ZN: 1.22 }
const NUC = new Set(['DA', 'DT', 'DG', 'DC', 'A', 'U', 'G', 'C', 'I', 'DI', 'DU']), IONS = new Set(['NA', 'K', 'MG', 'CA', 'ZN', 'MN', 'CL'])

export function perceiveBonds(a: Atom[]): [number, number, number][] {
  const cell = 2.6, grid = new Map<string, number[]>(), out: [number, number, number][] = []
  a.forEach((p, i) => {
    const c = [Math.floor(p.x / cell), Math.floor(p.y / cell), Math.floor(p.z / cell)], ri = COV[p.el.toUpperCase()] ?? 1.2
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (const j of grid.get(`${c[0] + x},${c[1] + y},${c[2] + z}`) ?? []) {
      const q = a[j]; if (p.el === 'H' && q.el === 'H') continue
      if (IONS.has(p.el.toUpperCase()) && p.het || IONS.has(q.el.toUpperCase()) && q.het) continue
      const d2 = (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2, m = ri + (COV[q.el.toUpperCase()] ?? 1.2) + 0.4
      if (d2 > 0.16 && d2 < m * m) out.push([j, i, 1])
    }
    const k = c.join(); const L = grid.get(k); if (L) L.push(i); else grid.set(k, [i])
  })
  return out
}
export function parsePDB(text: string): Structure {
  const atoms: Atom[] = [], hel: [string, number, number][] = [], sh: [string, number, number][] = []; let title = '', id = '', method = '', resolution: number | undefined, model = 0
  for (const l of text.split('\n')) {
    const r = l.slice(0, 6)
    if (r === 'MODEL ') { if (++model > 1) break }
    else if (r === 'HEADER') id = l.slice(62, 66).trim()
    else if (r === 'TITLE ') title += (title ? ' ' : '') + l.slice(10, 80).trim()
    else if (r === 'EXPDTA') method = l.slice(10, 79).trim()
    else if (l.startsWith('REMARK   2 RESOLUTION.')) { const v = parseFloat(l.slice(23, 30)); if (v) resolution = v }
    else if (r === 'HELIX ') hel.push([l[19], +l.slice(21, 25), +l.slice(33, 37)])
    else if (r === 'SHEET ') sh.push([l[21], +l.slice(22, 26), +l.slice(33, 37)])
    else if (r === 'ATOM  ' || r === 'HETATM') {
      const alt = l[16]; if (alt !== ' ' && alt !== 'A' && alt !== '1') continue
      const nm = l.slice(12, 16), res = l.slice(17, 20).trim(); let el = l.slice(76, 78).trim(); if (!el) el = nm.slice(0, 2).replace(/[^A-Za-z]/g, '').slice(0, 1)
      atoms.push({ el: el[0] + el.slice(1).toLowerCase(), x: +l.slice(30, 38), y: +l.slice(38, 46), z: +l.slice(46, 54), name: nm.trim(), res, chain: l[21].trim() || 'A', seq: +l.slice(22, 26), het: r === 'HETATM', b: +l.slice(60, 66) || 0, serial: +l.slice(6, 11) })
    }
  }
  if (!atoms.length) throw new Error('No ATOM or HETATM records found in this file')
  const residues: Residue[] = []
  for (let i = 0; i < atoms.length;) { const a = atoms[i]; let j = i; while (j < atoms.length && atoms[j].seq === a.seq && atoms[j].chain === a.chain && atoms[j].res === a.res) j++
    const find = (n: string) => { for (let k = i; k < j; k++) if (atoms[k].name === n) return k; return -1 }, nucleic = NUC.has(a.res!)
    let ss: Residue['ss'] = 'C'; if (!nucleic) { if (hel.some(h => h[0] === a.chain && a.seq! >= h[1] && a.seq! <= h[2])) ss = 'H'; else if (sh.some(h => h[0] === a.chain && a.seq! >= h[1] && a.seq! <= h[2])) ss = 'E' }
    residues.push({ name: a.res!, seq: a.seq!, chain: a.chain!, start: i, end: j, ca: a.het && a.res !== 'MSE' && a.res !== 'CRO' ? -1 : find('CA'), o: find('O'), ss, nucleic, p: nucleic ? find("C4'") : -1 }); i = j }
  const cap = title ? title[0] + title.slice(1).toLowerCase() : 'Structure'
  return { atoms, bonds: perceiveBonds(atoms), residues, title: cap, id, method, resolution, format: 'PDB', chains: [...new Set(atoms.map(a => a.chain!))] }
}
export function parseMol(text: string): Structure {
  const L = text.replace(/\r/g, '').split('\n'), c = L[3] ?? ''
  if (c.includes('V3000')) {
    const atoms: Atom[] = [], bonds: [number, number, number][] = []; let m = ''
    for (const l of L) { const s = l.replace(/^M {2}V30 /, '').trim(); if (/^BEGIN/.test(s)) m = s.split(' ')[1]; else if (/^END/.test(s)) m = ''; else if (m === 'ATOM') { const t = s.split(/\s+/); atoms.push({ el: t[1], x: +t[2], y: +t[3], z: +t[4] }) } else if (m === 'BOND') { const t = s.split(/\s+/); bonds.push([+t[2] - 1, +t[3] - 1, +t[1]]) } }
    return { atoms, bonds, residues: [], title: L[0].trim() || 'Molecule', format: 'MOL V3000', chains: [] }
  }
  const na = +c.slice(0, 3), nb = +c.slice(3, 6); if (!na) throw new Error('The counts line of this MOL/SDF file could not be read')
  const atoms = L.slice(4, 4 + na).map(l => ({ x: +l.slice(0, 10), y: +l.slice(10, 20), z: +l.slice(20, 30), el: l.slice(31, 34).trim() }))
  const bonds = L.slice(4 + na, 4 + na + nb).map(l => [+l.slice(0, 3) - 1, +l.slice(3, 6) - 1, +l.slice(6, 9)] as [number, number, number])
  if (atoms.some(a => !Number.isFinite(a.x + a.y + a.z) || !a.el)) throw new Error('An atom line in this MOL/SDF file is malformed')
  return { atoms, bonds, residues: [], title: L[0].trim() || 'Molecule', format: 'MOL', chains: [] }
}
export function parseXYZ(text: string): Structure {
  const L = text.replace(/\r/g, '').split('\n'), n = parseInt(L[0]); if (!(n > 0)) throw new Error('An XYZ file starts with the number of atoms')
  const atoms = L.slice(2, 2 + n).map(l => { const t = l.trim().split(/\s+/); return { el: t[0], x: +t[1], y: +t[2], z: +t[3] } })
  if (atoms.length < n || atoms.some(a => !Number.isFinite(a.x + a.y + a.z))) throw new Error('Some coordinates in this XYZ file are missing or malformed')
  return { atoms, bonds: perceiveBonds(atoms), residues: [], title: L[1]?.trim() || 'Molecule', format: 'XYZ', chains: [] }
}
export function parseStructure(name: string, text: string): Structure {
  const e = name.toLowerCase().split('.').pop()
  if (e === 'pdb' || e === 'ent' || /^(HEADER|ATOM {2}|HETATM|REMARK)/m.test(text)) return parsePDB(text)
  if (e === 'mol' || e === 'sdf' || e === 'mdl' || /V[23]000/.test(text)) return parseMol(text)
  if (e === 'xyz' || /^\s*\d+\s*$/.test(text.split('\n')[0])) return parseXYZ(text)
  throw new Error('Supported files are PDB, MOL, SDF and XYZ')
}
export function toXYZ(s: Structure) { return `${s.atoms.length}\n${s.title}\n` + s.atoms.map(a => `${a.el} ${a.x.toFixed(4)} ${a.y.toFixed(4)} ${a.z.toFixed(4)}`).join('\n') + '\n' }
export function toMol(s: Structure) { const p = (v: number | string, n: number) => String(v).padStart(n); return `${s.title}\n  SCIENCE 3D\n\n${p(s.atoms.length, 3)}${p(s.bonds.length, 3)}  0  0  0  0  0  0  0  0999 V2000\n` + s.atoms.map(a => `${p(a.x.toFixed(4), 10)}${p(a.y.toFixed(4), 10)}${p(a.z.toFixed(4), 10)} ${a.el.padEnd(3)} 0  0  0  0  0  0  0  0  0  0  0  0`).join('\n') + '\n' + s.bonds.map(b => `${p(b[0] + 1, 3)}${p(b[1] + 1, 3)}${p(b[2], 3)}  0`).join('\n') + '\nM  END\n$$$$\n' }
export const dist = (a: Atom, b: Atom) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
export function angle(a: Atom, b: Atom, c: Atom) { const u = [a.x - b.x, a.y - b.y, a.z - b.z], v = [c.x - b.x, c.y - b.y, c.z - b.z]; return (Math.acos((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI }
export function torsion(a: Atom, b: Atom, c: Atom, d: Atom) { const s = (p: Atom, q: Atom) => [q.x - p.x, q.y - p.y, q.z - p.z], x = (u: number[], v: number[]) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], o = (u: number[], v: number[]) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; const b1 = s(a, b), b2 = s(b, c), b3 = s(c, d), n1 = x(b1, b2), n2 = x(b2, b3); return (Math.atan2(Math.hypot(...b2) * o(b1, n2), o(n1, n2)) * 180) / Math.PI }
