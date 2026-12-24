/** Finds the numbers in a sentence and compares them with worked-out values, so that no figure enters a film by memory alone. */
const ONES = 'one|two|three|four|five|six|seven|eight|nine', TEENS = 'ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen', TENS = 'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety'
const SMALL: Record<string, number> = { a: 1, an: 1, dozen: 12, 'half a': 0.5, 'tens of': 10, 'hundreds of': 100, 'a quarter of a': 0.25, 'three quarters of a': 0.75, 'two thirds of a': 2 / 3 }
ONES.split('|').forEach((w, i) => { SMALL[w] = i + 1 }); TEENS.split('|').forEach((w, i) => { SMALL[w] = i + 10 }); TENS.split('|').forEach((t, i) => { SMALL[t] = (i + 2) * 10; ONES.split('|').forEach((o, j) => { SMALL[`${t}-${o}`] = SMALL[`${t} ${o}`] = (i + 2) * 10 + j + 1 }) })
const BIG: Record<string, number> = { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 }
const PARTS: Record<string, number> = { third: 3, quarter: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 }
const UP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' }
const WORD = `(?:${TENS})[\\s-](?:${ONES})|${TEENS}|${TENS}|${ONES}`, SCALE = 'hundred|thousand|million|billion|trillion', UNIT = 'percent|(?:kilo|centi|milli|micro|nano|pico)?met(?:re|er)s?|kilograms?|grams?|tonnes?|light-years?|seconds?|minutes?|hours?|days?|weeks?|months?|years?|degrees|kelvin|watts?|volts?|(?:kilo|milli)?volts?|electronvolts|hertz|litres?|decimal places|times'
export interface Found { value: number; digits: number; text: string; at: number; /** A share such as two thirds, which is always meant roughly. */ part?: boolean }
const RE = new RegExp([
  /* 0 digits, with a power of ten or a word such as million behind them */ '(?!10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹])(?<num>\\d(?:[\\d,\\u2009\\u202f]*\\d)?(?:\\.\\d+)?)(?:\\s?×\\s?10(?<pow>[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?(?<scale>(?:[\\s-]+(?:' + SCALE + ')(?:ths?|s)?\\b)*)',
  '\\b10(?<bare>[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)',
  /* words: two and a half million, forty-five thousand, a quarter of a million, hundreds of thousands */ `\\b(?:(?<word>a quarter of a|three quarters of a|two thirds of a|half a|tens of|hundreds of|${WORD}|an|a)(?<half> and a half)?[\\s-]+)?(?<big>(?:${SCALE})(?:ths?|s)?(?:[\\s-]+(?:${SCALE})\\b)*)\\b`,
  /* shares: two thirds, nine tenths */ `\\b(?<top>${ONES})[\\s-](?<low>third|quarter|fifth|sixth|seventh|eighth|ninth|tenth)s\\b`,
  `\\b(?:(?<dozens>${ONES}|a) )?(?<dozen>dozen)\\b`,
  /* twenty-one octaves, ninety percent */ `\\b(?<plain>${WORD})(?<phalf> and a half)?\\b(?=(?<unit>[\\s-]percent\\b)?)`,
].join('|'), 'gi')
const power = (s: string) => 10 ** +[...s].map(c => UP[c] ?? '').join(''), words = (s: string) => (s.toLowerCase().match(new RegExp(SCALE, 'g')) ?? []).reduce((a, w) => a * BIG[w], 1), ths = (s: string) => /ths?$/i.test(s)
export function numbersIn(text: string): Found[] {
  return [...text.matchAll(RE)].flatMap((m): Found[] => {
    const g = m.groups!, at = m.index!, one = (value: number, digits = 1, part = false): Found[] => [{ value, digits, text: m[0], at, ...(part && { part }) }], small = (w?: string) => SMALL[(w ?? 'a').toLowerCase().replace(/\s+/g, ' ')]
    if (g.num) {
      const raw = g.num.replace(/[,\u2009\u202f]/g, ''), sig = raw.replace('.', '').replace(/^0+/, ''), digits = Math.max(1, raw.includes('.') ? sig.length : sig.replace(/0+$/, '').length || 1), value = +raw * (g.pow ? power(g.pow) : 1) * (ths(g.scale ?? '') ? 1 / words(g.scale) : words(g.scale ?? ''))
      if (/[a-zA-Zα-ω]-?$/.test(text.slice(0, at))) return [] /* iron-56 is a name */
      if (/^\d+$/.test(m[0]) && value <= 12 && !new RegExp(`^\\s*(?:${UNIT})\\b`, 'i').test(text.slice(at + m[0].length))) return [] /* small counts can be seen in the picture */
      return one(value, digits)
    }
    if (g.bare) return one(power(g.bare))
    if (g.big) { const w = small(g.word) + (g.half ? 0.5 : 0), d = g.half ? 2 : 1; return ths(g.big) ? one(g.big.toLowerCase().endsWith('ths') ? w / words(g.big) : 1 / (w * words(g.big)), d) : one(w * words(g.big), Math.max(d, w % 10 && w > 10 ? 2 : 1)) }
    if (g.top) return one(small(g.top) / PARTS[g.low.toLowerCase()], 1, true)
    if (g.dozen) return one(12 * small(g.dozens), 1, true)
    const v = small(g.plain); return v > 12 || g.unit ? one(v + (g.phalf ? 0.5 : 0), g.phalf || (v > 10 && v % 10) ? 2 : 1) : []
  })
}
const LAST = /\b(\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|a third|a quarter)\b( and a half)?( tenths)?/i
/** Whether a phrase says the truth about a value. “About” leaves room, “more than”, “almost” and their like lean to one side. */
export function agrees(phrase: string, value: number): boolean {
  const all = numbersIn(phrase), f: Found | null = all[0] ?? (() => { const m = LAST.exec(phrase); if (!m) return null; const w = m[1].toLowerCase(), v = /^\d+$/.test(w) ? +w : w === 'half' ? 0.5 : w === 'a third' ? 1 / 3 : w === 'a quarter' ? 0.25 : SMALL[w]; return { value: v + (m[2] ? 0.5 : 0), digits: m[2] ? 2 : 1, text: m[0], at: m.index, part: /half|third|quarter/.test(w) } })()
  if (!f || all.length > 1 || !Number.isFinite(value) || value === 0) return false
  const q = value / f.value, e = Math.floor(Math.log10(Math.abs(f.value))), step = 10 ** (e - f.digits + 1), pre = phrase.slice(0, f.at).toLowerCase(), word = !/\d/.test(f.text)
  const near = f.part ? Math.abs(q - 1) <= 0.05 : Math.abs(value - f.value) <= step / 2 + 1e-9 * Math.abs(f.value) && (f.digits > 1 || Math.abs(q - 1) <= 0.15)
  if (/several\W*$/.test(pre)) return q >= 1.5 && q <= 10
  if (/many\W*$/.test(pre)) return q >= 1.5 && q < 1000
  if (/(more than|over|above|at least)( an?)?\W*$/.test(pre)) return q >= 0.999 && q <= 1.5
  if (/(almost|nearly|close to|not quite)( an?)?\W*$/.test(pre)) return q <= 1.001 && q >= 0.8
  if (/(less than|under|below|at most|up to)( an?)?\W*$/.test(pre)) return q <= 1.001 && q >= 0.5
  if (/(about|around|roughly|some|perhaps)\W*$/.test(pre)) return near || Math.abs(Math.log10(q)) < (word || f.digits === 1 ? 0.12 : 0.03)
  if (/^tens of|^hundreds of|^hundreds/i.test(f.text)) return q >= 0.95 && q < 10
  if (/\bthousands|millions|billions|trillions/i.test(f.text)) return q >= 1 && q < 1000
  return near
}
const LIFT = '⁰¹²³⁴⁵⁶⁷⁸⁹', up = (e: string) => [...e].map(c => (c === '-' ? '⁻' : LIFT[+c])).join('')
/** A text with formulas as it is read aloud: powers of ten stay as numbers. Of a formula with letters only the values remain that it gives. */
export const read = (t: string) => t.replace(/\\(?:times|cdot)\s*10\^\{?(-?\d+)\}?/g, (_, e: string) => ` × 10${up(e)}`).replace(/(?<![\d×]\s?)10\^\{?(-?\d+)\}?/g, (_, e: string) => `10${up(e)}`).replace(/\$\$[\s\S]+?\$\$/g, ' ').replace(/\$([^$\n]+)\$/g, (_, m: string) => (/^[\d.,/\s×⁰¹²³⁴⁵⁶⁷⁸⁹⁻%]+(\\text\{[^}]*\})?$/.test(m) ? m : ` ${[...m.matchAll(/(?:=|\\approx|\\sim)\s*(\d[\d.,]*(?:\s*×\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)(?![\d.⁰¹²³⁴⁵⁶⁷⁸⁹])(?=\s*(?:$|[,;=]|\\(?:text|mathrm|approx|quad|[,;])))/g)].map(x => x[1]).join('; ')} `)).replace(/ {2,}/g, ' ')
