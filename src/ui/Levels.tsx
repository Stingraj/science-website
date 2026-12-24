import { LEVELS, reached } from '@/course'
import { useLearned } from './Trail'

/** Five small marks for the five levels of a course, filled as far as somebody has come. */
export function Levels({ lab }: { lab: string }) { const r = reached(lab, useLearned()), n = r.filter(Boolean).length; return <span className="pips" role="img" aria-label={n ? `${n} of 5 levels done` : 'five levels'}>{r.map((ok, i) => <i key={i} className={ok ? 'on' : ''} title={`${LEVELS[i]}${ok ? ', done' : ''}`} />)}</span> }
