import { useEffect, useSyncExternalStore } from 'react'
import { CHALLENGES, JOURNEYS, learned, markLearned, trailLink, watchLearned } from '@/content'
import type { Params } from '@/core/experiment'
import { address, useRoute } from '@/router'
import { chapter } from '@/theory'
import { connection } from '@/connections'
import { topic } from '@/topics'
import { useWorkspace } from '@/workspace/store'
import { Icon } from './kit'

export const useLearned = () => useSyncExternalStore(watchLearned, learned)
/** The strip under a laboratory's title when it was opened from a film, a journey or a challenge. */
export function Trail({ params, reads }: { params?: Params; reads?: Record<string, any> }) {
  const r = useRoute(), done = useLearned(), toast = useWorkspace(s => s.toast), [jid, n] = (r.query.get('trail') ?? '').split('.'), j = JOURNEYS.find(x => x.id === jid), i = +n - 1, step = j?.steps[i], c = CHALLENGES.find(x => x.id === r.query.get('challenge'))
  useEffect(() => { if (j && step) markLearned(`${j.id}.${i + 1}`) }, [j, i])
  let won = false; if (c && params && reads && Object.keys(reads).length) try { won = c.test(params, reads) } catch { /* readings can be incomplete while a model rebuilds */ }
  useEffect(() => { if (c && won && !learned().has(`challenge.${c.id}`)) { markLearned(`challenge.${c.id}`); toast(`Challenge solved: ${c.title}`) } }, [c, won])
  const [fid, shot] = (r.query.get('film') ?? '').split('.'), film = topic(fid) ?? connection(fid), home = film && ('labs' in film ? address(`/connections/${film.id}`) : `#/topic/${film.id}`), from = chapter(/^theory\/([a-z0-9-]+)$/.exec(r.query.get('from') ?? '')?.[1])
  if (film) return <section className="trail" aria-label={`Film: ${film.title}`}><p className="trail-name"><a href={home}>{film.title}</a><span>Shot {+shot || 1} of {film.shots}</span></p><p>You stepped out of the film. This is the same experiment with all its controls. Change anything you like.</p><nav aria-label="Film"><a className="btn small" href={from ? address(`/theory/${from.id}`) : `${home}?shot=${+shot || 1}`}>{from ? 'Back to the chapter' : 'Back to the film'}</a></nav></section>
  if (j && step) return <section className="trail" aria-label={`Journey: ${j.title}`}><p className="trail-name"><a href={`#/learn/${j.id}`}>{j.title}</a><span>Stop {i + 1} of {j.steps.length}</span></p><p>{step.text}</p><nav aria-label="Journey steps">{i > 0 && <a className="btn small ghost" href={trailLink(j, i - 1)}>Previous</a>}{i < j.steps.length - 1 ? <a className="btn small" href={trailLink(j, i + 1)}>Next stop</a> : <a className="btn small" href="#/learn">Finish</a>}</nav></section>
  if (c) { const ok = won || done.has(`challenge.${c.id}`); return <section className={`trail ${ok ? 'won' : ''}`} aria-label={`Challenge: ${c.title}`}><p className="trail-name"><a href="#/learn">{c.title}</a><span role="status">{ok ? <><Icon name="check" size={15} />Solved</> : 'Challenge'}</span></p><p>{c.goal}</p><details><summary>Hint</summary><p>{c.hint}</p></details></section> }
  return null
}
