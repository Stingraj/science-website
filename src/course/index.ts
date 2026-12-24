import library from './library.json'
import type { Course, Courses } from './types'
import { learned } from '@/content'
/** The list is generated from the courses: UPDATE=1 npx vitest run tests/unit/course.test.ts */
export interface Listed { part: string; aim: string; q: string; calcs: number }
export const COURSES = library as Record<string, Listed>
export const LEVELS = ['See', 'Measure', 'Calculate', 'Derive', 'Research'] as const
export const PARTS: Record<string, () => Promise<{ default: Courses }>> = Object.fromEntries(Object.entries(import.meta.glob<{ default: Courses }>('./parts/*.ts')).map(([k, f]) => [k.slice(8, -3), f]))
export const course = async (lab: string): Promise<Course | null> => { const w = COURSES[lab]; return w ? (await PARTS[w.part]()).default[lab] : null }
export const levelKey = (lab: string, n: number) => `course.${lab}.${n}`
export const reached = (lab: string, done = learned()) => LEVELS.map((_, i) => done.has(levelKey(lab, i + 1)))
