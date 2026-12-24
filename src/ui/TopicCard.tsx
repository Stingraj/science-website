import { DEPARTMENTS } from '@/catalog'
import type { Entry } from '@/topics'
import { Icon } from './kit'

export const Still = ({ id, eager }: { id: string; eager?: boolean }) => <img src={`./shots/topics/${id}.webp`} alt="" width="720" height="450" loading={eager ? 'eager' : 'lazy'} decoding="async" />
export const accent = (e: { dept: string }) => ({ '--accent': DEPARTMENTS.find(d => d.id === e.dept)!.accent }) as React.CSSProperties
export const mins = (m: number) => (m < 0.75 ? 'half a minute' : m < 1.25 ? 'one minute' : m < 1.75 ? 'a minute and a half' : `${Math.round(m)} minutes`)
export const TopicCard = ({ t, done, eager }: { t: Entry; done?: boolean; eager?: boolean }) => <a href={`#/topic/${t.id}`} className="t-card" style={accent(t)}><Still id={t.id} eager={eager} /><b>{t.title}{done && <span className="tick"><Icon name="check" size={15} /><span className="sr">watched</span></span>}</b><small>{t.line}</small></a>
