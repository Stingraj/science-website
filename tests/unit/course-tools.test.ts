import { describe, expect, it } from 'vitest'
import { evaluate, holds, spoken, tex } from '@/course/lines'
import { judge, numbers } from '@/course/answer'
describe('the formula language', () => {
  it('works out numbers, derivatives, integrals and sums', () => {
    expect(evaluate('2 pi sqrt(L/g)', { L: 1, g: 9.81 })).toBeCloseTo(2.00607, 4); expect(evaluate('-2^2')).toBe(-4); expect(evaluate('2^-1')).toBe(0.5); expect(evaluate('2^3^2')).toBe(512); expect(evaluate('6/2*3')).toBe(9); expect(evaluate('1 - 2 - 3')).toBe(-4)
    expect(evaluate('D(x, t)', { x: 'A*cos(w*t)', A: 2, w: 3, t: 0.4 })).toBeCloseTo(-6 * Math.sin(1.2), 7); expect(evaluate('D2(x, t)', { x: 'A*cos(w*t)', A: 2, w: 3, t: 0.4 })).toBeCloseTo(-18 * Math.cos(1.2), 5)
    expect(evaluate('Int(x^2, x, 0, 3)')).toBeCloseTo(9, 8); expect(evaluate('Sum(k, k, 1, 100)')).toBe(5050); expect(evaluate('fact(5)')).toBe(120)
  })
  it('refuses what it cannot read', () => { for (const s of ['', '2 +', '(1', 'a $ b', 'x = = 2']) expect(() => evaluate(s, { a: 1, b: 1, x: 1 }), s).toThrow(); expect(() => evaluate('q')).toThrow(/no value/); expect(() => evaluate('a', { a: 'a' })).toThrow(/itself/); expect(() => holds('a', { a: 1 })).toThrow() })
  it('tells true lines from wrong ones', () => { const g = { m: 2, a: 3, F: 6 }; expect(holds('F = m*a', g)).toBe(true); expect(holds('F = m + a', g)).toBe(false); expect(holds('F = m*a = 6', g)).toBe(true); expect(holds('F ~ 6.1', g)).toBe(true); expect(holds('F ~ 7', g)).toBe(false); expect(holds('m < a <= 3', g)).toBe(true) })
  it('draws them', () => {
    expect(tex('T = 2*pi*sqrt(L/g)')).toBe('T = 2\\,\\pi\\,\\sqrt{\\frac{L}{g}}'); expect(tex('E = (a + b)*c')).toBe('E = \\left(a + b\\right)\\,c'); expect(tex('a - (b - c) = 1')).toBe('a - \\left(b - c\\right) = 1')
    expect(tex('D2(x, t) = -omega^2*x')).toBe('\\frac{d^2x}{dt^2} = -{\\omega}^{2}\\,x'); expect(tex('v_max ~ 6.67e-11')).toBe('v_{\\text{max}} \\approx 6.67\\times10^{-11}'); expect(tex('F_x = 3*4')).toBe('F_{x} = 3\\cdot 4'); expect(tex('DeltaE = sin(theta)^2')).toBe('\\Delta E = \\sin^{2} \\theta')
  })
})
describe('reading an answer', () => {
  it.each([['1.5', 1.5], ['1,5', 1.5], ['1 500', 1500], ['3e8', 3e8], ['3×10⁸', 3e8], ['3*10^8', 3e8], ['3 x 10^8', 3e8], ['6.6E-34', 6.6e-34], ['2.5·10⁻³', 2.5e-3], ['3/4', 0.75], ['2 pi', 2 * Math.PI], ['√2', Math.SQRT2], ['−4', -4], ['1.2 m/s', 1.2], ['v = 1.2', 1.2], ['12 %', 12], ['≈ 7', 7]] as [string, number][])('%s', (s, v) => { const n = numbers(s, 'm/s'); expect(n.length).toBeGreaterThan(0); expect(n[0] / v).toBeCloseTo(1, 9) })
  it.each([['9.81 m/s^2', 'm/s²'], ['9.81 m/s2', 'm/s²'], ['9.81m/s²', 'm/s²'], ['+9.81', 'm/s²'], ['9.81 Kg m^2 / s', 'kg m²/s'], ['9.81 um', 'µm'], ['9.81 µm', 'µm'], ['9.81 μm', 'µm'], ['9.81 ohm', 'Ω'], ['9.81 Ω', 'Ω'], ['9.81 degrees', '°'], ['9.81°', '°'], ['9.81 percent', '%'], ['9.81 per cent', '%'], ['9.81%', '%'], ['9.81 year', 'years'], ['9.81 Nm', 'N m'], ['9.81 × 10^24', '× 10²⁴'], ['9.81', '× 10²⁴'], ['9.81 g/cm3', 'g/cm³'], ['9.81 m s^-2', 'm/s²'], ['9.81 m s⁻²', 'm/s²'], ['9.81 km s^-1', 'km/s'], ['9.81 Million Years', 'million years'], ['9.81 metres/second', 'm/s'], ['9.81 minutes', 'min'], ['9.81 AU', 'au'], ['9.81 ev', 'eV'], ['9.81 MeV', 'MeV'], ['9.81 nm', 'nm'], ['9.81 kPa', 'kPa'], ['9.81×10⁻¹⁸ g', '× 10⁻¹⁸ g'], ['9.81 hours', 'h']])('reads %s in %s', (s, u) => { expect(numbers(s, u)[0]).toBeCloseTo(9.81, 9) })
  it('does not take another unit for the right one', () => { for (const [s, u] of [['5 nm', 'm'], ['5 km/s', 's'], ['5 m/s', 'm/s²'], ['5 g', 'kg'], ['5 cm', 'mm'], ['5 meV', 'MeV'], ['5 MV', 'mV'], ['5 nm', 'N m'], ['5 Nm', 'nm'], ['5 Mm', 'mm']]) expect(numbers(s, u), `${s} for ${u}`).toEqual([]) })
  it('takes 1,234 as either of its two meanings', () => { expect(numbers('1,234')).toEqual([1234, 1.234]); expect(numbers('1,234,567')).toEqual([1234567]) })
  it('does not take words for numbers', () => { for (const s of ['', 'ten', 'alert(1)', '1..2', '5 kg', '2 m m/s', 'constructor', '1e999']) expect(numbers(s, 'm/s'), s).toEqual([]) })
  it('names the mistake', () => {
    const o = { unit: 's', v: { L: 2 }, traps: [[v => 2 * Math.PI * v.L, 'You left out the root.']] as [(v: Record<string, number>) => number, string][], hint: 'Try the formula.' }, w = 2.837
    expect(judge('2.84', w, o).ok).toBe(true); expect(judge('2,84 s', w, o).ok).toBe(true); expect(judge('12.57', w, o).say).toMatch(/root/); expect(judge('-2.84', w, o).say).toMatch(/sign/); expect(judge('28.4', w, o).say).toMatch(/too large by a power/); expect(judge('0.00284', w, o).say).toMatch(/too small/); expect(judge('3', w, o).say).toMatch(/Close/); expect(judge('50', w, o).say).toBe('Try the formula.'); expect(judge('abc', w, o).say).toMatch(/not a number/); expect(judge('0', 0).ok).toBe(true)
  })
})
describe('spoken formulas', () => {
  it('say brackets, fractions and powers', () => {
    const S: [string, string][] = [['c^2 = a^2 + b^2 - 2*a*b*cos(C)', 'c squared equals a squared plus b squared minus 2 times a times b times the cosine of capital C'], ['m = (u/a + v/b)/2', 'm equals the fraction u over a plus v over b, over 2, end of fraction'], ['P = (U/(r + R))^2*R', 'capital P equals open bracket, the fraction capital U, over r plus capital R, end of fraction, close bracket squared times capital R'], ['D(x, t) = -k*x', 'the derivative of x by t equals minus k times x'], ['N ~ 2.7e6', 'capital N is about 2.7 times 10 to the power 6'], ['N_0*exp(-t/tau) < 1e-9', 'capital N 0 times e to the power open bracket, minus t over tau, close bracket is less than 10 to the power minus 9']]
    for (const [a, b] of S) expect(spoken(a)).toBe(b)
  })
})
