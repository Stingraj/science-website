import { useEffect, useMemo, useState } from 'react'
import { PALETTE } from '@/core/colors'
import type { ParamDef } from '@/core/experiment'
import { fmt } from '@/core/units'
import { go, useRoute } from '@/router'
import { getRuns, useWorkspace, type Run } from '@/workspace/store'
import { compare } from '@/workspace/report'
import { Btn } from '@/ui/kit'
import { Plot } from '@/ui/Plot'
import { Page } from '@/ui/Site'
import { paramDefs } from './Project'

const show = (v: unknown) => (v === undefined ? 'not used' : typeof v === 'number' ? fmt(v, 4) : typeof v === 'boolean' ? (v ? 'on' : 'off') : typeof v === 'object' ? 'saved drawing or list' : String(v))
export default function Compare() {
  const r = useRoute(), { projects, loaded } = useWorkspace(), [all, setAll] = useState<Run[]>([]), [defs, setDefs] = useState<Record<string, ParamDef[]>>({}), [filter, setFilter] = useState(''), ids = (r.query.get('runs') ?? '').split(',').filter(Boolean).slice(0, 6)
  useEffect(() => { void Promise.all(projects.map(p => getRuns(p.id))).then(x => setAll(x.flat().sort((a, b) => b.created - a.created))) }, [projects])
  const runs = useMemo(() => ids.map(i => all.find(q => q.id === i)).filter((q): q is Run => !!q), [r.key, all]), C = useMemo(() => compare(runs), [runs]); useEffect(() => { for (const l of new Set(runs.map(q => q.lab))) void paramDefs(l).then(d => setDefs(s => ({ ...s, [l]: d }))) }, [runs])
  const set = (x: string[]) => go(`/compare${x.length ? `?runs=${x.join(',')}` : ''}`), def = (k: string) => runs.map(q => defs[q.lab]?.find(d => d.key === k)).find(Boolean), diff = C.params.filter(p => !p.same), shown = all.filter(q => !ids.includes(q.id) && `${q.title} ${q.labTitle}`.toLowerCase().includes(filter.toLowerCase())).slice(0, 30)
  return <Page className="compare"><section className="plain-top"><h1>Compare runs</h1><p>Put up to six runs side by side. SCIENCE lists what you changed, what that did to the readings, and lays the graphs over each other.</p></section>
    <section className="band"><div className="cmp-pick"><ul>{runs.map((q, i) => <li key={q.id}><i style={{ background: PALETTE[i] }} />{q.thumb && <img src={q.thumb} alt="" />}<span><a href={`#/workspace/${q.project}?run=${q.id}`}>{q.title}</a><small>{projects.find(p => p.id === q.project)?.name}</small></span><Btn icon="close" small tone="ghost" aria-label={`Take ${q.title} out`} onClick={() => set(ids.filter(x => x !== q.id))} /></li>)}</ul>
      {ids.length < 6 && <details open={runs.length < 2}><summary>{runs.length ? 'Add another run' : 'Choose runs'}</summary>{!loaded ? null : all.length ? <><input type="search" aria-label="Filter runs" placeholder="Filter by name or laboratory" value={filter} onChange={e => setFilter(e.target.value)} /><ul className="cmp-add">{shown.map(q => <li key={q.id}><button onClick={() => set([...ids, q.id])}>{q.thumb ? <img src={q.thumb} alt="" /> : <i />}<span>{q.title}<small>{q.labTitle}</small></span></button></li>)}</ul></> : <p className="hint">There are no recorded runs yet. <a href="#/lab/gravity">Record one in the Gravity Experiment</a>.</p>}</details>}</div>
      {runs.length > 1 && <>{new Set(runs.map(q => q.lab)).size > 1 && <p className="warn-line">These runs come from different laboratories, so only settings and readings with the same name line up.</p>}
        <div className="cmp-scroll"><table className="cmp"><thead><tr><th scope="col" />{runs.map((q, i) => <th key={q.id} scope="col"><i style={{ background: PALETTE[i] }} />{q.title}</th>)}</tr></thead>
          <tbody><tr className="cmp-head"><th colSpan={runs.length + 1} scope="colgroup">What you changed</th></tr>{diff.length ? diff.map(p => { const d = def(p.key); return <tr key={p.key}><th scope="row">{d?.label ?? p.key}</th>{p.values.map((v, i) => <td key={i}>{d?.options?.find(o => o[0] === String(v))?.[1] ?? show(v)} {typeof v === 'number' && d?.unit}</td>)}</tr> }) : <tr><td colSpan={runs.length + 1}>Nothing. These runs used identical settings.</td></tr>}</tbody>
          <tbody><tr className="cmp-head"><th colSpan={runs.length + 1} scope="colgroup">What happened</th></tr>{C.readings.map(q => <tr key={q.key}><th scope="row">{q.label}</th>{q.values.map((v, i) => <td key={i}>{show(v)} {typeof v === 'number' && q.unit}{i > 0 && q.change[i] !== null && Math.abs(q.change[i]!) > 1e-4 && <small>{q.change[i]! > 0 ? '+' : '−'}{Math.abs(q.change[i]!) < 10 ? `${fmt(Math.abs(q.change[i]!) * 100, 3)}%` : `${fmt(Math.abs(q.change[i]!) + 1, 3)} times`}</small>}</td>)}</tr>)}</tbody></table></div>
        <p className="hint">{C.params.length - diff.length} other settings were the same in every run. Percentages compare with the first run.</p>
        <div className="cmp-plots">{C.charts.map(c => <Plot key={c.chart + c.name} title={C.charts.filter(q => q.chart === c.chart).length > 1 ? `${c.title}: ${c.name}` : c.title} x={c.x} y={c.y} height={260} series={c.series.map(q => ({ name: runs[q.run].title, x: q.s.xs, y: q.s.ys, kind: q.s.kind === 'bars' ? 'line' as const : q.s.kind, color: PALETTE[q.run] }))} />)}</div></>}</section></Page>
}
