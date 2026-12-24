import type { LabEntry } from '@/catalog'
import { LABS } from '@/catalog'
import type { Kind, PageText, Scene } from '../types'
const make = (s: Scene) => s.type === 'orbit' ? import('./orbit').then(m => m.orbitLab(s)) : s.type === 'star' ? import('./stars').then(m => m.starLab(s)) : s.type === 'nucleus' ? import('./nucleus').then(m => m.nucleusLab(s)) : s.type === 'element' ? import('./element').then(m => m.elementLab(s)) : null
/** The laboratory a film of the atlas runs in: one of the platform's own, or a small one built from the data of the page. */
export function stageOf(k: Kind, page: PageText): LabEntry {
  const s = page.scene, lab = s.type === 'lab' ? LABS.find(l => l.id === s.lab) : undefined; if (lab) return lab
  return { id: `atlas-${k.id}`, dept: k.dept, group: k.many, title: page.title, blurb: page.line, scale: null, evidence: ['published', 'illustrative'], kind: 'stage', tags: '', load: async () => ({ default: await make(s) }) }
}
