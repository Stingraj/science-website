/** Finds the numbers in a sentence and compares them with worked-out values, so that no figure enters a film by memory alone. */
const SMALL: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, half: 0.5, 'half a': 0.5, 'tens of': 10, 'hundreds of': 100 }
const BIG: Record<string, number> = { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 }
const UP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' }
/* Names such as iron-56 are not numbers. */
export interface Found { value: number; digits: number; text: string; at: number; /** Written with digits or with a word such as million. Plain small numbers are not. */ big: boolean }
const RE = /(?!10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹])(\d(?:[\d,\u2009\u202f]*\d)?(?:\.\d+)?)(?:\s?×\s?10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?((?:[\s-]+(?:hundred|thousand|million|billion|trillion)(?:ths?|s)?\b)*)|\b10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)|\b(?:(half a|tens of|hundreds of|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[\s-]+)?((?:hundred|thousand|million|billion|trillion)(?:ths?|s)?(?:[\s-]+(?:hundred|thousand|million|billion|trillion)\b)*)\b/gi
const power = (s: string) => 10 ** +[...s].map(c => UP[c] ?? '').join('')
const words = (s: string) => (s.toLowerCase().match(/hundred|thousand|million|billion|trillion/g) ?? []).reduce((a, w) => a * BIG[w], 1)
export function numbersIn(text: string): Found[] {
  return [...text.matchAll(RE)].map(m => {
    if (m[1]) { const raw = m[1].replace(/[,\u2009\u202f]/g, ''), sig = raw.replace('.', '').replace(/^0+/, ''), dig = raw.includes('.') ? sig.length : sig.replace(/0+$/, '').length || 1; return { value: +raw * (m[2] ? power(m[2]) : 1) * (/ths?$/i.test(m[3] ?? '') ? 1 / words(m[3]) : words(m[3] ?? '')), digits: Math.max(1, dig), text: m[0], at: m.index!, big: true } }
    if (m[4]) return { value: power(m[4]), digits: 1, text: m[0], at: m.index!, big: true }
    const w = (m[5] ?? 'a').toLowerCase(), th = /ths?$/i.exec(m[6]); if (th) return { value: th[0].length > 2 ? SMALL[w] / words(m[6]) : 1 / (SMALL[w] * words(m[6])), digits: 1, text: m[0], at: m.index!, big: true }
    return { value: SMALL[w] * words(m[6]), digits: 1, text: m[0], at: m.index!, big: true }
  }).filter(f => !/[a-zA-Zα-ω]-?$/.test(text.slice(0, f.at)) && !(Number.isInteger(f.value) && f.value <= 12 && /^\d+$/.test(f.text)))
}
/** Whether a phrase says the truth about a value. “About” leaves room, “more than”, “almost” and their like lean to one side. */
export function agrees(phrase: string, value: number): boolean {
  const f = numbersIn(phrase)[0] ?? (() => { const m = /\b(\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|half|a third|a quarter)( tenths)?\b/i.exec(phrase); if (!m) return null; const w = m[1].toLowerCase(), v = /^\d+$/.test(w) ? +w : w === 'a third' ? 1 / 3 : w === 'a quarter' ? 0.25 : SMALL[w] / (m[2] ? 10 : 1); return { value: v, digits: 1, text: m[0], at: m.index, big: false } })()
  if (!f || !Number.isFinite(value) || value === 0) return false
  const q = value / f.value, e = Math.floor(Math.log10(Math.abs(f.value))), step = 10 ** (e - f.digits + 1), near = Math.abs(value - f.value) <= step / 2 + 1e-9 * Math.abs(f.value), pre = phrase.slice(0, f.at).toLowerCase(), word = !/\d/.test(f.text)
  if (/(several|many)\W*$/.test(pre)) return q >= 1.5 && q < 1000
  if (/(more than|over|above|at least)\W*$/.test(pre)) return q >= 0.999 && q <= 1.5
  if (/(almost|nearly|close to|not quite)\W*$/.test(pre)) return q <= 1.001 && q >= 0.8
  if (/(less than|under|below|at most|up to)\W*$/.test(pre)) return q <= 1.001 && q >= 0.5
  if (/(about|around|roughly|some|perhaps)\W*$/.test(pre)) return near || Math.abs(Math.log10(q)) < (word || f.digits === 1 ? 0.12 : 0.03)
  if (/^tens of|^hundreds of/i.test(f.text)) return q >= 0.95 && q < 10
  if (/\bhundreds|thousands|millions|billions|trillions/i.test(f.text)) return q >= 1 && q < 1000
  return near
}
const LIFT = '⁰¹²³⁴⁵⁶⁷⁸⁹'
/** A text with formulas as it is read aloud: powers of ten stay as numbers, other formulas are left out. */
export const read = (t: string) => t.replace(/\\times\s*10\^\{?(-?\d+)\}?/g, (_, e: string) => ` × 10${[...e].map(c => (c === '-' ? '⁻' : LIFT[+c])).join('')}`).replace(/(?<![\d×]\s?)10\^\{?(-?\d+)\}?/g, (_, e: string) => `10${[...e].map(c => (c === '-' ? '⁻' : LIFT[+c])).join('')}`).replace(/\$\$[\s\S]+?\$\$/g, ' ').replace(/\$([^$\n]+)\$/g, (_, m: string) => (/^[\d.,\s×⁰¹²³⁴⁵⁶⁷⁸⁹⁻%]+(\\text\{[^}]*\})?$/.test(m) ? m : ' '))
