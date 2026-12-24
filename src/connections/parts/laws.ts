import * as K from '../constants'
import type { Connection } from '../types'
export default [
  {
    id: 'apple-and-moon', theme: 'laws', title: 'The apple and the Moon', level: 1,
    line: 'Newton’s boldest thought: the Moon falls just like an apple. It only keeps missing the Earth.',
    thread: 'Falling and circling are one and the same motion. The difference is only how fast you go sideways.',
    acts: [
      { lab: 'projectile', set: { ball: 'baseball', v: 20, a: 30, h: 1.5, world: 'earth', drag: false, wind: 0, keep: true }, here: 'Everything you throw falls, and the ground is always there.', shots: [
        { title: 'A throw', say: 'Throw an apple. It flies {R:2} metres and hits the ground. In the first second it has fallen almost five metres below the straight line it was thrown along.', reset: true, cam: { az: -12, el: 12, dist: 1.1, turn: 1.5 }, show: ['R', 'tf'], holds: r => Math.abs(+r.R - +r.R0) < 1 && +r.R > 30 },
        { title: 'Faster, farther', say: 'Throw harder and it falls just as quickly, but further away: {R:3} metres now, if there were no air. The falling stays the same. Only the way across it grows.', set: { v: 45 }, reset: true, cam: { az: -25, el: 12, dist: 1, turn: 1.5 }, show: ['R', 'tf'], holds: r => +r.R > 170 },
      ] },
      { lab: 'orbits', set: { body: 'earth', h: 400, v: 0.7, gamma: 0, inc: 0, j2: false, warp: '600', dv: 100 }, here: 'With enough speed the ground curves away as quickly as you fall.', over: 'Newton asked: what if I throw so hard that the curve of the Earth begins to matter?', shots: [
        { title: 'Newton’s cannon', say: 'From high above the air, a ball is fired sideways. It falls, but the Earth is round and the ground drops away under it. Still too slow: it comes down about 2,200 kilometres away.', reset: true, skip: 1, cam: { az: 19, el: 24, dist: 0.8, turn: 2 }, show: ['state', 'v'], holds: r => r.state !== 'escaping' && +r.ecc > 0.4 },
        { title: 'Falling for ever', say: 'At {v:3} kilometres per second the ball falls exactly as fast as the ground curves away. It falls all the time and never arrives. That is all an orbit is.', set: { v: 1 }, reset: true, skip: 0.6, cam: { az: 30, el: 28, dist: 0.75, turn: 2 }, show: ['v', 'T'], holds: r => r.state === 'in orbit' && Math.abs(+r.v - 7.67) < 0.05 },
      ] },
      { lab: 'gravity', set: { setup: 'orbit', third: false, m1: 1, m2: 0.0123, d: 1, v: 1, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 }, here: 'The Moon falls a little more than a millimetre each second.', over: 'And now the same thing sixty times further out.', shots: [
        { title: 'The Moon falls too', say: 'The Moon is 60 times further from the centre of the Earth than you are. In one second it falls only 1.36 millimetres towards us. That is 3,600 times less than the apple, and 3,600 is 60 times 60.', cam: { at: 'Body B', az: 40, el: 28, dist: 0.5, turn: 3 }, show: ['e'], holds: r => +r.e < 0.02 },
        { title: 'One law', say: 'So the pull gets weaker with the square of the distance, and the apple and the Moon obey the same rule. Until then most people had believed that the sky had laws of its own.', cam: { az: 20, el: 34, dist: 1.05, turn: 2 }, holds: r => Math.abs(+r.r - 1) < 0.02 },
      ] },
    ],
    yours: { text: 'Change the sideways speed. When does the circle become long, and when does the body leave for ever?', keys: ['v', 'm2'] },
    deep: `Newton could do this sum with a pencil. At the surface of the Earth a body falls 4.9 metres in the first second. The Moon needs 27.3 days for one round at a distance of 384,000 kilometres. From this it follows how far it leaves the straight line in one second: 1.36 millimetres.

Divide the two and you get about 3,600. The Moon is 60 times as far from the centre of the Earth as the apple, and 60 times 60 is 3,600. So gravity weakens with the square of the distance:

$$F = G\\,\\frac{m_1 m_2}{r^2}$$

The idea was enormous. For almost two thousand years people had thought that things on Earth fall and things in the sky circle, by nature. Newton’s book of 1687 used one law for both, and with it he could explain the tides, the paths of comets and the shape of the Earth.

In our model the smaller body has the mass of the Moon compared with the larger one, but the distance is not that of the real Moon. The shape of the motion is the same.`,
    ask: { q: 'Why does the Moon not hit the Earth although it falls?', a: ['There is no gravity out there', 'It moves sideways so fast that it always misses', 'The Sun holds it back'], right: 1, why: 'Without its sideways speed the Moon would fall down in about five days. With it, the path just bends around the Earth.' },
    src: ['planets', 'feynman', 'phys1'],
    sums: [['60 times further', K.moon.d / K.earth.R], ['1.36 millimetres', ((2 * Math.PI ** 2 * K.moon.d) / (27.3217 * 86400) ** 2) * 1e3], ['about 2,200 kilometres', (Math.acos((1 - (0.49 * 6771) / 6371) / 0.51) * 6371)], ['3,600 times less', (K.moon.d / K.earth.R) ** 2], ['and 3,600', 60 ** 2], ['is 60 times', K.moon.d / K.earth.R], ['times 60.', K.moon.d / K.earth.R], ['sixty times further', K.moon.d / K.earth.R], ['4.9 metres', K.g / 2], ['27.3 days', 'planets'], ['384,000 kilometres', K.moon.d / 1e3], ['about 3,600', K.g / ((K.G * K.earth.M) / K.moon.d ** 2)], ['The Moon is 60 times as far', K.moon.d / K.earth.R], ['and 60 times', K.moon.d / K.earth.R], ['times 60 is', K.moon.d / K.earth.R], ['is 3,600', 60 ** 2], ['two thousand years', 'feynman'], ['1687', 'phys1']],
    also: ['falling-round-earth', 'orbits-are-ellipses'],
  },
  {
    id: 'twice-as-far', theme: 'laws', title: 'Twice as far, a quarter as strong', level: 1,
    line: 'Electric charges, starlight and gravity all fade in the same way, and the reason is simply the space around them.',
    thread: 'What spreads evenly from a point has to cover a surface that grows with the square of the distance.',
    acts: [
      { lab: 'charges', set: { set: 'single', q: 1, lines: 40, surf: false, flow: true, test: false, damp: 0.4 }, here: 'Field lines spread and never end.', shots: [
        { title: 'Lines from one charge', say: 'A single charge. Its lines run out evenly on all sides and never stop. Close by they are crowded, and there the pull is strong. Far out they are thin.', reset: true, cam: { az: 19, el: 30, dist: 0.9, turn: 3 }, show: ['net'], holds: r => +r.net === 1 },
        { title: 'Count the lines', say: 'Imagine a ball around the charge, and then one twice as wide. The same lines go through both. But the larger ball has four times the skin. So each piece of it gets a quarter.', cam: { az: 40, el: 24, dist: 0.6, turn: 3 }, holds: r => +r.net === 1 && r.V === 'infinite' },
      ] },
      { lab: 'stars', set: { dist: 3260, naked: false, mass: 1, radii: true, names: true, real: true }, here: 'Light thins out, so most stars are invisible to us.', over: 'Light spreads out just like those lines. That is why most stars look so faint.', shots: [
        { title: 'All of these shine', say: 'Here are {n} stars, sorted by colour and true brightness. Every one of them shines all the time. But their light has to cover larger and larger spheres on its way.', cam: { az: 9, el: 7, dist: 1, turn: 1.5 }, show: ['n'], holds: r => +r.n > 2e4 },
        { title: 'What is left for your eyes', say: 'Seen from here, only {n} of them are still bright enough for the naked eye. The Sun, moved ten light-years away, would be an ordinary little star.', set: { naked: true }, cam: { az: 4, el: 6, dist: 0.9, turn: 1 }, show: ['n', 'L'], holds: r => +r.n < 12e3 },
      ] },
      { lab: 'field', set: { view: 'reach', free: true, r: 2, gev: 0.1396 }, here: 'The rule holds only if the carrier of the force weighs nothing.', over: 'Is there a force that does not follow the rule? Yes, and it is inside you.', shots: [
        { title: 'Carriers without weight', say: 'Think of a force as something passed from one thing to another. If the carrier weighs nothing, like light, it can go any distance. Then the force only thins out and never ends.', cam: { turn: 1 }, show: ['weak'], holds: r => Math.abs(+r.weak - 100) < 0.01 },
        { title: 'Carriers with weight', say: 'If the carrier has mass, it does not get far. Here the force between protons and neutrons: at this distance only {weak:2} percent is left of what plain thinning would allow. That is why nuclei are so small.', set: { free: false, r: 5 }, cam: { at: 'Visitor', az: 30, el: 18, dist: 2 }, show: ['reach', 'weak'], chart: 'reach', holds: r => +r.weak < 20 && +r.reach > 1.3 && +r.reach < 1.5 },
      ] },
    ],
    yours: { text: 'Change the mass of the carrier and the distance. How heavy may it be if the force has to fill a nucleus?', keys: ['gev', 'r', 'free'] },
    deep: `The surface of a ball is $4\\pi r^2$. If the distance $r$ doubles, the surface becomes four times as large. Anything that spreads evenly and is not lost on the way must therefore weaken by the same factor. No other physics is needed, only the fact that space has three dimensions. In a flat world with two dimensions, forces would weaken only with the distance itself.

This is why such different things share one law: the pull between charges, the pull of gravity, the brightness of stars, the strength of a sound in the open air.

For electric forces the rule has been tested with great care, because a deviation would mean that light has a mass. None has been found. In the laboratory the exponent is 2 to one part in $10^{16}$.

Inside the nucleus it is different. In 1935 Hideki Yukawa argued that the force between protons and neutrons must have heavy carriers, because it reaches so short a way. Twelve years later the particle was found: the pion.`,
    ask: { q: 'A lamp is moved from one metre to three metres away. How much of its light reaches your book?', a: ['A third', 'A sixth', 'A ninth'], right: 2, why: 'At three times the distance the light covers a surface nine times as large.' },
    src: ['coulombtest', 'feynman', 'astro', 'yukawa', 'pion', 'pdg'],
    sums: [['10¹⁶', 'coulombtest'], ['1935', 'yukawa']],
    also: ['read-electric-field', 'reach-of-a-force'],
  },
  {
    id: 'atom-is-a-drum', theme: 'laws', title: 'An atom is a small drum', level: 2,
    line: 'The same rule that gives a guitar string its notes gives every atom its size and its colours.',
    thread: 'A wave that is shut in can only swing in whole patterns. That turns something smooth into something you can count.',
    acts: [
      { lab: 'drum', set: { kind: 'string', how: 'one', m: 0, n: 1, at: 0.2, f0: 110, sand: false, slow: 100, fade: false }, here: 'The ends are fixed, so only whole loops fit.', shots: [
        { title: 'One loop', say: 'A string, held at both ends. Its lowest note is one single loop: {f:3} swings each second. Lower is impossible, because half a loop would not fit between the ends.', reset: true, cam: { az: 14, el: 14, dist: 1, turn: 1.5 }, show: ['f'], holds: r => Math.abs(+r.f - 110) < 0.5 },
        { title: 'Three loops', say: 'Two loops fit, or three, but never two and a half. Three loops swing {f:3} times a second. So the string has a ladder of notes. Nobody cut it into steps. The steps come from the two fixed ends.', set: { n: 3 }, reset: true, cam: { az: 0, el: 10, dist: 0.95, turn: 1.5 }, holds: r => +r.ratio === 3 && Math.abs(+r.f - 330) < 1 },
      ] },
      { lab: 'well', set: { view: 'level', shape: 'box', w: 1, n: 1 }, here: 'An electron between two walls has steps of energy.', over: 'An electron is a wave too. Shut one between two walls, a billionth of a metre apart.', shots: [
        { title: 'The electron’s lowest note', say: 'One loop again. This is the lowest energy the electron can have here: {E:3} electronvolts. It cannot be zero. A wave that is shut in is never quite still.', cam: { turn: 1 }, show: ['E'], holds: r => Math.abs(+r.E - 0.376) < 0.003 },
        { title: 'A ladder of energies', say: 'Four loops: {E:3} electronvolts, sixteen times as much. Between the steps there is nothing. This is what the word quantum first meant.', set: { n: 4 }, cam: { at: 'Level', az: 25, el: 14, dist: 1.7 }, show: ['E', 'step'], chart: 'E', holds: r => Math.abs(+r.E / 0.376 - 16) < 0.1 },
      ] },
      { lab: 'atom', set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: true, axes: false }, here: 'The nucleus does the holding, and the patterns become clouds.', over: 'Now let a nucleus do the holding instead of walls. The wave can swing in three directions.', shots: [
        { title: 'The smallest pattern', say: 'Hydrogen. The electron’s wave is held by the pull of the nucleus, and this is its lowest pattern. That is why atoms have a size: a smaller cloud would cost more energy.', cam: { az: 25, el: 16, dist: 1.05, turn: 3 }, show: ['name', 'r', 'E'], holds: r => +r.rn === 0 && +r.an === 0 },
        { title: 'A higher note', say: 'And one with more loops: {rn} empty shells inside a larger cloud. When the electron falls back to a lower pattern, the atom gives off light of one exact wavelength. That is the sound of this drum.', set: { n: 4, l: 1, m: 0 }, cam: { az: 40, el: 20, dist: 0.95, turn: 4 }, show: ['name', 'rn', 'an', 'w'], holds: r => +r.rn === 2 && +r.an === 1 },
      ] },
    ],
    yours: { text: 'Choose a pattern yourself. How do the numbers n and l change the count of gaps?', keys: ['n', 'l', 'm', 'cut'] },
    deep: `A string of length $L$ can carry waves for which a whole number of half waves fits: $\\lambda = 2L/n$. Louis de Broglie suggested in 1924 that every particle has a wavelength $h/p$. Put the two together and an electron between two walls can have only these energies:

$$E_n = \\frac{n^2 h^2}{8 m L^2}$$

The whole numbers $n$ are not put in by hand. They count loops.

In an atom there are no walls. The electric pull gets weaker outwards, so the wave has more room at higher energy, and the steps lie closer and closer together instead of growing apart. The patterns are three-dimensional and need three counting numbers instead of one. The idea is the same.

There is a difference to a real drum, and it matters. On a drum the skin moves up and down. In the atom nothing visible swings. The height of the wave tells how likely it is to find the electron at that place. What exactly this wave is, physicists still discuss. That its patterns give the right colours has been checked to many decimal places.`,
    ask: { q: 'Why can an electron in an atom not have just any energy?', a: ['Someone would have to push it', 'Only waves with whole patterns fit', 'Electrons are too heavy for small steps'], right: 1, why: 'A wave that is held in place must fit. Each allowed pattern has its own energy, and there is none between them.' },
    src: ['schrodinger', 'debroglie', 'feynman', 'codata'],
    sums: [['sixteen times as much', 4 ** 2], ['a billionth of a metre', 1e-9], ['1924', 'debroglie']],
    also: ['string-sounds', 'steps-of-energy', 'atom-looks-like'],
  },
  {
    id: 'stripes-come-back', theme: 'laws', title: 'The stripes that keep coming back', level: 2,
    line: 'Water waves, single electrons and X-rays in a crystal draw the same stripes. Whoever sees them has found a wave.',
    thread: 'Where two waves arrive in step they add up, where they arrive out of step they cancel.',
    acts: [
      { lab: 'waves', set: { scene: 'double', lambda: 14, w: 12, d: 46, src: 'plane', n: 1.5, show: 'field', relief: 0.35 }, here: 'Two openings, and the waves from both overlap.', shots: [
        { title: 'Two openings', say: 'Waves run against a wall with two gaps. Behind each gap a new ring of waves begins. Where the rings meet, crest on crest makes a higher crest, and crest on trough makes nothing.', reset: true, skip: 4, cam: { az: 0, el: 58, dist: 0.9, turn: 1 }, show: ['th'], holds: r => +r.th > 15 && +r.th < 20 },
        { title: 'Stripes', say: 'Watch the average: bright and dark stripes on the far side. Their distance gives away the length of the waves. In 1804 Thomas Young used such stripes to show that light is a wave.', set: { show: 'mean' }, skip: 6, cam: { az: 20, el: 46, dist: 0.85, turn: 1.5 }, show: ['dy'], chart: 'screen', holds: r => +r.ste > 100 },
      ] },
      { lab: 'dots', set: { what: 'electron', rate: 12, slits: 'both', know: 0, d: 1 }, here: 'Electrons arrive one by one and still draw stripes.', over: 'Now with things that nobody would call a wave: electrons, sent one at a time.', shots: [
        { title: 'One after the other', say: 'Each electron makes a single dot. The dots seem to fall anywhere. Nothing here looks like a wave.', reset: true, cam: { at: 'Slits', az: 30, el: 16, dist: 1.6 }, show: ['n'], holds: r => +r.n > 3 },
        { title: 'And there they are', say: 'After {n} dots you see stripes. Each electron went its way alone, so its wave must have passed through both gaps. Yet it arrives in one place, like a grain.', set: { rate: 1200 }, reset: true, skip: 3, cam: { az: 65, el: 14, dist: 0.95 }, show: ['n', 'mid', 'dark'], chart: 'hist', holds: r => +r.n > 3e3 && +r.dark < +r.mid / 8 },
      ] },
      { lab: 'crystal', set: { c: 'copper', n: 3, size: 0.3, cell: true, plane: '1 1 1', beam: true, theta: 12 }, here: 'Layers of atoms take the place of the gaps.', over: 'Turn it round. If you know the waves, the stripes tell you where the gaps are, even if nobody can see them.', shots: [
        { title: 'Atoms as gaps', say: 'X-rays are light with very short waves. In this copper crystal every layer of atoms throws back a little of it. At most angles the echoes cancel each other.', cam: { az: 10, el: 10, dist: 1, turn: 1.5 }, show: ['gap'], chart: 'xrd', holds: (r, p) => p.beam === true && Math.abs(+r.gap - 2.087) < 0.01 },
        { title: 'All in step', say: 'Tilt it. At one exact angle all echoes are in step, and a bright beam comes back. From such angles people worked out where the atoms sit, in salt, in steel and in DNA.', ramp: { theta: [12, 21.65] }, cam: { az: 0, el: 8, dist: 0.9, turn: 1 }, chart: 'xrd', secs: 13, holds: (r, p) => Math.abs(+p.theta - 21.65) < 0.1 },
      ] },
    ],
    yours: { text: 'Choose another crystal and other layers, and look for the angle at which they shine.', keys: ['plane', 'theta', 'c'] },
    deep: `All three pictures follow from one short rule. Two waves arrive in step when their paths differ by a whole number of wavelengths:

$$d \\sin\\theta = n\\lambda$$

Here $d$ is the distance between the gaps. For layers in a crystal the way in and the way out both count, and the rule becomes $2d\\sin\\theta = n\\lambda$, found by William Lawrence Bragg in 1912.

The rule works in both directions. If you know $d$, you can measure the wavelength of light, of electrons, of neutrons, even of large molecules. If you know the wavelength, you can measure distances between atoms. Almost everything we know about the shape of proteins, medicines and minerals was first read from such patterns.

The electron adds something new. In the experiment by Akira Tonomura and colleagues in 1989 there was hardly ever more than one electron on the way at a time. The stripes appeared all the same. What interferes is not one electron with another. It is the possible ways of a single one.`,
    ask: { q: 'What happens where a crest meets a trough of the same height?', a: ['The wave gets twice as high', 'The two cancel', 'They bounce off each other'], right: 1, why: 'At each point the heights simply add up. Plus one and minus one make zero, and a dark stripe appears.' },
    src: ['young', 'tonomura', 'bragg', 'feynman'],
    sums: [['1804', 'young'], ['1912', 'bragg'], ['1989', 'tonomura']],
    also: ['light-two-slits', 'dot-by-dot', 'atoms-with-x-rays'],
  },
  {
    id: 'skater-and-dead-star', theme: 'laws', title: 'The skater and the dead star', level: 1,
    line: 'Pull your arms in and you spin faster. A dying star does the same and ends up turning many times a second.',
    thread: 'Turning cannot get lost. If the turning thing gets smaller, it has to turn faster.',
    acts: [
      { lab: 'spin', set: { body: 'skater', arms: 0.8, spin: 1, kick: 0, L: true }, here: 'Weights far out turn slowly, weights close in turn fast.', shots: [
        { title: 'Arms out', say: 'Two weights on a turning rod, like a skater with outstretched arms. The long arrow shows the turning motion as a whole. Physicists call it angular momentum.', reset: true, cam: { az: 27, el: 16, dist: 1, turn: 1 }, show: ['rate', 'Lz'], tags: [['Angular momentum', 'Angular momentum']], holds: r => Math.abs(+r.rate - 1) < 0.01 },
        { title: 'Arms in', say: 'Pull the weights in. No one pushes, and yet it now turns {rate:2} times a second instead of once. The arrow has not changed. Less width, more speed: the product stays the same.', ramp: { arms: [0.8, 0.25] }, cam: { az: 40, el: 14, dist: 0.9, turn: 1 }, show: ['rate', 'Lz'], chart: 'rate', secs: 11, holds: r => +r.rate > 7 && Math.abs(+r.Lz - 16.46) < 0.05 },
      ] },
      { lab: 'gravity', set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 0.7, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 }, here: 'A comet speeds up when it comes close to the Sun.', over: 'The same happens where nothing touches anything: in an orbit.', shots: [
        { title: 'Fast when close', say: 'This body runs around its sun on a long path. Close in, it races. Far out, it crawls. In 1609 Johannes Kepler read this from the planets, long before anyone knew the reason.', reset: true, cam: { az: 0, el: 62, dist: 0.92, turn: 0.6 }, show: ['r', 'v'], chart: 'sep', holds: r => +r.e > 0.45 && +r.e < 0.56 },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 12, f: 0.755, orb: false }, here: 'The core of a star shrinks several hundred times and keeps its turning.', over: 'Now take something far heavier than a skater: the core of a star.', shots: [
        { title: 'The core gives way', say: 'A star of {p.m} Suns has used up its fuel. Its core, about as wide as the Earth and turning slowly, loses its hold and falls in within a second.', play: false, cam: { az: 45, el: 14, dist: 0.7, turn: 3 }, show: ['st'], holds: (r, p) => +p.m === 12 && +r.R > 100 },
        { title: 'What is left', say: 'A ball of neutrons with a radius of {R}. It keeps the turning motion of the core. Newborn ones can turn dozens of times a second, and we see their beams flash like a lighthouse.', set: { f: 1 }, play: false, cam: { az: 50, el: 18, dist: 0.3, turn: 6 }, show: ['st', 'R'], holds: r => /[Nn]eutron/.test(String(r.st)) },
      ] },
    ],
    yours: { text: 'Choose the mass of the star. Which stars leave a white dwarf, a neutron star, a black hole?', keys: ['m', 'f'] },
    deep: `For something that turns, two things count: how fast it turns, and how far its mass is from the axis. Distance counts more, because it enters as a square. The product is called angular momentum. If nothing twists the body from outside, it stays the same:

$$L = I\\omega = \\text{constant}$$

A skater who brings the arms in makes $I$ smaller, so the turning rate $\\omega$ has to rise. The energy rises too. It comes from the muscles, which have to pull the arms in against the outward tug.

The core of a heavy star shrinks from the size of a planet to a ball about 24 kilometres wide. If the width shrinks by a factor of 500, the turning rate grows up to 250,000 times. In reality some of it is passed on to the outer layers, so newborn neutron stars are not quite that fast.

The young pulsar in the Crab Nebula turns 30 times each second. The fastest one known does more than 700 turns, but it was spun up later by gas from a neighbour star. Jocelyn Bell found the first pulsar in 1967.`,
    ask: { q: 'A skater pulls the arms in. Where does the extra energy come from?', a: ['From the ice', 'From the muscles that pull the arms in', 'Energy appears from nothing'], right: 1, why: 'Pulling the arms inwards takes work against the outward tug. This work becomes energy of motion.' },
    src: ['feynman', 'astro', 'phys1', 'pulsar', 'fastpulsar'],
    sums: [['1609', 'astro'], ['several hundred times', (2 * K.earth.R) / 24e3], ['about 24 kilometres', 'astro'], ['a factor of 500', (2 * K.earth.R) / 24e3], ['250,000 times', 500 ** 2], ['30 times each second', 'astro'], ['more than 700 turns', 'fastpulsar'], ['1967', 'pulsar']],
    also: ['top-stays-up', 'how-a-star-explodes'],
  },
  {
    id: 'sun-through-the-wall', theme: 'laws', title: 'The Sun shines through a wall', level: 2,
    line: 'By the old laws the Sun would be too cold to burn hydrogen. It lives on a trick that only small particles know.',
    thread: 'A wave does not stop at a wall at once. A little of it reaches the other side, and sometimes the particle is there.',
    acts: [
      { lab: 'quantum', set: { scene: 'wall', E: 0.3, V: 0.45, a: 0.75, s: 4, show: 'prob', h: 1.1 }, here: 'A small part of an electron wave comes out behind the wall.', shots: [
        { title: 'Too little energy', say: 'An electron runs against a wall. It has only two thirds of the energy it would need to get over it. A ball would simply roll back.', reset: true, speed: 0.3, cam: { az: 17, el: 30, dist: 1, turn: 1.5 }, show: ['v'], holds: (r, p) => +p.E < +p.V },
        { title: 'And yet', say: 'Most of the wave turns back, but {T:2} percent has come through. So the electron will sometimes be found on the other side. This is called tunnelling.', speed: 0.3, skip: 2, cam: { az: -20, el: 32, dist: 0.9, turn: 1.5 }, show: ['T'], chart: 'T', holds: r => +r.T > 2 && +r.T < 60 },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'u238', up: 'deep', stable: true, pace: 0.25 }, here: 'Uranium waits billions of years for a piece to slip out.', over: 'The same trick, a hundred thousand times smaller: how something gets out of a nucleus.', shots: [
        { title: 'The long wait', say: 'Uranium: a small lump of four particles rattles against the wall of the nucleus from inside. After {hl}, half of all uranium nuclei have let one through.', reset: true, play: false, cam: { at: 'Uranium-238', az: 60, el: 40, dist: 0.55, turn: 3 }, show: ['now', 'hl', 'how'], holds: r => r.now === 'U-238' && /billion/.test(String(r.hl)) },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'Protons slip through the wall between them, very rarely.', over: 'And the other way round: how something gets in. Let us go to the centre of the Sun.', shots: [
        { title: 'Too cold to burn', say: 'Protons repel each other. To push two of them together by force, the Sun would have to be hundreds of times hotter than it is. By the old laws its hydrogen could not burn.', play: false, cam: { az: 14, el: 22, dist: 1, turn: 3 }, show: ['st', 'T'], holds: r => r.st === 'Main sequence' },
        { title: 'A lucky slip', say: 'But protons are waves too, and now and then two of them slip through. For a single proton it takes billions of years on average. That is why the Sun burns slowly and lasts {life}.', play: false, cam: { az: 40, el: 16, dist: 0.7, turn: 3 }, show: ['L', 'life'], holds: r => /billion/.test(String(r.life)) && Math.abs(+r.L - 1) < 0.1 },
      ] },
    ],
    yours: { text: 'Take heavier stars. They are hotter inside, and slipping through is easier. What does that do to their lives?', keys: ['m', 'f'] },
    deep: `In the centre of the Sun it is about 15.7 million degrees. That sounds like a lot. But to bring two protons so close that the strong force can grab them, they need several hundred thousand electronvolts, and at this temperature a typical proton has only about two thousand.

In 1928 George Gamow found the way out while thinking about the opposite problem, how alpha particles leave a nucleus. A wave does not end at a barrier. Inside it the wave becomes weaker with every bit of way, and on the other side something is left. How much depends extremely strongly on the thickness of the wall. That is why some nuclei live for a fraction of a second and others for billions of years, although the wall differs only a little.

In the Sun a second rare event is needed: one of the two protons must turn into a neutron just at that moment. Together this makes fusion so slow that a cubic metre of the Sun’s centre gives off less heat than a compost heap of the same size gives off at its best. The Sun is bright because it is large.

Tunnelling also works for us. A scanning tunnelling microscope feels single atoms with it.`,
    ask: { q: 'What would happen if protons could not tunnel?', a: ['The Sun would explode', 'Its hydrogen would hardly burn', 'Nothing would change'], right: 1, why: 'At the temperature inside the Sun almost no proton has enough energy to get over the wall. The Sun would have used up its heat long ago. Without tunnelling there would be practically no fusion.' },
    src: ['gamow', 'astro', 'stm', 'phys3', 'nubase'],
    sums: [['only two thirds', 0.3 / 0.45], ['a hundred thousand times smaller', 'phys3'], ['hundreds of times hotter', (1.44 / 1.7) * 1e6 / (1.5 * (K.kB / K.e) * 15.7e6)], ['billions of years', 'astro'], ['15.7 million degrees', 'astro'], ['several hundred thousand electronvolts', (1.44 / 1.7) * 1e6], ['about two thousand', 1.5 * (K.kB / K.e) * 15.7e6], ['1928', 'gamow']],
    also: ['through-a-wall', 'uranium-to-lead'],
  },
  {
    id: 'one-seat-each', theme: 'laws', title: 'The rule that holds up stars', level: 2,
    line: 'No two electrons may sit in the same seat. This builds the elements and keeps dead stars from falling in.',
    thread: 'Electrons cannot all crowd at the bottom. Each new one has to go higher, and so matter takes up room.',
    acts: [
      { lab: 'crowds', set: { kind: 'fermions', N: 35, T: 3 }, here: 'Electrons fill the seats from the bottom, one each.', shots: [
        { title: 'Seats of energy', say: 'Every place is a possible state for an electron, and the shelves are energies. It is still warm, so the electrons jump about. But look: {most} is the most you will ever find in one place.', reset: true, cam: { turn: 1.5 }, show: ['most', 'top'], holds: r => +r.most === 1 },
        { title: 'Cold, but not at rest', say: 'Cool them down. Each would like the lowest seat, but it is taken. So they fill up the shelves from below, and the last ones stay high up even in the deepest cold.', ramp: { T: [3, 0.05] }, cam: { az: 25, el: 16, dist: 1 }, show: ['E', 'top', 'most'], secs: 12, holds: r => +r.most === 1 && +r.E > 2 },
      ] },
      { lab: 'atom', set: { mode: 'element', el: 11, cut: true, count: 60000 }, here: 'Shells fill up one after another, and chemistry begins.', over: 'Those shelves exist in every atom. Let us fill one up.', shots: [
        { title: 'Sodium', say: 'Eleven electrons. Two fill the first shell, eight the next, and one is left over far outside. It is easy to lose, and that is why sodium reacts so fiercely.', cam: { az: 20, el: 20, dist: 0.5, turn: 3 }, holds: (r, p) => +p.el === 11 },
        { title: 'Neon', say: 'One electron less, and the shell is exactly full. Neon has nothing to give and wants nothing. The whole periodic table is this one rule, applied again and again.', set: { el: 10 }, cam: { az: 50, el: 14, dist: 0.7, turn: 3 }, holds: (r, p) => +p.el === 10 },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 1, orb: false }, here: 'A dead star leans on its electrons.', over: 'And what if you press very hard, with the weight of a whole star?', shots: [
        { title: 'A star without fire', say: 'This is what will be left of the Sun: {st}. No fire holds it up any more. Its electrons are squeezed together, and they cannot sit any lower. That alone stops the fall.', play: false, cam: { az: 50, el: 18, dist: 0.3, turn: 4 }, show: ['st', 'R', 'T'], holds: r => /[Dd]warf/.test(String(r.st)) },
        { title: 'The limit', say: 'It can go wrong. Above 1.4 Suns of dead core even the electrons give in. Neutrons follow the same rule and also push each other apart. They stop the fall once more, or nothing does.', set: { m: 12 }, play: false, cam: { az: 20, el: 14, dist: 0.3, turn: 4 }, show: ['st', 'R'], holds: r => /[Nn]eutron/.test(String(r.st)) },
      ] },
    ],
    yours: { text: 'Look at the last stage of stars of different mass. What is left, and how large is it?', keys: ['m', 'f'] },
    deep: `Wolfgang Pauli stated the rule in 1925: no two electrons can be in the same state. A state is described by its pattern in space and by one of two directions of the electron’s spin, so each pattern has room for two.

Without the rule all electrons of an atom would sit in the lowest pattern. All elements would behave much alike, atoms would be tiny, and there would be no chemistry worth the name. With the rule the elements form rows of 2, 8, 8, 18 and so on, and each new row starts the game again.

In a white dwarf the electrons no longer belong to single atoms. If the star shrinks, each electron has less room, and in less room its lowest state has more energy. This makes a pressure that does not need any heat. A white dwarf can therefore cool for ever without collapsing.

Subrahmanyan Chandrasekhar calculated in 1931 that this works only up to a limit, today put at about 1.4 times the mass of the Sun. Above it the electrons become so fast that their pressure can no longer keep up with gravity.`,
    ask: { q: 'What holds a white dwarf up?', a: ['The heat of its nuclear fire', 'Electrons that cannot share a state', 'Its fast rotation'], right: 1, why: 'The fire is out. The pressure comes from electrons that would have to move to higher energies if the star shrank any further.' },
    src: ['pauli', 'chandra', 'astro', 'chem'],
    sums: [['1.4 Suns', 'astro'], ['1925', 'pauli'], ['18 and so on', 'chem'], ['1931', 'chandra'], ['1.4 times', 'astro']],
    also: ['never-two-alike', 'life-of-the-sun'],
  },
  {
    id: 'cheapest-path', theme: 'laws', title: 'Nature takes the best way', level: 3,
    line: 'A ball, a ray of light and starlight near the Sun: each follows a way that can be found by comparing all ways.',
    thread: 'Of all ways from here to there, nature takes the one whose price does not change if you shift it a little.',
    acts: [
      { lab: 'paths', set: { view: 'throw', b: 0.7, w: 0 }, here: 'A ball takes the way with the smallest action.', shots: [
        { title: 'A wrong way', say: 'A ball is thrown and caught. This way in between is wrong, but why? Give every way a price, made of its speed and its height. The price is called action. This one is {more:2} too dear.', cam: { turn: 0.6 }, show: ['S', 'S0'], holds: r => +r.more > 0.5 },
        { title: 'The bottom of the bowl', say: 'Bend the way, and the price sinks. At the lowest point the way is exactly the curve a real ball flies. You could find it without knowing anything about forces.', ramp: { b: [0.7, 0] }, cam: { at: 'Bowl', az: 25, el: 30, dist: 1.7 }, show: ['S', 'S0', 'more'], secs: 11, holds: r => Math.abs(+r.more) < 1e-6 },
      ] },
      { lab: 'waves', set: { scene: 'lens', lambda: 12, src: 'plane', n: 1.5, show: 'field', relief: 0.3, w: 12, d: 46 }, here: 'Light takes the way that needs no change in time.', over: 'Light has a price too, and it is simpler: the time it needs.', shots: [
        { title: 'Slower in glass', say: 'In glass light is slower. The middle of the lens is thick, the edge is thin. So the straight way through the middle is short but slow, and the way over the edge is long but quick.', reset: true, skip: 5, cam: { az: 0, el: 56, dist: 0.95, turn: 1 }, show: ['lam'], holds: (r, p) => +p.n === 1.5 && p.scene === 'lens' },
        { title: 'All ways equally fast', say: 'The lens is shaped so that all ways to this one point take the same time. All waves arrive in step, and it becomes bright. That is what a focus is.', set: { show: 'mean' }, skip: 6, cam: { az: 15, el: 40, dist: 0.9, turn: 2 }, chart: 'screen', holds: r => +r.ste > 100 },
      ] },
      { lab: 'curved', set: { view: 'light', b: 12 }, here: 'Near a mass, the straightest way is bent.', over: 'And if there is no glass at all, only empty space next to something as dense as a black hole?', shots: [
        { title: 'The straightest way', say: 'Near a mass clocks run slower and distances are stretched. Light still takes its best way, but in this space the best way is a curve. Here it turns by {turn:2} degrees.', cam: { az: 10, el: 48, dist: 1, turn: 0.8 }, show: ['turn'], chart: 'bend', holds: r => +r.turn > 8 && +r.turn < 20 },
        { title: 'Measured in 1919', say: 'At the edge of the Sun it is only {sun:3} seconds of arc. In 1919 two expeditions photographed stars next to the darkened Sun and found them shifted. Einstein was famous overnight.', cam: { az: 20, el: 34, dist: 1.05, turn: 0.8 }, show: ['sun', 'half'], holds: r => Math.abs(+r.sun - 1.751) < 0.005 },
      ] },
    ],
    yours: { text: 'Let the ray pass closer and closer to the mass. At what distance does it no longer get away?', keys: ['b'] },
    deep: `In the seventeenth century Pierre de Fermat proposed that light takes the quickest way. From this alone follow the laws for mirrors and lenses. A lifeguard who has to reach a swimmer does the same: a longer stretch on the sand, where running is fast, and a shorter one in the water.

For moving bodies the price is the action. At each moment you take the energy of motion minus the energy of height, and add it all up along the way. The true path is the one for which the sum does not change if you shift the path a little. Usually this is the lowest value, but not always, so “best” is a friendly word for it.

How does the ball know? Quantum theory has an answer. A particle explores all ways at once, and each way has an arrow that turns with the action. Where the action hardly changes from way to way, the arrows point in the same direction and add up. Everywhere else they cancel.

Einstein’s theory of gravity uses the same idea once more. Free bodies and light follow the straightest possible lines in curved space and time. Modern physics writes nearly all its laws in this form.`,
    ask: { q: 'Why is the middle of a reading lens thicker than its edge?', a: ['So that it does not break', 'So that the short way through the middle takes as long as the longer way over the edge', 'Because glass flows'], right: 1, why: 'Glass slows light down. More glass in the middle makes up for the shorter way, and everything arrives at the focus in step.' },
    src: ['feynman', 'paths', 'eddington', 'will'],
    sums: [['1919', 'eddington'], ['seventeenth', 'feynman']],
    also: ['nature-picks-a-path', 'lens-gathers-light', 'light-bends'],
  },
  {
    id: 'slow-walk', theme: 'laws', title: 'The slow walk', level: 2,
    line: 'A molecule races faster than a jet plane and still needs hours to cross a room. Light needs ages to leave the Sun.',
    thread: 'Whoever changes direction by chance after each step gets forward only very slowly.',
    acts: [
      { lab: 'gas', set: { gas: 'ar', n: 500, T: 300, x: 1, iso: true, start: 'equil' }, here: 'Fast atoms that keep bumping into each other.', shots: [
        { title: 'Fast', say: 'Atoms of a gas at room temperature. They fly at about {v:2} metres per second, faster than sound in air. Why, then, does the smell of coffee need minutes to reach you?', reset: true, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['v', 'T'], holds: r => +r.v > 380 && +r.v < 480 },
        { title: 'And always in the way', say: 'Because they do not get far. {c} collisions so far, in this tiny box. In air a molecule is knocked off its path billions of times each second. Most of the way it goes back and forth.', skip: 3, cam: { az: 60, el: 8, dist: 0.5, turn: 2 }, show: ['c'], holds: r => +r.c > 100 },
      ] },
      { lab: 'microbe', set: { n: 400, v: 20, run: 0.86, sense: 0, food: 'side', trails: true, big: 4 }, here: 'A bacterium runs and turns at random.', over: 'Go to something that swims by itself and still wanders like a molecule.', shots: [
        { title: 'Run and tumble', say: 'Bacteria swim straight for about a second, then tumble and set off in some other direction. Their trails look like those of someone lost in the fog.', skip: 2, cam: { az: 20, el: 24, dist: 0.6, turn: 4 }, show: ['run', 'len'], holds: r => +r.len > 10 && +r.len < 25 },
        { title: 'The square root', say: 'After a hundred such steps a bacterium is on average only about ten steps away from its start. After ten thousand, a hundred. To get twice as far takes four times as long.', skip: 12, cam: { az: 10, el: 22, dist: 1, turn: 2 }, show: ['dr'], holds: r => Math.abs(+r.dr) < 4 },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'Light bounces outwards for a hundred thousand years.', over: 'The longest walk of this kind happens above your head every day.', shots: [
        { title: 'Out of the centre', say: 'In the centre of the Sun energy is set free as light. It could be outside in a little more than two seconds. But after less than a centimetre it hits something and is sent off anywhere.', play: false, cam: { az: 14, el: 20, dist: 0.7, turn: 3 }, show: ['st', 'R'], holds: r => r.st === 'Main sequence' && Math.abs(+r.R - 1) < 0.15 },
        { title: 'Old light', say: 'So the energy needs a hundred thousand years or more to work its way out. Then only 8.3 minutes to you. What warms your face today was set free when people still hunted mammoths.', play: false, cam: { az: 40, el: 16, dist: 1, turn: 3 }, show: ['L'], holds: r => Math.abs(+r.L - 1) < 0.1 },
      ] },
    ],
    yours: { text: 'Compare stars of different size and age. How far would the light have to walk?', keys: ['m', 'f'] },
    deep: `Take a step in some direction. Then turn to a random side and take another. After $N$ steps of length $\\ell$ you are on average this far away:

$$d = \\ell\\sqrt{N}$$

A hundred steps bring you ten steps away, a million steps a thousand. This square root is behind a great number of things: the spreading of smells and of heat, the trembling of pollen under a microscope, the way of oxygen inside a cell, even the wandering of prices.

In air a molecule flies on average about 70 millionths of a millimetre between two hits. To move by one metre through chance alone it would need several hours. That coffee can be smelled sooner is due to draughts, which carry the air along.

Inside the Sun it is not one single ray that goes the whole way. Light is swallowed and sent out again in many weaker portions, and in the outer third hot gas rises and carries the energy. The estimates for the time go from about a hundred thousand to a million years, depending on how you count.`,
    ask: { q: 'A random walker is ten steps away after a hundred steps. How far after ten thousand?', a: ['A hundred steps', 'A thousand steps', 'Ten thousand steps'], right: 0, why: 'The distance grows with the square root of the number of steps, and the square root of ten thousand is a hundred.' },
    src: ['perrin', 'berg', 'astro', 'phys2', 'planets'],
    sums: [['billions of times each second', 467 / 68e-9], ['After a hundred such steps', 100], ['After ten thousand', 1e4], [', a hundred', Math.sqrt(1e4)], ['a hundred thousand years', 'astro'], ['8.3 minutes', K.AU / K.c / 60], ['A hundred steps', 100], ['a million steps', 1e6], ['steps a thousand', Math.sqrt(1e6)], ['about 70 millionths', 68e-6], ['about a hundred thousand to a million years', 'astro'], ['a hundred steps', 100], ['ten thousand?', 1e4], ['A thousand steps', 1e3], ['Ten thousand steps', 1e4], ['root of ten thousand', 1e4], ['is a hundred', Math.sqrt(1e4)]],
    also: ['blind-cell-finds-food', 'what-is-pressure'],
  },
  {
    id: 'moment-of-change', theme: 'laws', title: 'The moment everything changes', level: 2,
    line: 'Ice melts, magnets wake up and the young universe gave particles their mass, all by the same pattern.',
    thread: 'Slowly change the temperature, and within a narrow range the whole begins to behave in a new way.',
    acts: [
      { lab: 'matter', set: { T: 60, rho: 1.68, cells: 5, th: true, color: 'order', size: 0.85 }, here: 'Order in space is lost.', shots: [
        { title: 'Still a crystal', say: 'Atoms in a solid. They tremble, but each has its place, with about {nb:2} neighbours in neat rows. You can warm them for a while and nothing much seems to happen.', reset: true, skip: 3, cam: { az: 29, el: 18, dist: 1, turn: 3 }, show: ['T', 'nb', 'state'], holds: r => r.state === 'solid' },
        { title: 'It gives way', say: 'Much warmer and looser, and the rows are gone. Every atom is the same as before. What has changed is how they stand together. That is called a phase transition.', set: { T: 130, rho: 1.4 }, reset: true, skip: 10, cam: { az: 70, el: 16, dist: 0.95, turn: 2 }, show: ['T', 'state', 'D'], chart: 'm', holds: r => r.state !== 'solid' },
      ] },
      { lab: 'ising', set: { T: 4, h: 0, n: '256', start: 'hot', relief: 0.12 }, here: 'Countless tiny magnets choose a common direction.', over: 'Now the other way: from hot to cold, with little magnets instead of atoms.', shots: [
        { title: 'Undecided', say: 'Each tiny square is a magnet that points up or down and would like to agree with its neighbours. It is hot, and everything flickers. On the whole there is no direction.', reset: true, skip: 2, cam: { az: 16, el: 51, dist: 1, turn: 1.5 }, show: ['m'], holds: r => Math.abs(+r.m) < 0.08 },
        { title: 'A choice', say: 'Cool it below {tc:3}, and islands form, grow and swallow each other. In the end one direction wins. Nothing had preferred it. This is called breaking a symmetry.', set: { T: 1.4 }, reset: true, skip: 6, cam: { az: 20, el: 46, dist: 0.85, turn: 1.5 }, show: ['m', 'tc'], chart: 'm', secs: 13, holds: (r, p) => +p.T < +r.tc && +r.E < -1.6 },
      ] },
      { lab: 'hat', set: { x: 1.3, kick: 'none' }, here: 'A field in all of space rolled off its hilltop.', over: 'The same once happened to space itself, less than a billionth of a second after the beginning.', shots: [
        { title: 'Too hot for mass', say: 'This bowl shows a field that fills all of space. In the first instant it was so hot that the field rested at zero. Electrons and quarks had no mass and moved at the speed of light.', reset: true, cam: { turn: 0.8 }, show: ['h', 'mt'], holds: r => +r.h < 1 },
        { title: 'The field makes up its mind', say: 'It cools, a hill rises in the middle, and the ball has to roll down somewhere. Since then the field has the value {h:3} everywhere, and whatever feels it is heavy.', ramp: { x: [1.3, 0] }, cam: { az: 20, el: 30, dist: 0.95 }, show: ['h', 'rest'], chart: 'cool', secs: 14, holds: r => Math.abs(+r.rest - 246.2) < 0.5 },
      ] },
    ],
    yours: { text: 'Heat the field up and cool it down. At which temperature does the hill in the middle appear?', keys: ['x', 'kick'] },
    deep: `Two things pull in different directions. Energy likes order: atoms sit best in rows, magnets like to agree. Heat likes disorder, because there are vastly more disorderly arrangements than orderly ones. At high temperature disorder wins, at low temperature order. In between there is a point at which the balance tips.

The three examples are not all of one kind. Melting is sudden and swallows a fixed amount of heat. The little magnets change smoothly but sharply at one temperature. Lars Onsager calculated that temperature exactly in 1944. And for the field of the Higgs particle, calculations say that with the masses we have measured the change was quite gentle, more like a very quick thickening than a jump.

What links them is the idea of a broken symmetry. The rules treat all directions alike, and yet the result has one. A pencil on its tip has no preferred side, but it does not stay there.

The value of the Higgs field is measured in energy units: 246 billion electronvolts. The temperature at which it switched on corresponds to about two million billion degrees.`,
    ask: { q: 'What is the same in melting ice and in a cooling magnet?', a: ['Both need water', 'The parts stay the same, but their order changes at a certain temperature', 'Both become heavier'], right: 1, why: 'The atoms or little magnets themselves do not change. What changes suddenly is how they are arranged together.' },
    src: ['onsager', 'higgs', 'pdg', 'feynman'],
    sums: [['less than a billionth', 'pdg'], ['1944', 'onsager'], ['246 billion', 'pdg'], ['about two million billion degrees', (160e9 * K.e) / K.kB]],
    also: ['what-melting-is', 'magnet-makes-up-its-mind', 'why-mass'],
  },
] satisfies Connection[] as Connection[]
