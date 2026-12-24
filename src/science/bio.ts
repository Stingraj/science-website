import { rng } from './rng'
export const CODONS: Record<string, string> = Object.fromEntries('TTTF TTCF TTAL TTGL CTTL CTCL CTAL CTGL ATTI ATCI ATAI ATGM GTTV GTCV GTAV GTGV TCTS TCCS TCAS TCGS CCTP CCCP CCAP CCGP ACTT ACCT ACAT ACGT GCTA GCCA GCAA GCGA TATY TACY TAA* TAG* CATH CACH CAAQ CAGQ AATN AACN AAAK AAGK GATD GACD GAAE GAGE TGTC TGCC TGA* TGGW CGTR CGCR CGAR CGGR AGTS AGCS AGAR AGGR GGTG GGCG GGAG GGGG'.split(' ').map(s => [s.slice(0, 3), s[3]]))
export const AA: Record<string, [string, number]> = { A: ['Alanine', 71.0788], R: ['Arginine', 156.1875], N: ['Asparagine', 114.1038], D: ['Aspartate', 115.0886], C: ['Cysteine', 103.1388], E: ['Glutamate', 129.1155], Q: ['Glutamine', 128.1307], G: ['Glycine', 57.0519], H: ['Histidine', 137.1411], I: ['Isoleucine', 113.1594], L: ['Leucine', 113.1594], K: ['Lysine', 128.1741], M: ['Methionine', 131.1926], F: ['Phenylalanine', 147.1766], P: ['Proline', 97.1167], S: ['Serine', 87.0782], T: ['Threonine', 101.1051], W: ['Tryptophan', 186.2132], Y: ['Tyrosine', 163.176], V: ['Valine', 99.1326] }
const CP: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G', N: 'N' }
export const cleanDNA = (s: string) => s.replace(/^>.*$/gm, '').toUpperCase().replace(/U/g, 'T').replace(/[^ACGTN]/g, '')
export const complement = (s: string) => [...s].map(c => CP[c] ?? 'N').join('')
export const reverseComplement = (s: string) => [...complement(s)].reverse().join('')
export const transcribe = (s: string) => s.replace(/T/g, 'U')
export function translate(s: string, frame = 0) { let p = ''; for (let i = frame; i + 2 < s.length; i += 3) p += CODONS[s.slice(i, i + 3)] ?? 'X'; return p }
export const gc = (s: string) => ([...s].filter(c => c === 'G' || c === 'C').length / (s.length || 1))
/** Open reading frames (ATG to stop) in all six frames. */
export function orfs(s: string, minAA = 20) {
  const out: { strand: 1 | -1; frame: number; start: number; end: number; protein: string }[] = []
  for (const strand of [1, -1] as const) { const q = strand === 1 ? s : reverseComplement(s); for (let f = 0; f < 3; f++) { let st = -1; for (let i = f; i + 2 < q.length; i += 3) { const c = q.slice(i, i + 3); if (st < 0 && c === 'ATG') st = i; else if (st >= 0 && CODONS[c] === '*') { const p = translate(q.slice(st, i)); if (p.length >= minAA) out.push({ strand, frame: f + 1, start: strand === 1 ? st + 1 : s.length - i - 2, end: strand === 1 ? i + 3 : s.length - st, protein: p }); st = -1 } } } }
  return out.sort((a, b) => b.protein.length - a.protein.length)
}
/** Nearest-neighbour thermodynamics, SantaLucia 1998 unified parameters; ΔH kcal/mol, ΔS cal/(mol·K). */
const NN: Record<string, [number, number]> = { AA: [-7.9, -22.2], AT: [-7.2, -20.4], TA: [-7.2, -21.3], CA: [-8.5, -22.7], GT: [-8.4, -22.4], CT: [-7.8, -21.0], GA: [-8.2, -22.2], CG: [-10.6, -27.2], GC: [-9.8, -24.4], GG: [-8.0, -19.9] }
export function meltingTemp(s: string, conc = 0.5e-6, na = 0.05) {
  if (s.length < 2 || /N/.test(s)) return null
  let H = 0, S = 0; for (let i = 0; i < s.length - 1; i++) { const p = s.slice(i, i + 2), v = NN[p] ?? NN[reverseComplement(p)]; H += v[0]; S += v[1] }
  for (const e of [s[0], s[s.length - 1]]) if ('GC'.includes(e)) { H += 0.1; S -= 2.8 } else { H += 2.3; S += 4.1 }
  const self = s === reverseComplement(s); if (self) S -= 1.4
  S += 0.368 * (s.length - 1) * Math.log(na)
  return { Tm: (1000 * H) / (S + 1.987 * Math.log(conc / (self ? 1 : 4))) - 273.15, H, S, G37: H - (310.15 * S) / 1000 }
}
export const proteinMass = (p: string) => [...p].reduce((s, a) => s + (AA[a]?.[1] ?? 0), 18.01528)
/** Wright–Fisher allele-frequency trajectories with selection and mutation. */
export function wrightFisher(N: number, p0: number, s: number, h: number, mu: number, gens: number, reps: number, seed: number) {
  const R = rng(seed), out: Float32Array[] = []
  for (let r = 0; r < reps; r++) { const t = new Float32Array(gens + 1); let p = p0; t[0] = p
    for (let g = 1; g <= gens; g++) { const q = 1 - p, wA = 1 + s, wH = 1 + h * s, w = p * p * wA + 2 * p * q * wH + q * q; let e = (p * p * wA + p * q * wH) / w; e = e * (1 - mu) + (1 - e) * mu; const n = 2 * N; let k = 0; if (n * e * (1 - e) > 25) k = Math.max(0, Math.min(n, Math.round(n * e + R.normal() * Math.sqrt(n * e * (1 - e))))); else if (e < 0.5) { let j = 0; const L = Math.log(1 - e); if (e > 0) for (;;) { j += Math.floor(Math.log(1 - R()) / L) + 1; if (j > n) break; k++ } } else { let j = 0, m = 0; const L = Math.log(e); if (e < 1) for (;;) { j += Math.floor(Math.log(1 - R()) / L) + 1; if (j > n) break; m++ } k = n - m } p = k / n; t[g] = p }
    out.push(t) }
  return out
}
/** Kimura's fixation probability for an additive allele at starting frequency p. */
export const kimura = (N: number, s: number, p: number) => (Math.abs(s) < 1e-9 ? p : (1 - Math.exp(-2 * N * s * p)) / (1 - Math.exp(-2 * N * s)))
export function punnett(a: string, b: string) {
  const gam = (g: string) => { const loci = g.match(/../g) ?? []; return loci.reduce<string[]>((acc, l) => acc.flatMap(x => [x + l[0], x + l[1]]), ['']) }
  const A = gam(a), B = gam(b), norm = (x: string, y: string) => [...x].map((c, i) => [c, y[i]].sort((p, q) => (p.toLowerCase() === q.toLowerCase() ? (p < q ? -1 : 1) : 0)).join('')).join('')
  const grid = A.map(x => B.map(y => norm(x, y))), count: Record<string, number> = {}, ph: Record<string, number> = {}
  for (const g of grid.flat()) { count[g] = (count[g] ?? 0) + 1; const p = (g.match(/../g) ?? []).map(l => (/[A-Z]/.test(l) ? l[0].toUpperCase() + '–' : l)).join(' '); ph[p] = (ph[p] ?? 0) + 1 }
  return { rows: A, cols: B, grid, genotypes: count, phenotypes: ph, total: A.length * B.length }
}
/** SEIR epidemic right-hand side in fractions of the population. */
export const seir = (R0: number, incub: number, inf: number) => (_t: number, y: ArrayLike<number>, o: Float64Array) => { const b = R0 / inf, i = b * y[0] * y[2]; o[0] = -i; o[1] = i - y[1] / incub; o[2] = y[1] / incub - y[2] / inf; o[3] = y[2] / inf }
/** Ideal B-DNA backbone and base positions (3.4 Å rise, 10.5 bp per turn). */
export function bDNA(seq: string, rise = 3.4, perTurn = 10.5) {
  return [...seq].map((b, i) => { const t = (i * 2 * Math.PI) / perTurn, y = (i - (seq.length - 1) / 2) * rise, g = (2 * Math.PI * 147) / 360; return { base: b, pair: CP[b] ?? 'N', y, a: [10 * Math.cos(t), y, 10 * Math.sin(t)], b: [10 * Math.cos(t + g), y, 10 * Math.sin(t + g)], t } })
}

