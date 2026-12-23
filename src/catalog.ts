import type { Evidence } from '@/core/experiment'
export type DeptId = 'research' | 'physics' | 'space' | 'computing'
export interface Dept { id: DeptId; name: string; accent: string; line: string; intro: string; labs: string[] }
export interface LabEntry { id: string; dept: DeptId; group: string; title: string; blurb: string; scale: number | null; evidence: Evidence[]; kind: 'stage' | 'page'; tags: string; load: () => Promise<any> }
export const DEPARTMENTS: Dept[] = [
  { id: 'research', name: 'Research & Discovery', accent: '#3fdcf0', line: 'Atoms, molecules, cells and bodies', intro: 'Start with one electron and build up: orbitals, molecules, proteins, cells, inheritance and the human body.', labs: ['Chemistry', 'Molecules', 'Biology', 'Human anatomy', 'Scientific discovery'] },
  { id: 'physics', name: 'Physics & Engineering', accent: '#5b95ff', line: 'Forces, fields, flows and structures', intro: 'Set up an experiment, change one thing, and measure what happens. Every model solves its equations as you watch.', labs: ['Mechanics', 'Electromagnetism', 'Thermodynamics', 'Fluid dynamics', 'Aerodynamics', 'Engineering', 'Computational physics'] },
  { id: 'space', name: 'Space & Astronomy', accent: '#a990ff', line: 'Planets, stars, galaxies and black holes', intro: 'Leave Earth with real positions, real stars and real spacecraft, then keep going until light itself bends.', labs: ['Solar System', 'Planetary science', 'Galaxies', 'Stars', 'Orbital mechanics', 'Space missions', 'Astronomy data'] },
  { id: 'computing', name: 'Scientific Computing', accent: '#7df0c0', line: 'Mathematics, data, statistics and code', intro: 'Graph a function, clean a dataset, run Python, test a hypothesis or train a small network, all on your own machine.', labs: ['Mathematics', 'Graphing', 'Data', 'Notebook', 'Statistics', 'Machine learning'] },
]
const L = (dept: DeptId, group: string, id: string, title: string, scale: number | null, evidence: Evidence[], blurb: string, tags: string, load: LabEntry['load'], kind: LabEntry['kind'] = 'stage'): LabEntry => ({ id, dept, group, title, blurb, scale, evidence, kind, tags, load })
export const LABS: LabEntry[] = [
  L('space', 'Solar System', 'solar', 'Solar System Explorer', 13, ['published', 'illustrative'], 'Every planet where it stands today. Travel to any of them, jump to any date from 1600 to 2300, and see true scale.', 'planet moon sun orbit comet asteroid eclipse', () => import('@/labs/solar')),
  L('research', 'Molecules', 'molecule', 'Molecular Explorer', -9, ['simulated'], 'Build any molecule from its formula string, then measure its bonds and properties.', 'chemistry smiles bond drug', () => import('@/labs/molecule')),
  L('research', 'Molecules', 'protein', 'Protein Structures', -8, ['published'], 'Haemoglobin, DNA on histones, an ion channel: real atomic structures from the Protein Data Bank.', 'pdb dna enzyme biology ribbon', () => import('@/labs/protein')),
  L('research', 'Biology', 'cell', 'Human Cell Explorer', -5, ['illustrative', 'published'], 'A cut-away animal cell with working transport, a membrane you can dive into, and the reason cells stay small.', 'biology organelle nucleus mitochondria membrane', () => import('@/labs/cell')),
  L('physics', 'Mechanics', 'gravity', 'Gravity Experiment', 11, ['simulated'], 'Launch two or three bodies, change their masses and see orbits form, decay into chaos or escape.', 'orbit n-body kepler', () => import('@/labs/gravity')),
  L('computing', 'Graphing', 'graph', 'Graph Explorer', null, ['simulated'], 'Draw functions, polar roses, parametric curves and whole equations. Drag a parameter and watch them bend.', 'math function plot polar parametric implicit derivative integral', () => import('@/labs/graph'), 'page'),
  L('computing', 'Graphing', 'surface', 'Surfaces and Curves in 3D', null, ['simulated'], 'Type a function and turn it into a surface, a knot or a minimal surface you can hold.', 'math graph function parametric', () => import('@/labs/surface')),
]
export const lab = (id: string) => LABS.find(l => l.id === id)
