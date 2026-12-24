import { describe, expect, it } from 'vitest'
import { agrees, numbersIn, read } from '@/connections/numbers'
const v = (s: string) => numbersIn(s).map(f => f.value)
describe('numbers in a text', () => {
  it('are found as digits, with words, and as powers of ten', () => {
    expect(v('About 150 million kilometres in 8.3 minutes.')).toEqual([150e6, 8.3]); expect(v('300,000 kilometres')).toEqual([3e5]); expect(v('a hundred thousand times')).toEqual([1e5]); expect(v('a hundred million')).toEqual([1e8]); expect(v('thousands of stars')).toEqual([1e3])
    expect(v('10²⁰ times larger')).toEqual([1e20]); expect(v('6.6 × 10⁻³⁴')[0]).toBeCloseTo(6.6e-34, 40); expect(v('half a million')).toEqual([5e5]); expect(v('six thousandths')[0]).toBeCloseTo(0.006, 12); expect(v('a ten-thousandth')[0]).toBeCloseTo(1e-4, 12); expect(v('a millionth')[0]).toBeCloseTo(1e-6, 12); expect(v('70 millionths')[0]).toBeCloseTo(7e-5, 12); expect(v('shells of 20, 80, 180 and more')).toEqual([20, 80, 180]); expect(agrees('more than nine tenths', 0.92)).toBe(true); expect(agrees('about nine tenths', 0.5)).toBe(false); expect(v('In 1969 people walked there')).toEqual([1969])
  })
  it('are read out of formulas', () => { expect(read('The Sun shines with $3.83\\times10^{26}$ watts and $E = 2 x$ here')).toBe('The Sun shines with 3.83 × 10²⁶ watts and   here'); expect(v(read('$10^{-15}$ metres'))).toEqual([1e-15]) })
  it('leave small plain numbers alone', () => { expect(v('seven crystals, 3 dimensions and 12 quarks')).toEqual([]); expect(v('13 of them')).toEqual([13]); expect(v('2.5 times')).toEqual([2.5]) })
  it.each([['about 150 million kilometres', 149.6e6], ['300,000 kilometres', 299792], ['a hundred thousand times', 1.04e5], ['almost 40', 38], ['more than 5,000', 5288], ['less than a tenth, 0.1', 0.08], ['8.3 minutes', 8.317], ['about a million', 1.2e6], ['1912', 1912], ['half', 0.5], ['three times', 3.1], ['10²⁰ times', 1.2e20], ['thousands of stars', 4900], ['tens of thousands of times', 63000]] as const)('“%s” is true for %d', (s, x) => { expect(agrees(s, x)).toBe(true) })
  it.each([['about 150 million kilometres', 120e6], ['300,000 kilometres', 150000], ['a hundred thousand times', 3e5], ['almost 40', 43], ['more than 5,000', 4800], ['8.3 minutes', 8.4], ['about a million', 3e6], ['three times', 3.8], ['10²⁰ times', 1e19], ['thousands of stars', 400], ['no number here', 5], ['tens of thousands of times', 3000], ['half', 0.7]] as const)('“%s” is false for %d', (s, x) => { expect(agrees(s, x)).toBe(false) })
})
