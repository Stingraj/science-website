import { describe, expect, it } from 'vitest'
import { LBM, insideNaca } from '@/science/lbm'
describe('Lattice Boltzmann', () => {
  it('sheds vortices behind a cylinder at the measured Strouhal number and drag (Re = 100)', () => {
    const D = 16, u = 0.1, nx = 240, ny = 200, s = new LBM(nx, ny, u, (u * D) / 100), cx = 64, cy = ny / 2 + 0.5
    s.setSolid((x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= (D / 2) ** 2); s.init()
    for (let i = 0; i < 9000; i++) s.step()
    const L: number[] = []; let d = 0; for (let i = 0; i < 5000; i++) { s.step(); L.push(s.fy); d += s.fx }
    const m = L.reduce((a, b) => a + b, 0) / L.length, up: number[] = []; for (let i = 1; i < L.length; i++) if (L[i - 1] < m && L[i] >= m) up.push(i)
    const T = (up.at(-1)! - up[0]) / (up.length - 1), St = D / (T * u), Cd = d / 5000 / (0.5 * u * u * D)
    console.log('cylinder Re=100: St', St.toFixed(3), 'Cd', Cd.toFixed(3))
    expect(St).toBeGreaterThan(0.155); expect(St).toBeLessThan(0.195); expect(Cd).toBeGreaterThan(1.25); expect(Cd).toBeLessThan(1.65)
  })
  it('describes a NACA 0012 section 12% thick', () => { expect(insideNaca('0012', 0.3, 0.0595)).toBe(true); expect(insideNaca('0012', 0.3, 0.0605)).toBe(false) })
})
