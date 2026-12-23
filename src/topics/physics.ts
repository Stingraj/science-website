import type { Topic } from './types'
export default [
  { id: 'orbits-are-ellipses', lab: 'gravity', title: 'Why orbits are ellipses', level: 1, line: 'A planet is always falling towards its star, and always missing.',
    set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 1, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 },
    shots: [
      { title: 'A circle', say: 'A heavy star and a light planet. The planet was launched sideways at exactly the right speed, and gravity bends its path into a circle.', cam: { az: 20, el: 34, dist: 1.05, turn: 2 }, show: ['r', 'v'], holds: r => r.e < 0.01 },
      { title: 'Falling sideways', say: 'Nothing holds the planet up. The white arrow is the pull of the star, always inwards. The planet falls all the time, but it also moves sideways, so it keeps missing.', cam: { at: 'Body B', az: 40, el: 28, dist: 0.42, turn: 3 }, holds: r => Math.abs(r.r - 1) < 0.02 },
      { title: 'A little too slow', say: 'Now launch it at seven tenths of that speed. It drops inwards, picks up speed, swings past the star and climbs out again. The circle has become an ellipse.', set: { v: 0.7 }, reset: true, cam: { az: 0, el: 62, dist: 0.92, turn: 0.6 }, show: ['r', 'v', 'e'], chart: 'sep', holds: r => r.e > 0.45 && r.e < 0.56 },
      { title: 'Fast when close', say: 'Watch the speed as it rounds the star. It moves fastest where it is nearest and slowest where it is farthest. Kepler found this in 1609, long before anyone knew why.', cam: { at: 'Body A', az: -30, el: 22, dist: 0.5, turn: 2 }, show: ['r', 'v'], eq: '\\tfrac12\\,r^2\\,\\dot\\theta=\\text{constant}' },
      { title: 'Too fast to come back', say: 'Launch at 1.45 times the circular speed and the curve never closes. The eccentricity is {e:3}. Anything above one is a farewell.', set: { v: 1.45 }, reset: true, cam: { az: 25, el: 40, dist: 1.3, push: 1.9, turn: 1 }, show: ['e', 'T'], holds: r => r.e > 1 && r.a === 'unbound' },
    ],
    yours: { text: 'Find the lowest launch speed at which the planet still escapes. Theory says the square root of two, 1.414.', keys: ['v'], set: { v: 1.3 } },
    deep: `Newton showed in 1687 that one law, a pull that weakens with the square of the distance, gives exactly four kinds of path: a circle, an ellipse, a parabola and a hyperbola. They are the curves you get by slicing a cone.

Which one you get depends only on the energy. Per kilogram of planet it is

$$\\varepsilon=\\frac{v^2}{2}-\\frac{GM}{r}$$

If $\\varepsilon$ is negative the planet is bound and the path is an ellipse with half-width $a=-GM/2\\varepsilon$. If it is zero or positive, the planet leaves. That is why escape speed is $\\sqrt2$ times the circular speed at the same distance, whatever the planet weighs.

The second quantity that never changes is angular momentum. It keeps the path in one plane, and it is the reason for Kepler's equal areas: when $r$ shrinks, the angle must sweep faster.

Real orbits are nearly, but not exactly, ellipses. Other planets tug, stars are slightly flattened, and close to a heavy mass Newton's law itself needs Einstein's correction. Mercury's ellipse turns by 43 seconds of arc per century more than Newton allows, and that small number was the first evidence for general relativity.`,
    ask: { q: 'A planet on an ellipse passes its closest point to the star. What is true at that moment?', a: ['The pull of the star is weakest there', 'It is moving faster than anywhere else on its orbit', 'It is moving at exactly the speed for a circle', 'It has the least energy of the whole orbit'], right: 1, why: 'Angular momentum is conserved, so the smaller the distance, the greater the sideways speed. The total energy is the same everywhere on the orbit.' },
    src: [{ text: 'NASA Earth Observatory, Planetary motion: the history of an idea that launched the Scientific Revolution', url: 'https://earthobservatory.nasa.gov/features/OrbitsHistory' }, { text: 'Will 2014, The confrontation between general relativity and experiment, Living Reviews in Relativity 17, 4 (Mercury’s perihelion)', url: 'https://doi.org/10.12942/lrr-2014-4' }], also: ['falling-round-earth', 'three-bodies'] },
  { id: 'wing-stalls', lab: 'windtunnel', title: 'When a wing lets go', level: 2, line: 'Tilt a wing too far and the air can no longer follow it.', preset: 'wing-at-8',
    set: { shape: '0012', alpha: 5, c: 60, re: 3000, show: 'vort' },
    shots: [
      { title: 'Air that follows', say: 'A wing in a wind tunnel, seen from the side. At five degrees the streams of smoke hug both surfaces and leave smoothly at the back edge.', skip: 6, cam: { az: -14, el: 8, dist: 1, turn: 0.7 }, show: ['cl', 'cd'] },
      { title: 'The thin layer', say: 'Right at the surface the air hardly moves, because it sticks. This slow layer has to travel towards rising pressure at the rear. Push it too hard and it stops.', cam: { at: [-0.7, 0.15, 0.3], az: -30, el: 14, dist: 0.36, turn: 1.4 } },
      { title: 'Raising the nose', say: 'Now the nose goes up, slowly, to twenty-four degrees. Watch the upper surface: the flow lifts away from the wing, and the space it leaves fills with whirls.', ramp: { alpha: [5, 24] }, cam: { az: -8, el: 6, dist: 0.72, turn: 0.5 }, show: ['cl', 'cd'], secs: 18 },
      { title: 'Stall', say: 'This is a stall. The wing sheds one large whirl after another, drag has jumped to {cd:2}, and the lift shakes instead of holding steady.', cam: { at: [0.6, 0.1, 0.2], az: 24, el: 10, dist: 0.62, turn: -1.2 }, show: ['cl', 'cd', 'ld'], chart: 'c', holds: r => r.cd > 0.45 },
    ],
    yours: { text: 'Lower the nose again and see how long the flow needs to settle. A pilot recovers from a stall the same way.', keys: ['alpha', 'show'] },
    deep: 'x', ask: { q: 'x', a: ['a', 'b', 'c'], right: 0, why: '' }, src: [{ text: 'x' }] },
] satisfies Topic[]
