/** A number for a sentence, with so many digits: 1,234 or 0.0125, and with a power of ten where the zeros could not be counted. */
export function say(v: number, digits: number): string {
  if (!Number.isFinite(v)) return 'unknown'; if (v === 0) return '0'; const x = Number(v.toPrecision(digits)), a = Math.abs(x)
  if (a >= 1e7 || a < 1e-3) { const [m, e] = x.toExponential().split('e'); return m === '1' ? `$10^{${+e}}$` : `$${m}\\times10^{${+e}}$` }
  return x.toLocaleString('en-US', { maximumFractionDigits: 12 }).replace('-', '−')
}
/** Puts the values the program has worked out into the example. */
export const fill = (t: string, v: Record<string, number>) => t.replace(/\{([a-z]\w*):(\d)\}/gi, (_, k: string, d: string) => { if (!(k in v)) throw new Error(`The example uses {${k}}, which is not worked out`); return say(v[k], +d) })