const B62_ORDER = 'ARNDCQEGHILKMFPSTWYV', B62 = [[4, -1, -2, -2, 0, -1, -1, 0, -2, -1, -1, -1, -1, -2, -1, 1, 0, -3, -2, 0], [-1, 5, 0, -2, -3, 1, 0, -2, 0, -3, -2, 2, -1, -3, -2, -1, -1, -3, -2, -3], [-2, 0, 6, 1, -3, 0, 0, 0, 1, -3, -3, 0, -2, -3, -2, 1, 0, -4, -2, -3], [-2, -2, 1, 6, -3, 0, 2, -1, -1, -3, -4, -1, -3, -3, -1, 0, -1, -4, -3, -3], [0, -3, -3, -3, 9, -3, -4, -3, -3, -1, -1, -3, -1, -2, -3, -1, -1, -2, -2, -1], [-1, 1, 0, 0, -3, 5, 2, -2, 0, -3, -2, 1, 0, -3, -1, 0, -1, -2, -1, -2], [-1, 0, 0, 2, -4, 2, 5, -2, 0, -3, -3, 1, -2, -3, -1, 0, -1, -3, -2, -2], [0, -2, 0, -1, -3, -2, -2, 6, -2, -4, -4, -2, -3, -3, -2, 0, -2, -2, -3, -3], [-2, 0, 1, -1, -3, 0, 0, -2, 8, -3, -3, -1, -2, -1, -2, -1, -2, -2, 2, -3], [-1, -3, -3, -3, -1, -3, -3, -4, -3, 4, 2, -3, 1, 0, -3, -2, -1, -3, -1, 3], [-1, -2, -3, -4, -1, -2, -3, -4, -3, 2, 4, -2, 2, 0, -3, -2, -1, -2, -1, 1], [-1, 2, 0, -1, -3, 1, 1, -2, -1, -3, -2, 5, -1, -3, -1, 0, -1, -3, -2, -2], [-1, -1, -2, -3, -1, 0, -2, -3, -2, 1, 2, -1, 5, 0, -2, -1, -1, -1, -1, 1], [-2, -3, -3, -3, -2, -3, -3, -3, -1, 0, 0, -3, 0, 6, -4, -2, -2, 1, 3, -1], [-1, -2, -2, -1, -3, -1, -1, -2, -2, -3, -3, -1, -2, -4, 7, -1, -1, -4, -3, -2], [1, -1, 1, 0, -1, 0, 0, 0, -1, -2, -2, 0, -1, -2, -1, 4, 1, -3, -2, -2], [0, -1, 0, -1, -1, -1, -1, -2, -2, -1, -1, -1, -1, -2, -1, 1, 5, -2, -2, 0], [-3, -3, -4, -4, -2, -2, -3, -2, -2, -3, -2, -3, -1, 1, -4, -3, -2, 11, 2, -3], [-2, -2, -2, -3, -2, -1, -2, -3, 2, -1, -1, -2, -1, 3, -3, -2, -2, 2, 7, -1], [0, -3, -3, -3, -1, -2, -2, -3, -3, 3, 1, -2, 1, -1, -2, -2, 0, -3, -1, 4]]
/** BLOSUM62 substitution score (Henikoff & Henikoff 1992). Unknown residues score -1. */
export const blosum62 = (a: string, b: string) => { const i = B62_ORDER.indexOf(a), j = B62_ORDER.indexOf(b); return i < 0 || j < 0 ? -1 : B62[i][j] }
export interface Alignment { a: string; b: string; mid: string; score: number; identity: number; similar: number; gaps: number; startA: number; startB: number }
/** Pairwise alignment with affine gaps: Needleman–Wunsch (global) or Smith–Waterman (local), by Gotoh's method. */
export function align(a: string, b: string, o: { score: (x: string, y: string) => number; open: number; extend: number; local?: boolean }): Alignment {
  const n = a.length, m = b.length, W = m + 1, NEG = -1e9, M = new Float64Array((n + 1) * W).fill(NEG), X = new Float64Array((n + 1) * W).fill(NEG), Y = new Float64Array((n + 1) * W).fill(NEG); M[0] = 0
  if (o.local) M.fill(0); for (let i = 1; i <= n; i++) { X[i * W] = o.local ? NEG : -o.open - (i - 1) * o.extend; if (!o.local) M[i * W] = NEG } for (let j = 1; j <= m; j++) { Y[j] = o.local ? NEG : -o.open - (j - 1) * o.extend; if (!o.local) M[j] = NEG }
  let best = o.local ? 0 : NEG, bi = n, bj = m
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { const k = i * W + j, d = k - W - 1, s = o.score(a[i - 1], b[j - 1]), p = Math.max(M[d], X[d], Y[d]); M[k] = (o.local ? Math.max(0, p) : p) + s; X[k] = Math.max(M[k - W] - o.open, Y[k - W] - o.open, X[k - W] - o.extend); Y[k] = Math.max(M[k - 1] - o.open, X[k - 1] - o.open, Y[k - 1] - o.extend); if (o.local && M[k] > best) { best = M[k]; bi = i; bj = j } }
  const top = (k: number) => (M[k] >= X[k] && M[k] >= Y[k] ? 0 : X[k] >= Y[k] ? 1 : 2); let i = bi, j = bj, st = o.local ? 0 : top(n * W + m), A = '', B = ''; if (!o.local) best = Math.max(M[n * W + m], X[n * W + m], Y[n * W + m])
  while (i > 0 || j > 0) { const k = i * W + j; if (st === 0) { if (i === 0 || j === 0) break; const s = o.score(a[i - 1], b[j - 1]), d = k - W - 1, stop = o.local && Math.abs(M[k] - s) < 1e-9 && Math.max(M[d], X[d], Y[d]) <= 0; A = a[--i] + A; B = b[--j] + B; if (stop) break; st = top(d) } else if (st === 1) { const u = k - W, v = X[k]; A = a[--i] + A; B = '-' + B; st = Math.abs(X[u] - o.extend - v) < 1e-9 && i > 0 ? 1 : M[u] >= Y[u] ? 0 : 2; if (i === 0 && j > 0) st = 2 } else { const u = k - 1, v = Y[k]; B = b[--j] + B; A = '-' + A; st = Math.abs(Y[u] - o.extend - v) < 1e-9 && j > 0 ? 2 : M[u] >= X[u] ? 0 : 1; if (j === 0 && i > 0) st = 1 } }
  let id = 0, sim = 0, g = 0, mid = ''; for (let q = 0; q < A.length; q++) { if (A[q] === '-' || B[q] === '-') { g++; mid += ' ' } else if (A[q] === B[q]) { id++; sim++; mid += '|' } else if (o.score(A[q], B[q]) > 0) { sim++; mid += ':' } else mid += ' ' }
  return { a: A, b: B, mid, score: best, identity: id, similar: sim, gaps: g, startA: i, startB: j }
}
