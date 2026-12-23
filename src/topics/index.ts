import type { DeptId } from '@/catalog'
import list from './library.json'
import type { Topic } from './types'
export interface Entry { id: string; lab: string; dept: DeptId; title: string; line: string; level: 1 | 2 | 3; mins: number; shots: number }
/** The library: enough to list and search the topics without loading their texts. Written by tests/unit/topics.test.ts. */
export const TOPICS = list as Entry[]
export const topic = (id?: string) => TOPICS.find(t => t.id === id)
/** The films shot inside one laboratory. */
export const filmsOf = (lab: string) => TOPICS.filter(t => t.lab === lab)
export const LEVEL: Record<number, string> = { 1: 'Start here', 2: 'Look closer', 3: 'Go deep' }
const parts: Record<DeptId, () => Promise<{ default: Topic[] }>> = { research: () => import('./research'), physics: async () => { const [a, b] = await Promise.all([import('./physics'), import('./foundations')]); return { default: [...(a.default as Topic[]), ...b.default] } }, space: () => import('./space'), computing: () => import('./computing') }
export async function script(e: Entry): Promise<Topic> { const t = (await parts[e.dept]()).default.find(q => q.id === e.id); if (!t) throw new Error('This topic could not be found'); return t }
