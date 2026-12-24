import { LABS, type DeptId } from '@/catalog'
import list from './library.json'
import type { Connection, ThemeId } from './types'
export { THEMES, script, type ThemeId } from './types'
export interface Link { id: string; theme: ThemeId; title: string; line: string; thread: string; level: 1 | 2 | 3; mins: number; shots: number; labs: string[]; from: number[] }
/** Enough to list, search and draw the connections without loading their texts. Written by tests/unit/connections.test.ts. */
export const CONNECTIONS = list as Link[]
export const connection = (id?: string) => CONNECTIONS.find(c => c.id === id)
/** The films that pass through one laboratory. */
export const passing = (lab: string) => CONNECTIONS.filter(c => c.labs.includes(lab))
export const deptsOf = (c: Link) => [...new Set(c.labs.map(id => LABS.find(l => l.id === id)!.dept))] as DeptId[]
const parts: Record<ThemeId, () => Promise<{ default: Connection[] }>> = { sizes: () => import('./parts/sizes'), laws: () => import('./parts/laws'), body: () => import('./parts/body'), earth: () => import('./parts/earth'), sky: () => import('./parts/sky'), machines: () => import('./parts/machines'), maths: () => import('./parts/maths'), quantum: () => import('./parts/quantum'), life: () => import('./parts/life'), big: () => import('./parts/big') }
export async function open(c: Link): Promise<Connection> { const f = (await parts[c.theme]()).default.find(q => q.id === c.id); if (!f) throw new Error('This film could not be found'); return f }
