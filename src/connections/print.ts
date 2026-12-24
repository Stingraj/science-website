import { LABS } from '@/catalog'
import { esc } from '@/atlas/print'
import { md } from '@/theory/print'
import { TOPICS } from '@/topics'
import { CONNECTIONS, THEMES, type Link } from './index'
import { SOURCES } from './sources'
import type { Connection } from './types'

/** The connecting films as plain HTML, written once at build time, for readers without JavaScript and for search engines. */
const link = (c: Link) => `<a href="connections/${c.id}.html">${esc(c.title)}</a>`, name = (id: string) => esc(LABS.find(l => l.id === id)!.title), spoken = (s: string) => esc(s.replace(/\{[^}]+\}/g, '(live value)'))
export function connectionPage(e: Link, c: Connection) {
  const near = CONNECTIONS.filter(q => q.id !== e.id && q.labs.some(l => e.labs.includes(l))).slice(0, 6)
  return [
    `<main data-paper><p><a href="connections.html">Connections</a> ${esc(THEMES.find(t => t[0] === e.theme)![1])}</p><h1>${esc(e.title)}</h1><p>${esc(e.line)}</p>`,
    `<h2>The same idea in several places</h2><p>${esc(c.thread)}</p><ul>${c.acts.map(a => `<li>${name(a.lab)}: ${esc(a.here)}</li>`).join('')}</ul>`,
    md(c.deep), `<h2>The film in words</h2>${c.acts.map(a => `<h3>${name(a.lab)}</h3>${a.over ? `<p>${spoken(a.over)}</p>` : ''}${a.shots.map(s => `<p><b>${esc(s.title)}.</b> ${spoken(s.say)}</p>`).join('')}`).join('')}`,
    `<h2>Check yourself</h2><p>${esc(c.ask.q)}</p><p>${esc(c.ask.a[c.ask.right])}. ${esc(c.ask.why)}</p>`,
    `<h2>Sources</h2><ul>${c.src.map(k => `<li><a href="${esc(SOURCES[k].url)}">${esc(SOURCES[k].text)}</a></li>`).join('')}</ul>`,
    `<h2>Watch next</h2><ul>${near.map(q => `<li>${link(q)}: ${esc(q.line)}</li>`).join('')}${(c.also ?? []).map(id => TOPICS.find(t => t.id === id)!).map(t => `<li>Film: ${esc(t.title)}. ${esc(t.line)}</li>`).join('')}</ul></main>`,
  ].join('')
}
export const connectionsPage = () => [`<main data-paper><h1>Everything is connected</h1><p>${CONNECTIONS.length} films that walk from one laboratory into another and show the same idea at work in both.</p>`, ...THEMES.map(([id, t, line]) => { const L = CONNECTIONS.filter(c => c.theme === id); return L.length ? `<h2>${esc(t)}</h2><p>${esc(line)}</p><ul>${L.map(c => `<li>${link(c)}: ${esc(c.line)}</li>`).join('')}</ul>` : '' }), '</main>'].join('')
