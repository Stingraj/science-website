import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import { Director } from '@/core/director'
import type { UniverseEngine } from '@/core/engine'

const engine = (flying: boolean) => ({ camera: new THREE.PerspectiveCamera(), controls: { target: new THREE.Vector3() }, goal: { position: new THREE.Vector3(0, 0, 10), target: new THREE.Vector3(), n: 1 }, flying, halt(this: { flying: boolean }) { this.flying = false }, canvas: { style: {} }, wake() {} }) as unknown as UniverseEngine
describe('the director', () => {
  it('takes the view of the laboratory as its measure', () => { const e = engine(false); e.camera.position.set(0, 0, 3); expect(new Director(e).home.r).toBeCloseTo(3) })
  it('takes the end of a flight that is still going on, so that a film does not start inside its subject', () => { const e = engine(true); e.camera.position.set(0, 0, 3); const d = new Director(e); expect(d.home.r).toBeCloseTo(10); d.take(); expect(e.flying).toBe(false) })
})
