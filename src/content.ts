import type { Params } from './core/experiment'
export interface Step { lab: string; preset?: string; text: string }
export interface Journey { id: string; title: string; line: string; steps: Step[] }
export interface Challenge { id: string; lab: string; preset?: string; title: string; goal: string; hint: string; test: (p: Params, r: Record<string, any>) => boolean }

/** Routes that cross departments. Each step opens a laboratory in a chosen state and says what to look for. */
export const JOURNEYS: Journey[] = [
  { id: 'mars', title: 'Getting to Mars', line: 'From throwing a ball to flying a helicopter in air a hundred times thinner than ours.', steps: [
    { lab: 'projectile', preset: 'baseball-home-run', text: 'Throw the baseball on Earth, then change the world to Mars. Weak gravity and thin air both help it along.' },
    { lab: 'orbits', preset: 'newton-s-cannon-too-slow', text: 'Raise the speed until the ball misses the ground. That is all an orbit is.' },
    { lab: 'transfer', preset: 'perseverance-to-mars-2020', text: 'Slide the launch date by six months and watch the energy needed climb out of reach.' },
    { lab: 'planets', preset: 'the-eight-planets-to-scale', text: 'Compare surface gravity. Mars pulls about as hard as Mercury, though it is much bigger.' },
    { lab: 'missions', preset: 'a-helicopter-on-mars', text: 'Take Ingenuity apart. Its blades had to spin at about 2,500 turns a minute to lift 1.8 kilograms.' }] },
  { id: 'spread', title: 'One rule, everywhere', line: 'Heat, scent, oxygen and leopard spots all obey the same law of spreading.', steps: [
    { lab: 'heat', preset: 'hot-spot-in-copper', text: 'Twice as far takes four times as long. Watch the readings and check.' },
    { lab: 'cell', text: 'Change the cell size in the last group of controls. Oxygen crosses ten micrometres in milliseconds, but a millimetre takes more than a minute. This is why you have blood.' },
    { lab: 'microbe', preset: 'lost-no-sense-of-taste', text: 'A bacterium that swims blindly also spreads as the square root of time.' },
    { lab: 'turing', text: 'Let two spreading chemicals react and spots appear out of nothing.' },
    { lab: 'statistics', preset: 'from-lopsided-to-bell-shaped', text: 'Add many small random steps and the bell curve arrives by itself. It is the shape of every spreading drop.' }] },
  { id: 'chaos', title: 'The limits of prediction', line: 'Systems with exact laws that still cannot be forecast.', steps: [
    { lab: 'pendulum', preset: 'a-ribbon-tears-itself-apart', text: 'Hundreds of pendulums start a hair apart. Count the seconds before they disagree.' },
    { lab: 'attractors', preset: 'the-butterfly', text: 'Lorenz found this in a weather model in 1963. The point never repeats and never leaves.' },
    { lab: 'gravity', preset: 'star-planet-companion', text: 'Two bodies are predictable for ever. Add a third.' },
    { lab: 'genetics', preset: 'luck-in-a-small-village', text: 'Same start, different histories. In small populations chance beats advantage.' }] },
  { id: 'light', title: 'What light can tell', line: 'Almost everything known about the universe was read from light.', steps: [
    { lab: 'waves', preset: 'young-s-double-slit', text: 'Two slits make stripes, so light is a wave. Measure the stripe spacing.' },
    { lab: 'quantum', preset: 'one-electron-two-slits', text: 'Now send one electron. It makes the same stripes with itself.' },
    { lab: 'atom', preset: 'hydrogen-at-rest', text: 'Each orbital has a fixed energy, so each element gives off its own colours.' },
    { lab: 'stars', preset: 'every-star-in-the-catalogue', text: 'Colour gives temperature. Sort real stars by it and their life story appears.' },
    { lab: 'exoplanets', preset: 'what-each-method-can-see', text: 'Tiny dips in starlight found most of these planets.' }] },
  { id: 'unseen', title: 'Evidence for the unseen', line: 'How do we know, when nobody can look?', steps: [
    { lab: 'gas', preset: 'argon-at-room-temperature', text: 'Pressure is atoms hitting a wall. Measure it and compare it with the gas law.' },
    { lab: 'planets', preset: 'inside-earth', text: 'No drill has gone deeper than 13 kilometres. Earthquakes drew this map.' },
    { lab: 'galaxy', preset: 'take-the-dark-matter-away', text: 'Without extra mass, the outer stars would have to move far more slowly than they do.' },
    { lab: 'blackhole', preset: 'edge-on-as-in-the-cinema', text: 'A black hole gives off no light. Its shadow and bent surroundings give it away.' }] },
  { id: 'claims', title: 'From numbers to a claim', line: 'How data becomes evidence, and where it goes wrong.', steps: [
    { lab: 'data', preset: 'a-paradox-in-bird-beaks', text: 'All penguins together: longer beaks are shallower. Split them by species and the trend turns round.' },
    { lab: 'statistics', preset: 'darwin-s-maize', text: 'Darwin measured fifteen pairs of plants. Is the difference real?' },
    { lab: 'climate', preset: 'the-keeling-curve-as-a-mountain', text: 'Seventy years of careful measurement on one mountain.' },
    { lab: 'ml', preset: 'learning-by-heart', text: 'A big network fits its examples perfectly and fails on new ones.' },
    { lab: 'notebook', text: 'Check any of this yourself in Python.' }] },
  { id: 'stand', title: 'Why things hold together', line: 'Bonds, beams and teeth.', steps: [
    { lab: 'matter', preset: 'crystal', text: 'Atoms that only attract and repel arrange themselves into a crystal. Now warm it.' },
    { lab: 'bridge', preset: 'road-bridge-one-lorry', text: 'Blue members are pulled, red ones pushed. Long thin red ones buckle first.' },
    { lab: 'gears', preset: 'reduction-2-1', text: 'The curved flank lets teeth roll instead of scrape.' },
    { lab: 'robot', preset: 'too-short-to-reach', text: 'Stretch the arm to its limit and watch the load on the shoulder.' }] },
  { id: 'life', title: 'The message of life', line: 'Four letters, read, copied, mixed and mistaken.', steps: [
    { lab: 'dna', preset: 'insulin-the-first-words', text: 'Play the copying machine and follow the letters into amino acids.' },
    { lab: 'genes', preset: 'haemoglobin-and-whale-myoglobin', text: 'Line up two proteins that parted hundreds of millions of years ago.' },
    { lab: 'protein', preset: 'oxygen-carrier', text: 'The folded result: four chains, four atoms of iron.' },
    { lab: 'genetics', preset: 'mendel-s-peas', text: 'Cross two plants. The three-to-one ratio is chance, counted.' }] },
]

