// Build per-system anatomy GLBs from BodyParts3D STL meshes.
// usage: node scripts/assets/build_anatomy.mjs RAW_DIR OUT_DIR
// Meshes are welded, simplified with meshoptimizer and quantised. FMA identifiers and names are preserved on each node.
import fs from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { meshopt } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
await MeshoptEncoder.ready; await MeshoptSimplifier.ready
const [raw, out] = process.argv.slice(2)
fs.mkdirSync(out, { recursive: true })
const names = new Map(), up = new Map()
for (const l of fs.readFileSync(`${raw}/parts_list_e.txt`, 'utf8').split('\n')) { const s = l.trim().split('\t'); if (s.length >= 2) names.set(s[0], s[1]) }
for (const l of fs.readFileSync(`${raw}/conventional_part_of.txt`, 'utf8').split('\n')) {
  const s = l.trim().split('\t'); if (s.length < 4 || s[0] === '"id"') continue
  if (!up.has(s[2])) up.set(s[2], []); up.get(s[2]).push(s[0]); if (!names.has(s[0])) names.set(s[0], s[1])
}
const anc = (x, seen = new Set()) => { for (const u of up.get(x) ?? []) if (!seen.has(u)) { seen.add(u); anc(u, seen) } return seen }
const files = fs.readdirSync(`${raw}/stl`).map(f => f.replace('.stl', ''))
const systemOf = (id) => {
  if (id === 'FMA7163') return 'skin'
  const A = new Set([...anc(id)].map(a => names.get(a)))
  const n = names.get(id) ?? ''
  if (/tooth/.test(n)) return 'skeletal'
  if (A.has('muscular system') || /muscle|aponeurosis|retinaculum|tendon|tract$|taenia/.test(n) && !A.has('alimentary system')) return 'muscular'
  if (A.has('nervous system')) return 'nervous'
  if (A.has('cardiovascular system') || /arter|vein|vena|aorta/.test(n)) return 'cardiovascular'
  if (A.has('respiratory system') && !A.has('skeletal system')) return 'respiratory'
  if (A.has('skeletal system') || A.has('articular system') || /ligament|disk|cartilage|membrane of/.test(n)) return 'skeletal'
  if (A.has('alimentary system')) return 'digestive'
  return 'urogenital'
}
const groups = {}
for (const id of files) (groups[systemOf(id)] ??= []).push(id)
const manifest = { systems: {} }
let total = 0
for (const [sys, ids] of Object.entries(groups)) {
  const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene(sys)
  const parts = []
  for (const id of ids) {
    const b = fs.readFileSync(`${raw}/stl/${id}.stl`); const n = b.readUInt32LE(80)
    if (b.length !== 84 + n * 50) { console.log('skip non-binary', id); continue }
    const map = new Map(); const pos = []; const idx = new Uint32Array(n * 3)
    for (let t = 0; t < n; t++) for (let v = 0; v < 3; v++) {
      const o = 84 + t * 50 + 12 + v * 12, x = b.readFloatLE(o), y = b.readFloatLE(o + 4), z = b.readFloatLE(o + 8)
      const k = `${Math.round(x * 50)},${Math.round(y * 50)},${Math.round(z * 50)}`
      let i = map.get(k); if (i === undefined) { i = pos.length / 3; map.set(k, i); pos.push(x, y, z) }
      idx[t * 3 + v] = i
    }
    const P = new Float32Array(pos)
    const target = Math.min(n, id === 'FMA7163' ? 16000 : Math.max(160, Math.min(sys === 'nervous' || sys === 'skeletal' ? 5200 : 3600, Math.round(8 * Math.sqrt(n)))))
    let [I] = MeshoptSimplifier.simplify(idx, P, 3, target * 3, 0.03, [])
    if (I.length > target * 6) [I] = MeshoptSimplifier.simplifySloppy(idx, P, 3, null, target * 3, 0.05)
    const remap = new Map(); const VP = []; const VI = new Uint32Array(I.length)
    for (let i = 0; i < I.length; i++) { let r = remap.get(I[i]); if (r === undefined) { r = VP.length / 3; remap.set(I[i], r); VP.push(P[I[i] * 3], P[I[i] * 3 + 1], P[I[i] * 3 + 2]) } VI[i] = r }
    if (!VI.length) { console.log('empty', id); continue }
    const c = [0, 0, 0]; for (let i = 0; i < VP.length; i++) c[i % 3] += VP[i] / (VP.length / 3)
    const prim = doc.createPrimitive()
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(VP)).setBuffer(buf))
      .setIndices(doc.createAccessor().setType('SCALAR').setArray(VP.length / 3 < 65535 ? new Uint16Array(VI) : VI).setBuffer(buf))
    const nm = (names.get(id) ?? id).replace(/, nsn$/, '')
    scene.addChild(doc.createNode(id).setMesh(doc.createMesh(id).addPrimitive(prim)).setExtras({ name: nm }))
    const A = [...anc(id)].map(a => names.get(a)).filter(a => a && !/^set of|human body|cardinal|immaterial|system$|segment of|subdivision/.test(a))
    parts.push({ id, name: nm, center: c.map(v => +v.toFixed(1)), tris: I.length / 3, src: n, in: A.slice(0, 5) })
    total += I.length / 3
  }
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14 }))
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
  const file = path.join(out, `anatomy-${sys}.glb`); await io.write(file, doc)
  manifest.systems[sys] = { file: `anatomy-${sys}.glb`, bytes: fs.statSync(file).size, parts }
  console.log(sys, parts.length, 'parts', Math.round(parts.reduce((a, p) => a + p.tris, 0)), 'tris', (fs.statSync(file).size / 1e6).toFixed(2), 'MB')
}
fs.writeFileSync(path.join(out, 'anatomy.json'), JSON.stringify(manifest))
console.log('total tris', total)
