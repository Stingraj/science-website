import * as K from '../constants'
import type { Connection } from '../types'
export default [
  {
    id: 'atom-to-star', theme: 'sizes', title: 'From an atom to a star', level: 1,
    line: 'Why a ball of gas a million kilometres wide lives and dies by what happens in the smallest place we know.',
    thread: 'Things that hold together firmly weigh a little less than their parts, and the missing weight is the light of the stars.',
    acts: [
      {
        lab: 'atom', set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'The electron holds on loosely.',
        shots: [
          { title: 'The simplest atom', say: 'This is hydrogen: one electron, spread out like a cloud, around one proton. About three quarters of the ordinary matter in the universe is hydrogen.', cam: { az: 25, el: 16, dist: 1.05, turn: 3 }, show: ['name', 'r'], holds: r => r.an === 0 && r.rn === 0 },
          { title: 'A loose grip', say: 'To pull the electron away takes {ion:3} electronvolts. Fire, food and batteries all live on steps of about this size. It is far too little to run a star.', cam: { az: 60, el: 12, dist: 0.5, turn: 3 }, show: ['ion'], chart: 'lev', holds: r => Math.abs(+r.ion - 13.6) < 0.05 },
        ],
      },
      {
        lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'The parts of the nucleus hold on a million times harder.',
        over: 'Now into the middle of the cloud, where the proton sits. The forces there are of another kind.',
        shots: [
          { title: 'Four become one', say: 'Every column is a kind of nucleus, and its height shows how firmly each particle is bound. In helium it is {he:3} million electronvolts. That is half a million times the grip on the electron.', cam: { at: 'Helium-4', az: -30, el: 28, dist: 0.5, turn: 3 }, show: ['he'], chart: 'be', tags: [['Helium-4', 'Helium-4']], holds: r => +r.he > 7 && +r.he < 7.1 },
          { title: 'The summit', say: 'The climb goes on to iron, with {fe:3} million. Up to here, joining nuclei gives energy away. Beyond iron it costs energy. Remember this summit: a star will run into it.', cam: { at: 'Iron-56', az: 10, el: 34, dist: 0.6, turn: 3 }, show: ['he', 'fe'], chart: 'be', tags: [['Iron-56', 'Iron-56']], holds: r => +r.fe > +r.he && Math.abs(+r.fe - 8.79) < 0.01 },
        ],
      },
      {
        lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'Gravity squeezes nuclei together, and their grip lights the sky.',
        over: 'And out again, further than you can picture: to a place with so much hydrogen that its own weight presses the nuclei together.',
        shots: [
          { title: 'A slow fire', say: 'The Sun turns hydrogen into helium. Each second it loses four million tonnes of mass as light. Even so the store lasts for {life}.', play: false, cam: { az: 30, el: 16, dist: 0.8, turn: 3 }, show: ['st', 'L', 'T'], holds: r => r.st === 'Main sequence' && /billion/.test(String(r.life)) },
          { title: 'Up to iron', say: 'A star of 20 Suns climbs further: helium, carbon, oxygen, silicon, and at last iron. There the climb ends. Nothing is left that could give energy.', set: { m: 20, f: 0.755 }, play: false, cam: { az: 45, el: 14, dist: 0.7, turn: 3 }, show: ['st', 'L'], holds: (r, p) => +p.m === 20 && +r.L > 5e4 },
          { title: 'Atoms for new worlds', say: 'The core falls in on itself and the star blows apart. Oxygen to breathe, calcium for bones, iron for blood: stars made most of it. From there it went into you.', ramp: { f: [0.76, 0.83] }, play: false, cam: { az: 20, el: 20, dist: 1.2, turn: 2 }, show: ['st'], holds: r => /[Ss]upernova/.test(String(r.st)) },
        ],
      },
    ],
    yours: { text: 'Choose the mass of the star and walk through its life. From which mass on does it end in an explosion?', keys: ['m', 'f'] },
    deep: `A helium nucleus is built from four hydrogen nuclei, two of which turn into neutrons on the way. If you could put both sides on a scale, the helium would be lighter by 0.7 percent. The missing mass has not vanished. It has left as energy, according to Einstein’s formula

$$E = mc^2$$

The Sun shines with $3.83\\times10^{26}$ watts. Divide by $c^2$ and you get about 4.3 million tonnes per second. That sounds like a lot, but the Sun weighs $2\\times10^{27}$ tonnes, and only the inner tenth of it ever gets hot enough. The result is a life of about ten billion years.

Why are nuclei bound a million times more firmly than electrons? Two reasons work together. The strong force between protons and neutrons is much stronger than the electric force, and the nucleus is tens of thousands of times smaller. Squeezing something into a smaller space needs more energy of motion, and the force has to match it.

The curve in the second laboratory explains the rest. It rises steeply at the light side, is highest near iron and nickel, and falls gently towards uranium. That is why light nuclei give energy when they join, and very heavy ones when they split. Strictly, nickel-62 is bound a little more firmly than iron-56.`,
    ask: { q: 'Why can a star not live on iron?', a: ['Iron is too heavy to move', 'Joining iron nuclei costs energy and gives none', 'There is too little iron', 'Iron does not burn in air'], right: 1, why: 'Iron sits near the top of the curve. Every step away from it, up or down in size, needs energy from outside. The core then has nothing left to hold it up.' },
    src: ['codata', 'ame', 'astro', 'bio'],
sums: [['a million kilometres', 2 * K.sun.R / 1e3], ['four million', K.sun.L / K.c ** 2 / 1e3], ['tens of thousands of times', K.a0 / 0.84e-15], ['a million times', 7.074e6 / K.Ry], ['half a million times', 7.074e6 / K.Ry], ['0.7 percent', (1 - 4.002602 / (4 * 1.00782503)) * 100], ['3.83 × 10²⁶', K.sun.L], ['4.3 million', K.sun.L / K.c ** 2 / 1e3], ['2 × 10²⁷', K.sun.M / 1e3], ['20 Suns', 20], ['ten billion years', (0.1 * 0.0071 * 0.72 * K.sun.M * K.c ** 2) / K.sun.L / K.year]],
    also: ['why-stars-shine', 'how-a-star-explodes'],
  },
] satisfies Connection[] as Connection[]
