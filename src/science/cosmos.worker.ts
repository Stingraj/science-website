import { age, growth, Universe, type Cosmology } from './cosmos'
import { rng } from './rng'
/** Runs one universe from its youth to today and sends snapshots as they are ready. Positions are 16-bit parts of the box. */
self.onmessage = (ev: MessageEvent<{ c: Cosmology; box: number; m: number; seed: number }>) => {
  const { c, box, m, seed } = ev.data, n = 64, u = new Universe(c, box, m, n, 0.03, rng(seed * 13 + 5)), M = m ** 3, g0 = growth(c, 0.03)
  const send = () => { const pos = new Uint16Array(M * 3), den = new Uint8Array(M), s = u.stats(), r = u.density(), q = n / box, w = n - 1; for (let i = 0; i < M * 3; i++) pos[i] = Math.min(65535, Math.floor((u.x[i] / box) * 65536)); for (let i = 0; i < M; i++) { const d = 1 + r[((Math.floor(u.x[i * 3 + 2] * q) & w) * n + (Math.floor(u.x[i * 3 + 1] * q) & w)) * n + (Math.floor(u.x[i * 3] * q) & w)]; den[i] = Math.max(0, Math.min(255, 70 + 44 * Math.log10(Math.max(0.02, d)) * 1.35)) } (self as unknown as Worker).postMessage({ a: u.a, age: age(c, u.a), rms: s.rms, dense: s.dense, lin: growth(c, u.a) / g0, pos, den }, [pos.buffer, den.buffer]) }
  send(); let k = 0; while (u.a < 0.9995) { u.step(Math.min(1 - u.a, Math.max(0.006, u.a * 0.055))); if (++k % 2 === 0 || u.a >= 0.9995) send() } (self as unknown as Worker).postMessage({ done: true })
}
