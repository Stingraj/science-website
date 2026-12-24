import type { Reference } from '@/core/experiment'
export interface Chapter {
  id: string; title: string
  /** The chapter in one sentence. */
  line: string
  /** Chapters it rests on. All of them come earlier on the path. */
  needs: string[]
  /** The film shown on the page, and the shot it opens with. */
  film: string; at?: number
  /** Whether it is well tested, partly open, or a proposal nobody has been able to test. */
  stand: 'tested' | 'open' | 'untested'
  /** First depth: the idea in everyday words. */
  see: string
  /** Words that appear here for the first time. */
  words: [string, string][]
  /** Second depth: one formula, its letters, and an example worked out by the program. {a:3} is the value a with three digits. */
  num: { eq: string; say: string; work: string; v: () => Record<string, number> }
  /** Third depth: the mathematics. */
  maths: string
  how: string; limits: string
  ask: { q: string; a: string[]; right: number; why: string }
  src: Reference[]
}
export interface Part { id: string; title: string; line: string; chapters: Chapter[] }