/** Goals a visitor can reach by experimenting. The laboratory checks the readings itself. */
export const CHALLENGES: Challenge[] = [
  { id: 'round', lab: 'gravity', title: 'Draw a near-perfect circle', goal: 'Launch two bodies into an orbit with an eccentricity below 0.02.', hint: 'The launch speed is given as a multiple of the speed for a circle.', test: (p, r) => p.setup === 'orbit' && !p.third && r.e < 0.02 },
  { id: 'moonshot', lab: 'projectile', preset: 'golf-on-the-moon', title: 'One kilometre on the Moon', goal: 'Land a golf ball between 995 and 1005 metres away on the Moon.', hint: 'With no air, 45 degrees goes furthest. Change speed first, then angle for the fine adjustment.', test: (p, r) => p.world === 'moon' && p.ball === 'golf' && Math.abs(r.R - 1000) <= 5 },
  { id: 'window', lab: 'transfer', preset: 'perseverance-to-mars-2020', title: 'Find a cheaper road to Mars', goal: 'Choose a launch from Earth to Mars that needs a launch energy below 9 km²/s².', hint: 'Every 26 months a window opens, and some are much better than others. Try 2018.', test: (p, r) => p.from === 'earth' && p.to === 'mars' && r.C3 > 0 && r.C3 < 9 },
  { id: 'bridge', lab: 'bridge', preset: 'road-bridge-one-lorry', title: 'Less steel, same lorry', goal: 'Carry 40 tonnes across at least 60 metres with a truss lighter than 25 tonnes, and keep every member below its limit.', hint: 'Depth is cheaper than thickness, up to the point where the uprights buckle.', test: (p, r) => p.span >= 60 && p.load >= 40 && r.util <= 100 && r.mass < 25 && r.broken === 0 },
  { id: 'cones', lab: 'atom', preset: 'hydrogen-at-rest', title: 'All angles, no shells', goal: 'Find an orbital with three angular nodes and no radial node.', hint: 'The angular nodes number ℓ. The radial ones number n − ℓ − 1.', test: (p, r) => p.mode === 'orbital' && +r.an === 3 && +r.rn === 0 },
  { id: 'sweet', lab: 'molecule', title: 'Something that loves water', goal: 'Build a molecule with a calculated logP below −2.', hint: 'Sugars carry many OH groups. Try glucose.', test: (_p, r) => r.logp < -2 },
  { id: 'mirror', lab: 'dna', title: 'The same on both strands', goal: 'Write a sequence of at least eight letters that reads the same on its partner strand.', hint: 'Restriction enzymes look for these. The second half must be the partner of the first half, reversed.', test: (p, r) => r.pal === 'yes' && String(p.seq).replace(/[^acgtu]/gi, '').length >= 8 },
  { id: 'giant', lab: 'cell', title: 'Suffocate a cell', goal: 'Grow the cell until oxygen needs more than ten seconds to reach the middle.', hint: 'Time grows with the square of the distance.', test: (_p, r) => r.to2raw > 10 },
  { id: 'agree', lab: 'ising', preset: 'at-the-critical-point', title: 'Agreement without orders', goal: 'Get more than 90% net agreement among the magnets with no outside field.', hint: 'Cool well below the critical temperature. If two domains get stuck, warm them up and try again.', test: (p, r) => p.h === 0 && Math.abs(r.m) > 0.9 },
  { id: 'ghost', lab: 'quantum', preset: 'tunnelling', title: 'Walk through the wall', goal: 'Send more than half of the electron through a wall that is higher than its energy.', hint: 'Thin walls leak. Height matters less than you might think.', test: (p, r) => p.scene === 'wall' && p.V > p.E && r.T > 50 },
  { id: 'flat', lab: 'matrix', title: 'Lose a dimension', goal: 'Flatten all of space with a matrix that still has at least four numbers other than zero.', hint: 'Make one column a mixture of the others. The determinant tells you when you are there.', test: (p, r) => Math.abs(r.det) < 1e-9 && [...'adgbehcfi'].filter(k => Math.abs(p[k]) > 1e-9).length >= 4 },
  { id: 'clock', lab: 'gears', preset: 'fine-clockwork', title: 'Minute hand, hour hand', goal: 'Choose two gears that turn exactly twelve times for once.', hint: 'The ratio is one tooth count divided by the other.', test: (_p, r) => Math.abs(r.i - 12) < 1e-6 },
  { id: 'spiral', lab: 'ml', preset: 'untangle-two-spirals', title: 'Untangle the spirals', goal: 'Train a network that sorts at least 95% of the unseen spiral points.', hint: 'Give it two or three hidden layers and time.', test: (p, r) => p.data === 'spiral' && r.te >= 95 },
]
export const trailLink = (j: Journey, i: number) => `#/lab/${j.steps[i].lab}?trail=${j.id}.${i + 1}${j.steps[i].preset ? `&preset=${j.steps[i].preset}` : ''}`
export const challengeLink = (c: Challenge) => `#/lab/${c.lab}?challenge=${c.id}${c.preset ? `&preset=${c.preset}` : ''}`

const KEY = 'science.learned', listen = new Set<() => void>(); let cache: Set<string> | null = null
export const learned = (): Set<string> => { if (!cache) { try { cache = new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]')) } catch { cache = new Set() } } return cache }
export function markLearned(id: string, on = true) { const s = new Set(learned()); if (s.has(id) === on) return; if (on) s.add(id); else s.delete(id); cache = s; try { localStorage.setItem(KEY, JSON.stringify([...s])) } catch { /* private windows may refuse storage */ } listen.forEach(f => f()) }
export const watchLearned = (f: () => void) => (listen.add(f), () => void listen.delete(f))
