import { DEPARTMENTS, lab } from '@/catalog'
import type { Link } from '@/connections'
import { address } from '@/router'
import { Icon } from './kit'
import { mins } from './TopicCard'

export const tint = (id: string) => DEPARTMENTS.find(d => d.id === lab(id)!.dept)!.accent
/** One picture from every laboratory of the film, side by side, each with the colour of its department. */
export const Strip = ({ c, eager }: { c: Link; eager?: boolean }) => <span className={`c-strip n${c.labs.length}`}>{c.labs.map((l, i) => <span key={l} style={{ '--accent': tint(l) } as React.CSSProperties}><img src={`./shots/connections/${c.id}.${i + 1}.webp`} alt="" width="360" height="450" loading={eager ? 'eager' : 'lazy'} decoding="async" /></span>)}</span>
export const ConnectionCard = ({ c, done, eager }: { c: Link; done?: boolean; eager?: boolean }) => <a href={address(`/connections/${c.id}`)} className="c-card"><Strip c={c} eager={eager} /><b>{c.title}{done && <span className="tick"><Icon name="check" size={15} /><span className="sr">watched</span></span>}</b><small>{c.line}</small><span className="c-labs">{c.labs.map(l => <span key={l} style={{ '--accent': tint(l) } as React.CSSProperties}>{lab(l)!.title}</span>)}</span><span className="sr">{mins(c.mins)}</span></a>
