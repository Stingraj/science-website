/** A ball thrown straight up in gravity g and caught T seconds later at the same height. The true flight is y = g t (T − t)/2. A trial path adds a bulge b sin(πt/T). */
export const flight = (t: number, T: number, g: number, b: number, wiggle = 1) => (g * t * (T - t)) / 2 + b * Math.sin((wiggle * Math.PI * t) / T)
/** Kinetic minus potential energy, added up along the path, for a ball of mass m. Exact. */
export const action = (T: number, g: number, m: number, b: number, wiggle = 1) => m * (-(g * g * T ** 3) / 24 + (b * b * Math.PI ** 2 * wiggle ** 2) / (4 * T))
/** The same by adding up small pieces, for any path. */
export function addUp(y: (t: number) => number, T: number, g: number, m: number, n = 2000) { let s = 0; const h = T / n; for (let i = 0; i < n; i++) { const a = y(i * h), b = y((i + 1) * h); s += (0.5 * m * ((b - a) / h) ** 2 - (m * g * (a + b)) / 2) * h } return s }
/** Free particle from (−1, 0) to (1, 0) by way of (0, y): phase of the little arrow against the straight path, in radians. n is the number of wavelengths that fit the straight path. */
export const phase = (y: number, n: number) => 2 * Math.PI * n * (Math.hypot(1, y) - 1)
/** Arrows of all ways through heights −w…w added head to tail. */
export function arrows(n: number, w: number, count: number) { const x = [0], y = [0]; for (let i = 0; i < count; i++) { const f = phase(-w + (2 * w * (i + 0.5)) / count, n); x.push(x[i] + Math.cos(f) / count); y.push(y[i] + Math.sin(f) / count) } return { x, y, length: Math.hypot(x[count], y[count]) } }
/** A ball that rolls without friction in a dish whose height is ½(x² + s y²). Returns the change of the state x, y, vx, vy over time h. */
export function dish(q: number[], s: number, h: number) { const f = (v: number[]) => [v[2], v[3], -v[0], -s * v[1]], a = f(q), b = f(q.map((v, i) => v + (h / 2) * a[i])), c = f(q.map((v, i) => v + (h / 2) * b[i])), d = f(q.map((v, i) => v + h * c[i])); return q.map((v, i) => v + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i])) }
