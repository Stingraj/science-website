import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { DEPARTMENTS } from '@/catalog'
import { fmt } from '@/core/units'
import { kind } from '@/atlas'
import { ATLAS } from '@/atlas/names'
import { things } from '@/atlas/get'
import { cap, whole } from '@/atlas/text'
import type { Thing } from '@/atlas/types'
import { plain } from '@/atlas/ui/find'
import { address, note, useRoute } from '@/router'
import { Btn, Loading } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { save, toCSV } from '@/core/files'
import '@/styles/atlas.css'

const STEP = 120
export default function KindPage({ id }: { id: string }) {
  const k = kind(id)!, info = ATLAS.find(z => z.id === id)!, r = useRoute(), [all, setAll] = useState<Thing[] | null>(null), [fail, setFail] = useState(''), [q, setQ] = useState(r.query.get('q') ?? ''), [by, setBy] = useState(r.query.get('by') ?? ''), [up, setUp] = useState(r.query.get('up') === '1'), [most, setMost] = useState(Math.max(STEP, Math.min(info.n, parseInt(r.query.get('n') ?? '') || STEP))), text = useDeferredValue(q)
  const fetchIt = () => { setFail(''); things(id).then(setAll).catch(e => setFail((e as Error).message)) }; useEffect(fetchIt, [id])
  const first = useRef(true); useEffect(() => { if (!first.current) setMost(STEP) }, [text, by, up]); useEffect(() => { if (first.current) { first.current = false; return } const s = new URLSearchParams(); if (by) s.set('by', by); if (up) s.set('up', '1'); if (text) s.set('q', text); if (most > STEP) s.set('n', String(most)); const v = s.toString(); note(`/atlas/${id}${v ? `?${v}` : ''}`) }, [id, by, up, text, most])
  const m = Object.hasOwn(k.measures, by) ? k.measures[by] : null, val = (t: Thing) => { const v = m?.of(t.row); return v === null || v === undefined || !Number.isFinite(v) ? null : v }
  const rows = useMemo(() => { if (!all) return []; const w = plain(text).split(' ').filter(Boolean), L = all.filter(t => w.every(v => ` ${plain(t.name)} ${plain(t.id)}`.includes(v))); if (!m) return L; return L.map(t => ({ t, v: val(t) })).sort((a, b) => (a.v === null ? 1 : b.v === null ? -1 : 0) || (up ? a.v! - b.v! : b.v! - a.v!)).map(z => z.t) }, [all, text, by, up])
  const [lo, hi] = useMemo(() => { if (!m || !all) return [0, 1]; const v = all.map(val).filter((x): x is number => x !== null && (!m.log || x > 0)).map(x => (m.log ? Math.log10(x) : x)); return [Math.min(...v), Math.max(...v)] }, [all, by]), blank = m ? rows.filter(t => val(t) === null).length : 0, d = DEPARTMENTS.find(x => x.id === k.dept)!
  const csv = () => { const M = Object.values(k.measures); save(`${id}.csv`, toCSV(['name', ...M.map(z => (z.unit ? `${z.label} (${z.unit})` : z.label))], rows.map(t => [t.name, ...M.map(z => z.of(t.row) ?? '')])), 'text/csv') }
  return <Page className="atlas" accent={k.color}><section className="plain-top"><p className="t-path"><a href={address('/atlas')}>Atlas</a><a href={`#/dept/${d.id}`}>{d.name}</a></p><h1>{k.many}</h1><p>{k.line}</p></section>
    <section className="band kind-band"><form className="kind-tools" role="search" onSubmit={e => e.preventDefault()}><label><span>Find by name</span><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${whole(info.n)} names`} /></label>
      <label><span>Sort by</span><select value={m ? by : ''} onChange={e => setBy(e.target.value)}><option value="">The usual order</option>{Object.entries(k.measures).map(([key, z]) => <option key={key} value={key}>{z.label}</option>)}</select></label>
      {m && <div role="group" aria-label="Direction"><button type="button" aria-pressed={!up} onClick={() => setUp(false)}>{cap(m.top)} first</button><button type="button" aria-pressed={up} onClick={() => setUp(true)}>{cap(m.low)} first</button></div>}<span className="gap" /><Btn onClick={csv} disabled={!all}>Save the table (CSV)</Btn></form>
      {fail ? <p className="none" role="alert">{fail}. <button type="button" className="as-link" onClick={fetchIt}>Try again</button></p> : !all ? <Loading>Opening the list</Loading> : <>
        <p className="hint" role="status">{whole(rows.length)} {rows.length === 1 ? k.one : k.many.toLowerCase()}{blank > 0 ? `. For ${whole(blank)} of them this value is not in the data; they stand at the end.` : ''}</p>
        {rows.length ? <ol className={`rows ${m ? 'by' : ''}`}>{rows.slice(0, most).map(t => { const v = m ? val(t) : null; return <li key={t.id}><a href={address(`/atlas/${id}/${t.id}`)}><b>{t.name}</b>{m && <><i style={{ '--f': v === null || (m.log && v <= 0) ? 0 : ((m.log ? Math.log10(v) : v) - lo) / (hi - lo || 1) } as React.CSSProperties} /><span>{v === null ? 'not known' : m.show ? m.show(v) : `${fmt(v, 4)} ${m.unit}`}</span></>}</a></li> })}</ol> : <p className="none">Nothing matches. <button type="button" className="as-link" onClick={() => setQ('')}>Show the whole list</button>.</p>}
        {rows.length > most && <div className="more"><Btn onClick={() => setMost(n => n + STEP * 4)}>Show more</Btn><span className="hint">{whole(Math.min(most, rows.length))} of {whole(rows.length)}</span></div>}</>}
    </section></Page>
}
