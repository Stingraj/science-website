// Grows the snow crystal shown on the homepage with Reiter's cellular automaton (Chaos, Solitons & Fractals 23, 2005):
// a cell freezes when its water reaches 1; vapour diffuses between unfrozen cells; frozen edges gain water each step.
// alpha = 2.5 (diffusion), beta = 0.35 (background vapour), gamma = 0.001 (addition). Output: Int16 triples q, r, thickness*256.
import fs from 'node:fs'
const N = 90, a = 2.5, b = 0.35, g = 0.001, W = 2 * N + 1, D = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]], id = (q, r) => (r + N) * W + q + N, inn = (q, r) => Math.abs(q) < N && Math.abs(r) < N && Math.abs(q + r) < N
const s = new Float32Array(W * W).fill(b), u = new Float32Array(W * W), rec = new Uint8Array(W * W); s[id(0, 0)] = 1; let R = 0, t = 0
for (; R <= N - 6; t++) {
  for (let r = 1 - N; r < N; r++) for (let q = 1 - N; q < N; q++) if (inn(q, r)) { const i = id(q, r); let k = s[i] >= 1; if (!k) for (const [x, y] of D) if (s[id(q + x, r + y)] >= 1) { k = true; break } rec[i] = +k; u[i] = k ? 0 : s[i] }
  for (let r = 1 - N; r < N; r++) for (let q = 1 - N; q < N; q++) if (inn(q, r)) { const i = id(q, r); let m = 0; for (const [x, y] of D) m += inn(q + x, r + y) ? u[id(q + x, r + y)] : b; const v = u[i] + (a / 2) * (m / 6 - u[i]); s[i] = rec[i] ? s[i] + g + v : v; if (s[i] >= 1) R = Math.max(R, Math.abs(q), Math.abs(r), Math.abs(q + r)) }
}
const out = []; for (let r = 1 - N; r < N; r++) for (let q = 1 - N; q < N; q++) if (inn(q, r) && s[id(q, r)] >= 1) out.push(q, r, Math.min(32767, Math.round(s[id(q, r)] * 256)))
fs.writeFileSync('public/data/snow.bin', Buffer.from(Int16Array.from(out).buffer)); console.log(`${out.length / 3} cells after ${t} steps`)
