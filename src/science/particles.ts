/** The known elementary particles and a few made of them. Masses in GeV from the Particle Data Group, 2024. Charge in thirds of the proton’s charge. */
export interface Particle { id: string; sign: string; name: string; kind: 'quark' | 'lepton' | 'carrier' | 'higgs' | 'made'; mass: number; /** Only an upper limit is known. */ limit?: true; q3: number; b3: number; le?: number; lm?: number; lt?: number; spin: number; year: number; col?: number; row?: number }
const P = (id: string, sign: string, name: string, kind: Particle['kind'], mass: number, q3: number, b3: number, spin: number, year: number, o: Partial<Particle> = {}): Particle => ({ id, sign, name, kind, mass, q3, b3, spin, year, ...o })
export const PARTICLES: Particle[] = [
  P('u', 'u', 'up quark', 'quark', 0.00216, 2, 1, 0.5, 1968, { col: 0, row: 0 }), P('c', 'c', 'charm quark', 'quark', 1.273, 2, 1, 0.5, 1974, { col: 1, row: 0 }), P('t', 't', 'top quark', 'quark', 172.57, 2, 1, 0.5, 1995, { col: 2, row: 0 }),
  P('d', 'd', 'down quark', 'quark', 0.0047, -1, 1, 0.5, 1968, { col: 0, row: 1 }), P('s', 's', 'strange quark', 'quark', 0.0935, -1, 1, 0.5, 1968, { col: 1, row: 1 }), P('b', 'b', 'bottom quark', 'quark', 4.183, -1, 1, 0.5, 1977, { col: 2, row: 1 }),
  P('e', 'e⁻', 'electron', 'lepton', 0.00051099895, -3, 0, 0.5, 1897, { le: 1, col: 0, row: 2 }), P('mu', 'μ⁻', 'muon', 'lepton', 0.1056583755, -3, 0, 0.5, 1937, { lm: 1, col: 1, row: 2 }), P('tau', 'τ⁻', 'tau', 'lepton', 1.77693, -3, 0, 0.5, 1975, { lt: 1, col: 2, row: 2 }),
  P('ne', 'νₑ', 'electron neutrino', 'lepton', 8e-10, 0, 0, 0.5, 1956, { le: 1, limit: true, col: 0, row: 3 }), P('nm', 'ν_μ', 'muon neutrino', 'lepton', 8e-10, 0, 0, 0.5, 1962, { lm: 1, limit: true, col: 1, row: 3 }), P('nt', 'ν_τ', 'tau neutrino', 'lepton', 8e-10, 0, 0, 0.5, 2000, { lt: 1, limit: true, col: 2, row: 3 }),
  P('g', 'g', 'gluon', 'carrier', 0, 0, 0, 1, 1979, { col: 3, row: 0 }), P('ph', 'γ', 'photon', 'carrier', 0, 0, 0, 1, 1905, { col: 3, row: 1 }), P('z', 'Z', 'Z boson', 'carrier', 91.188, 0, 0, 1, 1983, { col: 3, row: 2 }), P('w', 'W⁺', 'W boson', 'carrier', 80.3692, 3, 0, 1, 1983, { col: 3, row: 3 }),
  P('h', 'H', 'Higgs boson', 'higgs', 125.2, 0, 0, 0, 2012, { col: 4, row: 0 }),
  P('p', 'p', 'proton', 'made', 0.93827208943, 3, 3, 0.5, 1917), P('n', 'n', 'neutron', 'made', 0.93956542194, 0, 3, 0.5, 1932), P('pi+', 'π⁺', 'pion', 'made', 0.13957039, 3, 0, 0, 1947), P('pi0', 'π⁰', 'neutral pion', 'made', 0.1349768, 0, 0, 0, 1950),
]
const by = new Map(PARTICLES.map(p => [p.id, p]))
/** An id, with ~ in front for the antiparticle. */
export function particle(id: string): Particle & { anti: boolean } { const anti = id[0] === '~', p = by.get(anti ? id.slice(1) : id); if (!p) throw new Error(`No particle ${id}`); if (!anti) return { ...p, anti }; const f = (x?: number) => (x ? -x : x); return { ...p, anti, q3: -p.q3, b3: -p.b3, le: f(p.le), lm: f(p.lm), lt: f(p.lt), sign: p.id === 'e' ? 'e⁺' : p.id === 'mu' ? 'μ⁺' : p.id === 'tau' ? 'τ⁺' : p.id === 'w' ? 'W⁻' : p.id === 'pi+' ? 'π⁻' : p.sign.replace(/^./, c => c + '\u0304'), name: p.id === 'e' ? 'positron' : p.id === 'pi+' ? 'negative pion' : `anti${p.name}` } }
export interface Reaction { id: string; name: string; from: string[]; to: string[]; note: string; /** Kinetic energy brought in by the colliding particles, in GeV. */ push?: number }
export const REACTIONS: Reaction[] = [
  { id: 'beta', name: 'A neutron decays', from: ['n'], to: ['p', 'e', '~ne'], note: 'This happens. A free neutron lasts about fifteen minutes on average.' },
  { id: 'beta0', name: 'The same without a neutrino', from: ['n'], to: ['p', 'e'], note: 'Never seen. In 1930 the missing energy and spin made Wolfgang Pauli propose the neutrino.' },
  { id: 'proton', name: 'A proton decays', from: ['p'], to: ['~e', 'pi0'], note: 'Never seen, although tanks with tens of thousands of tonnes of water have been watched for decades. Some untested theories expect it, extremely rarely.' },
  { id: 'muon', name: 'A muon decays', from: ['mu'], to: ['e', '~ne', 'nm'], note: 'This happens, after two millionths of a second on average.' },
  { id: 'mueg', name: 'A muon turns into an electron and light', from: ['mu'], to: ['e', 'ph'], note: 'Never seen in more than a million million muons. Since neutrinos change their kind, it cannot be ruled out strictly, but it would be hopelessly rare.' },
  { id: 'electron', name: 'An electron decays into light', from: ['e'], to: ['ph', 'ne'], note: 'Never seen. There is no lighter particle that could take over the charge, so the electron lives for ever, as far as we know.' },
  { id: 'annihilate', name: 'Matter meets antimatter', from: ['e', '~e'], to: ['ph', 'ph'], note: 'This happens in every hospital scanner that uses positrons. The two flashes fly off back to back.' },
  { id: 'pair', name: 'Light turns into matter', from: ['ph', 'ph'], to: ['e', '~e'], push: 0.0012, note: 'This happens if the light brings enough energy: at least 1.022 million electronvolts for the pair.' },
  { id: 'higgs', name: 'A Higgs particle dies', from: ['h'], to: ['ph', 'ph'], note: 'This happens to about two in a thousand. It was one of the two trails that gave the Higgs away in 2012.' },
  { id: 'wdecay', name: 'A W decays', from: ['w'], to: ['~e', 'ne'], note: 'This happens to about one W in nine.' },
  { id: 'up', name: 'A free proton turns into a neutron', from: ['p'], to: ['n', '~e', 'ne'], note: 'A free proton cannot do this, because the neutron is heavier. Inside some nuclei the energy is there, and it happens.' },
]
export interface Verdict { energy: number; charge: [number, number]; baryon: [number, number]; lepton: [number, number]; kinds: [number, number][]; spin: boolean; broken: string[] }
/** Compares what goes in with what comes out. */
export function judge(r: Reaction): Verdict {
  const A = r.from.map(particle), B = r.to.map(particle), s = (L: Particle[], f: (p: Particle) => number) => L.reduce((a, p) => a + f(p), 0), two = (f: (p: Particle) => number): [number, number] => [s(A, f), s(B, f)], m = (p: Particle) => (p.limit ? 0 : p.mass)
  const energy = s(A, m) + (r.push ?? 0) - s(B, m), charge = two(p => p.q3 / 3), baryon = two(p => p.b3 / 3), kinds = [two(p => p.le ?? 0), two(p => p.lm ?? 0), two(p => p.lt ?? 0)], lepton = two(p => (p.le ?? 0) + (p.lm ?? 0) + (p.lt ?? 0)), spin = (A.filter(p => p.spin === 0.5).length - B.filter(p => p.spin === 0.5).length) % 2 === 0, ne = (q: [number, number]) => Math.abs(q[0] - q[1]) > 1e-9
  const broken = [...(energy < 0 ? ['energy'] : []), ...(ne(charge) ? ['electric charge'] : []), ...(ne(baryon) ? ['number of quarks'] : []), ...(ne(lepton) ? ['number of leptons'] : kinds.some(ne) ? ['kind of lepton'] : []), ...(spin ? [] : ['spin'])]
  return { energy, charge, baryon, lepton, kinds, spin, broken }
}
/** The forces and what carries them. */
export const FORCES = [{ id: 'strong', name: 'Strong force', by: 'gluons', on: 'quarks' }, { id: 'electro', name: 'Electromagnetism', by: 'photons', on: 'everything with electric charge' }, { id: 'weak', name: 'Weak force', by: 'W and Z', on: 'all quarks and leptons' }]
