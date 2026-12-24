// Decimate the NASA/CXC Cassiopeia A reconstruction. Input: the GLB produced by build_models.sh. usage: node build_remnant.mjs in.glb out.glb
import { NodeIO, Document } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { meshopt } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
await MeshoptEncoder.ready; await MeshoptSimplifier.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const src = await io.read(process.argv[2])
const p = src.getRoot().listMeshes()[0].listPrimitives()[0]
console.log(p.listSemantics(), p.getMaterial()?.getName())
const P = new Float32Array(p.getAttribute('POSITION').getArray()), I0 = p.getIndices() ? new Uint32Array(p.getIndices().getArray()) : Uint32Array.from({ length: P.length / 3 }, (_, i) => i)
const map = new Map(), rm = new Uint32Array(P.length / 3), pos = []
let mn = [1e9,1e9,1e9], mx = [-1e9,-1e9,-1e9]; for (let i = 0; i < P.length; i++) { mn[i%3] = Math.min(mn[i%3], P[i]); mx[i%3] = Math.max(mx[i%3], P[i]) }
const S = Math.max(...mx.map((v,i)=>v-mn[i])), q = S / 700
for (let i = 0; i < rm.length; i++) { const k = [0,1,2].map(a => Math.round(P[i*3+a]/q)).join(); let j = map.get(k); if (j === undefined) { j = pos.length/3; map.set(k, j); pos.push(P[i*3],P[i*3+1],P[i*3+2]) } rm[i] = j }
const idx = I0.map(i => rm[i]); const V = new Float32Array(pos)
let [I] = MeshoptSimplifier.simplifySloppy(idx, V, 3, null, 90000 * 3, 0.02)
const r = new Map(), VP = [], VI = new Uint32Array(I.length)
for (let i = 0; i < I.length; i++) { let j = r.get(I[i]); if (j === undefined) { j = VP.length/3; r.set(I[i], j); for (let a=0;a<3;a++) VP.push((V[I[i]*3+a]-(mn[a]+mx[a])/2)/S) } VI[i] = j }
const d = new Document(), b = d.createBuffer()
d.createScene().addChild(d.createNode('Cassiopeia A').setMesh(d.createMesh().addPrimitive(d.createPrimitive().setAttribute('POSITION', d.createAccessor().setType('VEC3').setArray(new Float32Array(VP)).setBuffer(b)).setIndices(d.createAccessor().setType('SCALAR').setArray(VI).setBuffer(b)))))
await d.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 13 }))
await io.write(process.argv[3], d); console.log('tris', VI.length/3)
