import type { Method } from '@/core/experiment'
import { EVIDENCE } from '@/core/experiment'
import { EvidenceTag } from './kit'
export function MethodPanel({ method: m }: { method: Method }) {
  const row = (k: string, v?: string) => v && <div><dt>{k}</dt><dd>{v}</dd></div>
  return <div className="dock-body method"><section>{m.evidence.map(k => <p key={k}><EvidenceTag kind={k} /> {EVIDENCE[k].means}</p>)}<p>{m.evidenceNote}</p></section>
    <dl className="kv">{row('Engine', m.engine)}{row('Model version', m.version)}{row('Numerical method', m.numerics)}{row('Resolution', m.resolution)}{row('Time step', m.timestep)}{row('Initial conditions', m.initial)}{row('Uncertainty', m.uncertainty)}</dl>
    <h3>Assumptions</h3><ul>{m.assumptions.map(a => <li key={a}>{a}</li>)}</ul><h3>Known limitations</h3><ul>{m.limitations.map(a => <li key={a}>{a}</li>)}</ul>
    <h3>References</h3><ul className="refs">{m.references.map(r => <li key={r.text}>{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.text}</a> : r.text}</li>)}</ul></div>
}
