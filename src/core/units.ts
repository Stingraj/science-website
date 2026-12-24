const SUP: Record<string, string> = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }
export const sup = (n: number | string) => [...String(n)].map(c => SUP[c] ?? c).join('')
export const sub = (s: string) => s.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[+d])
/** Number with a sensible count of significant digits, true minus sign and × 10ⁿ for extremes. */
export function fmt(v: number | string | null | undefined, digits = 4): string {
  if (typeof v === 'string') return v; if (v == null || Number.isNaN(v)) return 'n/a'; if (!Number.isFinite(v)) return v > 0 ? '∞' : '−∞'; if (v === 0) return '0'
  const a = Math.abs(v); let s: string
  if (a >= 1e6 || a < 1e-3) { let e = Math.floor(Math.log10(a)); if (+(a / 10 ** e).toFixed(Math.max(0, digits - 1)) >= 10) e++; const m = (v / 10 ** e).toFixed(Math.max(0, digits - 1)).replace(/\.?0+$/, ''); s = `${m} × 10${sup(e)}` }
  else { const d = Math.max(0, digits - 1 - Math.floor(Math.log10(a))); s = v.toFixed(Math.min(8, d)); if (s.includes('.')) s = s.replace(/\.?0+$/, ''); const [i, f] = s.split('.'); if (i.replace('-', '').length > 4) s = i.replace(/\B(?=(\d{3})+$)/g, ' ') + (f ? '.' + f : '') }
  return s.replace(/^-/, '−').replace(/^−0$/, '0')
}
export const pct = (v: number, d = 1) => `${(v * 100).toFixed(d)}%`
/** Length in the unit a person would use at that scale. */
export function length(m: number) { const a = Math.abs(m); const U: [number, string][] = [[9.4607e15, 'light-years'], [1.495978707e11, 'au'], [1e3, 'km'], [1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm'], [1e-10, 'Å'], [1e-12, 'pm'], [1e-15, 'fm']]; const u = a >= 9e15 ? U[0] : a >= 1.4e10 ? U[1] : U.slice(2).find(q => a >= q[0] * 0.999) ?? U[10]; return `${fmt(m / u[0], 3)} ${u[1]}` }
export function duration(s: number) { const a = Math.abs(s); const U: [number, string][] = [[3.15576e16, 'billion years'], [3.15576e13, 'million years'], [3.15576e7, 'years'], [86400, 'days'], [3600, 'h'], [60, 'min'], [1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [1e-9, 'ns'], [1e-12, 'ps'], [1e-15, 'fs']]; const u = U.find(q => a >= q[0]) ?? U[11], n = fmt(s / u[0], 3); return `${n} ${n === '1' && (u[1] === 'days' || u[1] === 'years') ? u[1].slice(0, -1) : u[1]}` }
export const SCALE_MARKS: [number, string][] = [[-15, 'proton'], [-10, 'atom'], [-9, 'molecule'], [-7, 'virus'], [-5, 'cell'], [-3, 'grain of sand'], [0, 'person'], [3, 'mountain'], [7, 'Earth'], [9, 'Moon orbit'], [11, 'Sun distance'], [13, 'Solar System'], [17, 'nearest stars'], [21, 'Milky Way'], [23, 'galaxy cluster'], [27, 'observable universe']]
