import { useEffect, useRef, useState } from 'react'
import { ATLAS, TOTAL } from '@/atlas/names'
import { index as load, search, type Hit } from '@/atlas/ui/find'
import { SizeMap, type Index } from '@/atlas/ui/SizeMap'
import { address, go, useRoute } from '@/router'
import { Btn, Loading } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { whole } from '@/atlas/text'
import '@/styles/atlas.css'

/** Good places to begin. */
const START: [string, string, string][] = [['comet/1p-halley', 'Halley’s comet', 'Back in 2061'], ['exoplanet/trappist-1-e', 'TRAPPIST-1 e', 'A small world at a red star'], ['star/betelgeuse', 'Betelgeuse', 'Hundreds of times as wide as the Sun'], ['nucleus/uranium-238', 'Uranium-238', 'Half of it is gone since the Earth began'], ['element/gold', 'Gold', 'Its place among 118'], ['moon/europa', 'Europa', 'Ice over an ocean'], ['mission/voyager-1', 'Voyager 1', 'The farthest thing we ever sent'], ['constellation/orion', 'Orion', 'A figure that falls apart']]
export default function Atlas() {
  const r = useRoute(), [index, setIndex] = useState<Index | null>(null), [fail, setFail] = useState(false), [q, setQ] = useState(r.query.get('q') ?? ''), [found, setFound] = useState<{ hits: Hit[]; n: number }>({ hits: [], n: 0 }), ask = useRef(0)
  const fetchIt = () => { setFail(false); load().then(x => setIndex(x.index)).catch(() => setFail(true)) }; useEffect(fetchIt, [])
  useEffect(() => { const n = ++ask.current; void search(q, 60).then(x => n === ask.current && setFound(x)).catch(() => {}) }, [q])
  const any = () => { if (!index) return; const k = ATLAS[Math.floor(Math.random() * ATLAS.length)], L = index[k.id]; go(`/atlas/${k.id}/${L[Math.floor(Math.random() * L.length)][0]}`) }
  return <Page className="atlas"><section className="plain-top"><h1>An atlas of {whole(TOTAL)} real things</h1><p>From the nucleus of an atom to stars wider than the orbit of Mars. Each one has a page, a short flight around it, its measured values and its neighbours. What nobody has measured is left open.</p></section>
    <section className="band atlas-find"><form role="search" onSubmit={e => { e.preventDefault(); if (found.hits[0]) go(`/atlas/${found.hits[0].kind}/${found.hits[0].id}`) }}><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Try Halley, Sirius, gold, uranium 238" aria-label="Search the atlas" /><Btn type="button" onClick={any} disabled={!index}>Take me anywhere</Btn></form>
      <p className="sr" role="status">{q.trim() ? `${found.n} found` : ''}</p>
      {q.trim() !== '' && (found.hits.length ? <><ul className="hit-list">{found.hits.map(h => <li key={`${h.kind}/${h.id}`}><a href={address(`/atlas/${h.kind}/${h.id}`)}><i style={{ background: h.color }} />{h.name}<small>{h.one}</small></a></li>)}</ul>{found.n > found.hits.length && <p className="hint">{whole(found.n)} match. Type more of the name to narrow it down.</p>}</> : index && <p className="none">Nothing here is called “{q}”. The atlas holds only things with published values. Try a shorter part of the name.</p>)}</section>
    <section className="map-band" aria-label="Map of sizes">{index ? <SizeMap index={index} at={r.query.get('at')} /> : fail ? <p className="none" role="alert">The map could not be loaded. <button type="button" className="as-link" onClick={fetchIt}>Try again</button></p> : <div className="map-wait"><Loading>Placing {whole(TOTAL)} dots</Loading></div>}</section>
    <section className="band"><header><h2>Good places to begin</h2></header><ul className="starts">{START.map(([to, n, s]) => { const k = ATLAS.find(z => to.startsWith(`${z.id}/`))!; return <li key={to}><a href={address(`/atlas/${to}`)} style={{ '--c': k.color } as React.CSSProperties}><b>{n}</b><small>{s}</small></a></li> })}</ul></section>
    <section className="band"><header><h2>Everything, by kind</h2><p>Sort any list by what has been measured: size, heat, distance, weight.</p></header><ul className="kind-list">{ATLAS.map(k => <li key={k.id}><a href={address(`/atlas/${k.id}`)} style={{ '--c': k.color } as React.CSSProperties}><b>{k.many}</b><span>{whole(k.n)}</span><small>{k.line}</small></a></li>)}</ul></section>
    <section className="band atlas-how"><header><h2>How the pages are made</h2></header><p>No page here was written by hand. A program reads the published table, works out what follows from it, and builds sentences, charts and camera moves. Every page is checked by calculation before each release: links, units, comparisons and each reading a film speaks of. A sample is read by the maker. No scientist has checked them one by one.</p><p>Where a table has no value, the page says so. Planets of other stars are drawn as plain balls, because nobody has seen them. The sources stand at the foot of every page and under <a href="#/about/credits">Data and software credits</a>.</p></section>
  </Page>
}
