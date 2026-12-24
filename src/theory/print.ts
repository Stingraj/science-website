import katex from 'katex'
import { marked } from 'marked'
import { esc } from '@/atlas/print'
import { CHAPTERS, PARTS, STAND, before, leads, partOf, type Entry } from './index'
import { fill } from './say'
import type { Chapter } from './types'

/** The chapters as plain HTML, written once at build time. All three depths are there, the mathematics as MathML, so they can be read without JavaScript and found by search engines. */
const tex = (s: string, block: boolean) => katex.renderToString(s, { displayMode: block, output: 'mathml', throwOnError: true, strict: false })
/** The text comes from this repository, not from visitors, and is trusted. */
export function md(t: string) {
  const M: string[] = [], key = (s: string, b: boolean) => `\u0001${M.push(tex(s, b)) - 1}\u0002`
  const plain = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, s) => key(s, true)).replace(/(?<![\\\w])\$([^$\n]+?)\$(?!\d)/g, (_, s) => key(s, false))
  return (marked.parse(plain, { async: false, gfm: true }) as string).replace(/\u0001(\d+)\u0002/g, (_, i) => M[+i])
}
const link = (c: Entry) => `<a href="theory/${c.id}.html">${esc(c.title)}</a>`
const words = (L: [string, string][]) => `<dl>${L.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`

export function chapterPage(e: Entry, c: Chapter) {
  const prev = CHAPTERS[e.n - 2], next = CHAPTERS[e.n], base = before(e.id).filter(q => e.needs.includes(q.id)), out = leads(e.id)
  return [
    `<main data-paper><p><a href="theory.html">Theory</a> ${esc(partOf(e).title)}, chapter ${e.n} of ${CHAPTERS.length}</p><h1>${esc(e.title)}</h1><p>${esc(e.line)}</p>`,
    `<h2>The idea</h2>${md(c.see)}`,
    `<h2>With numbers</h2>${md(['$$' + c.num.eq + '$$', c.num.say, fill(c.num.work, c.num.v())].join('\n\n'))}`,
    `<h2>The mathematics</h2>${md(c.maths)}`,
    `<h2>${esc(STAND[e.stand])}</h2>${md(c.how)}${md(c.limits)}`,
    c.words.length ? `<h2>New words</h2>${words(c.words.map(([w, d]) => [esc(w), esc(d)]))}` : '',
    `<h2>Its place on the path</h2><p>${base.length ? `Rests on ${base.map(link).join(' ')}. ` : ''}${out.length ? `Leads to ${out.map(link).join(' ')}.` : ''}</p>`,
    `<h2>Read more</h2><ul>${c.src.map(s => `<li><a href="${esc(s.url!)}">${esc(s.text)}</a></li>`).join('')}</ul>`,
    `<p>${prev ? `Before: ${link(prev)}. ` : ''}${next ? `Next: ${link(next)}.` : ''}</p></main>`,
  ].join('')
}
export function theoryPage() {
  const all = CHAPTERS.flatMap(c => c.words.map(([w, d]) => ({ w, d, c }))).sort((a, b) => a.w.localeCompare(b.w, 'en'))
  return [
    `<main data-paper><h1>From a sliding book to the edge of knowledge</h1><p>Physics from the ground up, in ${CHAPTERS.length} short chapters. Each one uses only what came before it, and each has a film and three depths: the idea in everyday words, an example with numbers, and the mathematics.</p>`,
    ...PARTS.map((p, i) => `<h2>${i + 1}. ${esc(p.title)}</h2><p>${esc(p.line)}</p><ol start="${p.chapters[0].n}">${p.chapters.map(c => `<li>${link(c)}: ${esc(c.line)}</li>`).join('')}</ol>`),
    `<h2>Words</h2>${words(all.map(x => [`<a href="theory/${x.c.id}.html">${esc(x.w)}</a>`, esc(x.d)]))}</main>`,
  ].join('')
}
