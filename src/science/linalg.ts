/** Dense linear algebra for small systems. */
export function solve(A: Float64Array, b: Float64Array, n: number) {
  const a = Float64Array.from(A), x = Float64Array.from(b)
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r * n + c]) > Math.abs(a[p * n + c])) p = r
    if (Math.abs(a[p * n + c]) < 1e-9 * Math.abs(A[c * n + c] || 1)) throw new Error('Singular system')
    if (p !== c) { for (let k = 0; k < n; k++) [a[c * n + k], a[p * n + k]] = [a[p * n + k], a[c * n + k]]; [x[c], x[p]] = [x[p], x[c]] }
    for (let r = c + 1; r < n; r++) { const f = a[r * n + c] / a[c * n + c]; if (f) { for (let k = c; k < n; k++) a[r * n + k] -= f * a[c * n + k]; x[r] -= f * x[c] } }
  }
  for (let r = n - 1; r >= 0; r--) { let s = x[r]; for (let k = r + 1; k < n; k++) s -= a[r * n + k] * x[k]; x[r] = s / a[r * n + r] }
  return x
}
/** Eigenvalues and eigenvectors of a symmetric matrix by cyclic Jacobi rotations, sorted descending. */
export function eigSym(M: number[][]) {
  const n = M.length, a = M.map(r => [...r]), v = M.map((_, i) => M.map((_, j) => +(i === j)))
  for (let sweep = 0; sweep < 80; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i][j] ** 2
    if (off < 1e-22) break
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-300) continue
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c
      for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y }
      for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y }
      for (let k = 0; k < n; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y }
    }
  }
  const o = a.map((_, i) => i).sort((i, j) => a[j][j] - a[i][i])
  return { values: o.map(i => a[i][i]), vectors: o.map(i => v.map(r => r[i])) }
}
export const det3 = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
/** Real eigenpairs of a general 3×3 matrix via its characteristic cubic. Complex pairs are reported as such. */
export function eig3(m: number[][]) {
  const tr = m[0][0] + m[1][1] + m[2][2], d = det3(m)
  const c1 = m[0][0] * m[1][1] - m[0][1] * m[1][0] + m[0][0] * m[2][2] - m[0][2] * m[2][0] + m[1][1] * m[2][2] - m[1][2] * m[2][1]
  const p = c1 - tr * tr / 3, q = (-2 * tr ** 3) / 27 + (tr * c1) / 3 - d, D = (q / 2) ** 2 + (p / 3) ** 3, roots: number[] = []; let complex: { re: number; im: number } | null = null
  if (D > 1e-12) { const s = Math.sqrt(D), u = Math.cbrt(-q / 2 + s), w = Math.cbrt(-q / 2 - s); roots.push(u + w + tr / 3); complex = { re: -(u + w) / 2 + tr / 3, im: (Math.sqrt(3) / 2) * (u - w) } }
  else { const r = 2 * Math.sqrt(Math.max(0, -p / 3)), t = r ? Math.acos(Math.max(-1, Math.min(1, (3 * q) / (p * r)))) / 3 : 0; for (let k = 0; k < 3; k++) roots.push(r * Math.cos(t - (2 * Math.PI * k) / 3) + tr / 3) }
  const vectors = roots.map(l => { const A = m.map((r, i) => r.map((v, j) => v - (i === j ? l : 0))); let best = [0, 0, 0], bn = 0; for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { const c = [A[i][1] * A[j][2] - A[i][2] * A[j][1], A[i][2] * A[j][0] - A[i][0] * A[j][2], A[i][0] * A[j][1] - A[i][1] * A[j][0]], n = Math.hypot(...c); if (n > bn) { bn = n; best = c.map(v => v / n) } } return best })
  return { roots, vectors, complex, det: d, trace: tr }
}
