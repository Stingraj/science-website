import * as THREE from 'three'
import { useState } from 'react'
import type { Experiment, Info } from '@/core/experiment'
import { angle, dist, parseStructure, toMol, toXYZ, torsion, type Structure } from '@/science/pdb'
import { buildMolecule, bondKind, type MolView } from '@/core/molview'
import { hill, smilesOf, LIBRARY, c60, describe, embed, type Descriptors } from '@/core/chemkit'
import { glowSprite, line } from '@/core/viz'
import { fmt } from '@/core/units'

const NAMES: Record<string, string> = { H: 'Hydrogen', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', S: 'Sulfur', P: 'Phosphorus', F: 'Fluorine', Cl: 'Chlorine', Br: 'Bromine', I: 'Iodine' }
export default {
  params: [
    { key: 'smiles', label: 'SMILES', type: 'text', value: LIBRARY[0][1], group: 'Structure', help: 'Paste any SMILES string and press Enter.' },
    { key: 'style', label: 'Drawing style', type: 'select', value: 'ball', group: 'Display', options: [['ball', 'Ball and stick'], ['space', 'Space filling (van der Waals)'], ['stick', 'Sticks'], ['surface', 'Molecular surface']] },
    { key: 'h', label: 'Hydrogen atoms', type: 'toggle', value: true, group: 'Display' },
    { key: 'labels', label: 'Atom labels', type: 'toggle', value: false, group: 'Display' },
    { key: 'spin', label: 'Turn slowly', type: 'toggle', value: true, group: 'Display' },
    { key: 'match', label: 'Highlight pattern (SMARTS)', type: 'text', value: '', placeholder: 'for example C(=O)N', group: 'Analysis', help: 'Finds and highlights a substructure in the 2D drawing.' },
  ],
  presets: ['Caffeine', 'Aspirin', 'Glucose', 'Cholesterol', 'Penicillin G', 'β-Carotene'].map(n => ({ name: n, set: { smiles: LIBRARY.find(l => l[0] === n)![1] } })),
  plays: false,
  method: { version: '1.0', engine: 'OpenChemLib conformer generator + RDKit descriptors', numerics: 'Self-organised 3D embedding, then MMFF94s+ energy minimisation. Descriptors: Crippen logP, Ertl polar surface area.', resolution: 'All atoms, including hydrogens', initial: 'Conformer seed 42', evidence: ['simulated'], evidenceNote: 'Geometry comes from a force field, not from a measured crystal or spectrum.', uncertainty: 'MMFF94 bond lengths are typically within about 0.01–0.02 Å and angles within about 1–2° of experiment for ordinary organic molecules.', assumptions: ['One isolated molecule in vacuum at 0 K', 'The first conformer found is shown; flexible molecules have many'], limitations: ['Metals and unusual valences are outside the MMFF94 parameter set', 'logP and polar surface area are estimates from fragments', 'Nothing here is evidence about safety, dosage or medical use'], references: [{ text: 'Halgren 1996, MMFF94, J. Comput. Chem. 17, 490', url: 'https://doi.org/10.1002/(SICI)1096-987X(199604)17:5/6%3C490::AID-JCC1%3E3.0.CO;2-P' }, { text: 'OpenChemLib', url: 'https://github.com/Actelion/openchemlib-js' }, { text: 'RDKit', url: 'https://www.rdkit.org/' }, { text: 'Wildman & Crippen 1999, logP', url: 'https://doi.org/10.1021/ci990307l' }] },
  guide: [
    { title: 'Meet caffeine', text: 'Blue is nitrogen, red is oxygen, grey is carbon and white is hydrogen. Turn the molecule: it is almost flat, which helps it fit the adenosine receptor.', set: { smiles: LIBRARY[0][1], style: 'ball' } },
    { title: 'Measure a bond', text: 'Click two atoms. The distance appears in ångströms. Three atoms give an angle, four give a torsion.' },
    { title: 'See its real bulk', text: 'Switch to space filling. Atoms are drawn at their van der Waals radius, which is how much room they take up.', set: { style: 'space' }, check: { ask: 'Switch to the space-filling style.', test: p => p.style === 'space' } },
    { title: 'Compare solubility', text: 'Look at logP. Cholesterol is far above zero, so it prefers fat; glucose is below zero, so it prefers water.', set: { smiles: LIBRARY.find(l => l[0] === 'Cholesterol')![1] }, check: { ask: 'Find a molecule with logP above 5.', test: (_p, r) => Number(r.logp) > 5 } },
  ],
  async create({ engine: e, params: p, select, setParam, notify, busy }) {
    e.studio(0.75, 1.5); e.background('#0c1836', '#03060f'); let s: Structure = c60(), view: MolView | null = null, en = { a: NaN, b: NaN }, desc: Descriptors | null = null, sel: number[] = [], marks = new THREE.Group(), tags: { remove(): void }[] = [], job = 0, formula = '', bump: () => void = () => {}, from = 'smiles', name = 'Caffeine', smi: string | null = null
    const pivot = new THREE.Group(); e.root.add(pivot); pivot.add(marks)
    const V = (i: number) => new THREE.Vector3(s.atoms[i].x, s.atoms[i].y, s.atoms[i].z).sub(view!.centre)
    const draw = async (refit: boolean) => { const v = await buildMolecule(s, { style: p.style, color: 'element', hydrogens: p.h, water: false, detail: e.detail }); if (view) { pivot.remove(view.group); view.group.traverse(o => (o as THREE.Mesh).geometry?.dispose()) } view = v; pivot.add(v.group); e.pickables = v.atomMesh ? [v.atomMesh] : []; if (refit) e.fit(v.radius, new THREE.Vector3(), new THREE.Vector3(0.25, 0.3, 1), 0.8); mark(); e.wake(800) }
    const mark = () => { marks.traverse(o => (o as THREE.Mesh).geometry?.dispose()); marks.clear(); tags.forEach(t => t.remove()); tags = []; if (p.labels && s.atoms.length < 160) s.atoms.forEach((a, i) => { if (p.h || a.el !== 'H') { const o = new THREE.Object3D(); o.position.copy(V(i)); marks.add(o); tags.push(e.label(`${a.el}${i + 1}`, o, { cls: 'atom' })) } })
      sel.forEach(i => { const g = glowSprite('#43d9f5', 2.2, 0.8); g.position.copy(V(i)); marks.add(g) }); for (let k = 1; k < sel.length; k++) { const a = V(sel[k - 1]), b = V(sel[k]); marks.add(line([...a.toArray(), ...b.toArray()], '#43d9f5', 2, { dashed: true })); const m = new THREE.Object3D(); m.position.copy(a).lerp(b, 0.5); marks.add(m); tags.push(e.label(`${dist(s.atoms[sel[k - 1]], s.atoms[sel[k]]).toFixed(3)} Å`, m, { priority: 9, cls: 'measure' })) }
      if (sel.length >= 3) { const m = new THREE.Object3D(); m.position.copy(V(sel[1])); marks.add(m); tags.push(e.label(`${angle(s.atoms[sel[0]], s.atoms[sel[1]], s.atoms[sel[2]]).toFixed(1)}°`, m, { priority: 10, cls: 'measure' })) } e.wake() }
    e.onPick = h => { if (!h || h.instanceId === undefined || !view) { sel = []; select(null); mark(); return } const i = view.map[h.instanceId]; sel = sel.includes(i) ? sel.filter(q => q !== i) : [...sel.slice(-3), i]; const a = s.atoms[i], B = s.bonds.filter(b => b[0] === i || b[1] === i); const rows: [string, string][] = [['Element', `${NAMES[a.el] ?? a.el} (${a.el})`], ['Position', `${a.x.toFixed(3)}, ${a.y.toFixed(3)}, ${a.z.toFixed(3)} Å`], ...B.map(b => { const j = b[0] === i ? b[1] : b[0]; return [`Bond to ${s.atoms[j].el}${j + 1}`, `${bondKind(b[2])}, ${dist(a, s.atoms[j]).toFixed(3)} Å`] as [string, string] })]; if (sel.length === 4) rows.unshift(['Torsion of selection', `${torsion(...(sel.map(q => s.atoms[q]) as [any, any, any, any])).toFixed(1)}°`]); if (sel.length >= 3) rows.unshift(['Angle of selection', `${angle(s.atoms[sel[0]], s.atoms[sel[1]], s.atoms[sel[2]]).toFixed(1)}°`]); if (sel.length >= 2) rows.unshift(['Last distance', `${dist(s.atoms[sel[sel.length - 2]], s.atoms[sel[sel.length - 1]]).toFixed(3)} Å`]); select({ title: `${a.el}${i + 1}`, subtitle: sel.length > 1 ? `${sel.length} atoms selected` : 'Click more atoms to measure', rows } satisfies Info); mark() }
    let working = 0, lost = false
    const analyse = async (j: number) => { desc = null; const what = from === 'smiles' ? p.smiles : smi; if (!what) return bump(); working++; try { const d = await describe(what, p.match || undefined); if (j === job) desc = d } catch (err) { if (j === job && from === 'smiles') notify((err as Error).message, 'error') } finally { working-- } bump() }
    const loadSmiles = async () => { const j = ++job; working++; busy('Building the 3D structure'); try { const r = await embed(p.smiles, LIBRARY.find(l => l[1] === p.smiles)?.[0] ?? 'Molecule'); if (j !== job) return; lost = false; s = r.structure; name = s.title; en = { a: r.energy0, b: r.energy }; formula = r.formula; from = 'smiles'; sel = []; select(null); await draw(true); void analyse(j) } catch (err) { if (j === job) lost = true; notify((err as Error).message, 'error') } finally { working--; if (j === job) busy(null); bump() } }
    await loadSmiles()
    function Panel() {
      const [q, setQ] = useState(''), [, set] = useState(0); bump = () => set(n => n + 1); const hits = q.trim() ? LIBRARY.filter(l => (l[0] + ' ' + l[2]).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 8) : []
      return <section className="lib"><label htmlFor="mol-q">Find a molecule</label><input id="mol-q" type="search" placeholder="caffeine, hormone, sugar…" value={q} onChange={ev => setQ(ev.target.value)} autoComplete="off" />
        {q.trim() && <ul className="hits">{hits.map(l => <li key={l[0]}><button type="button" onClick={() => { setQ(''); setParam('smiles', l[1]) }}><b>{l[0]}</b><small>{l[2]}</small></button></li>)}{'buckminsterfullerene c60 carbon'.includes(q.trim().toLowerCase()) && <li><button type="button" onClick={() => { setQ(''); job++; lost = false; s = c60(); name = 'C₆₀'; formula = 'C60'; desc = null; smi = null; en = { a: NaN, b: NaN }; from = 'file'; void draw(true).then(bump) }}><b>Buckminsterfullerene</b><small>Sixty carbons, a molecular football</small></button></li>}{!hits.length && <li className="hint">No match in the built-in library. Paste a SMILES string below instead.</li>}</ul>}
        {desc?.svg && <div className="depict" role="img" aria-label={`2D structure of ${name}`} dangerouslySetInnerHTML={{ __html: desc.svg }} />}{desc?.inchikey && <p className="hint mono">{desc.inchikey}</p>}</section>
    }
    return {
      Panel,
      frame(dt) { if (p.spin && !sel.length) pivot.rotation.y += dt * 0.25 },
      param(k) { if (k === 'smiles') void loadSmiles(); else if (k === 'match') void analyse(++job); else if (k === 'labels' || k === 'spin') mark(); else void draw(false) },
      reset() { pivot.rotation.set(0, 0, 0); sel = []; select(null); if (view) e.fit(view.radius, new THREE.Vector3(), new THREE.Vector3(0.25, 0.3, 1), 0.8); mark() },
      unit: () => 1e-10,
      settled: () => !working,
      readouts: () => lost ? [{ key: 'name', label: 'Molecule', value: 'could not be built' }] : [{ key: 'name', label: 'Molecule', value: name }, { key: 'formula', label: 'Formula', value: (formula || '').replace(/\d+/g, d => [...d].map(c => '₀₁₂₃₄₅₆₇₈₉'[+c]).join('')) || 'n/a' }, { key: 'n', label: 'Atoms', value: s.atoms.length }, ...(desc ? [{ key: 'mw', label: 'Molar mass', value: desc.mw, unit: 'g/mol', digits: 5 }, { key: 'logp', label: 'Fat or water preference', symbol: 'logP', value: desc.logP, digits: 3 }, { key: 'tpsa', label: 'Polar surface area', value: desc.tpsa, unit: 'Å²' }, { key: 'hb', label: 'H-bond donors / acceptors', value: `${desc.hbd} / ${desc.hba}` }, { key: 'rot', label: 'Rotatable bonds', value: desc.rot }, { key: 'rings', label: 'Rings', value: desc.rings }] : []), ...(Number.isFinite(en.b) && from === 'smiles' ? [{ key: 'E', label: 'Strain energy, relaxed', value: en.b, unit: 'kcal/mol' }] : [])],
      files: { accept: '.mol,.sdf,.xyz,.pdb', label: 'Open MOL, SDF, XYZ or PDB', async load(n, t) { const q = parseStructure(n, t); if (q.atoms.length > 20000) throw new Error('This viewer handles up to 20 000 atoms'); job++; lost = false; s = q; name = q.title.trim() || n; formula = q.residues.length ? '' : hill(q.atoms); desc = null; en = { a: NaN, b: NaN }; from = 'file'; smi = null; sel = []; const j = job; await draw(true); bump(); if (/\.(mol|sdf)$/i.test(n)) { const w = await smilesOf(t); if (w && j === job) { smi = w; await analyse(j); e.wake() } } } },
      downloads: [{ name: 'molecule.sdf', label: 'Structure (SDF)', make: () => toMol(s), type: 'chemical/x-mdl-sdfile' }, { name: 'molecule.xyz', label: 'Structure (XYZ)', make: () => toXYZ(s) }, { name: 'molecule-properties.json', label: 'Properties (JSON)', make: () => JSON.stringify({ name, smiles: from === 'smiles' ? p.smiles : desc?.canonical, formula, descriptors: desc && { ...desc, svg: undefined }, mmff94_kcal_mol: en.b }, null, 2) }],
      exportRoot: () => view!.group, time: () => name, charts: [],
    }
  },
} satisfies Experiment
void fmt
