import { useEffect, useRef, useState } from 'react'
import { DEPARTMENTS, lab } from '@/catalog'
import { useRoute } from '@/router'
import { open, type Link } from '@/connections'
import { SOURCES } from '@/connections/sources'
import { script as flat } from '@/connections/types'
import { address } from '@/router'
import { script, type Entry } from '@/topics'
import { lasts, legAt, type Script, type Topic } from '@/topics/types'
import { Film, type FilmHandle } from '@/ui/Film'
import { EvidenceTag, Loading } from '@/ui/kit'
import { PROTOCOL } from './Embed'

/** One film without the site around it, for other products to place in a page. It answers only the page that contains it. */
type Reel = Script & Pick<Topic, 'src'>
const load = async (e: Entry | Link): Promise<Reel> => { if (!('labs' in e)) return script(e); const c = await open(e); return { ...flat(c), src: c.src.map(k => SOURCES[k]) } }
export default function EmbedFilm({ entry: e }: { entry: Entry | Link }) {
  const [t, setT] = useState<Reel | null>(null), [fail, setFail] = useState(''), [begun, setBegun] = useState(false), bare = useRoute().query.get('bare') === '1', h = useRef<FilmHandle>(null), labs = ('labs' in e ? e.labs : [e.lab]).map(q => lab(q)!), l = labs[0], up = window.parent !== window ? window.parent : null, say = (m: object) => up?.postMessage({ science: PROTOCOL, ...m }, '*')
  useEffect(() => { let live = true; load(e).then(q => live && setT(q)).catch(x => setFail((x as Error).message)); return () => { live = false } }, [e.id])
  useEffect(() => {
    if (!t) return
    const now = () => { if (!begun || !h.current) throw new Error('The film is still loading'); return h.current }
    const does: Record<string, (m: any) => unknown> = {
      describe: () => ({ topic: t.id, title: t.title, lab: t.lab, ...(t.legs && { labs: labs.map(q => q.id) }), department: l.dept, shots: t.shots.map((s, k) => ({ title: s.title, narration: s.say, seconds: +lasts(s).toFixed(1), camera: s.cam ?? {}, ...(t.legs && { lab: labs[legAt(t, k)].id }) })), sources: t.src }),
      get: () => now().state(), play: () => { now().run(true) }, pause: () => { now().run(false) },
      shot: m => { if (!Number.isInteger(m.number) || m.number < 1 || m.number > t.shots.length) throw new Error(`This film has shots 1 to ${t.shots.length}`); return now().jump(m.number - 1) },
    }
    const hear = async (ev: MessageEvent) => { const m = ev.data; if (!m || typeof m !== 'object' || m.science !== PROTOCOL || typeof m.do !== 'string' || ev.source !== up) return; const back = (o: object) => (ev.source as Window).postMessage({ science: PROTOCOL, id: m.id, ...o }, { targetOrigin: ev.origin === 'null' ? '*' : ev.origin }); try { if (!Object.hasOwn(does, m.do)) throw new Error(`A film does not know the command ${m.do}`); back({ ok: true, result: (await does[m.do](m)) ?? null }) } catch (x) { back({ ok: false, error: (x as Error).message }) } }
    addEventListener('message', hear); if (begun) say({ event: 'ready', topic: t.id, protocol: PROTOCOL }); return () => removeEventListener('message', hear)
  }, [t, begun])
  return <main className="embed embed-film" style={{ '--accent': DEPARTMENTS.find(d => d.id === l.dept)!.accent } as React.CSSProperties}>{t ? <Film topic={t} entry={l} handle={h} embedded onReady={() => setBegun(true)} onShot={i => say({ event: 'shot', number: i + 1 })} onEnd={() => say({ event: 'end' })} /> : fail ? <p className="stage-fail" role="alert">{fail}</p> : <Loading>Opening the film</Loading>}
    {!bare && <footer><h1>{e.title}</h1>{[...new Set(labs.flatMap(q => q.evidence))].map(k => <EvidenceTag key={k} kind={k} />)}<a href={'labs' in e ? address(`/connections/${e.id}`) : `#/topic/${e.id}`} target="_blank" rel="noreferrer">Open in SCIENCE</a></footer>}</main>
}
