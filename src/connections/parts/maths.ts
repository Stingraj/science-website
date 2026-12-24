import * as K from '../constants'
import type { Connection } from '../types'
const bare = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
export default [
  {
    id: 'pass-between-valleys', theme: 'maths', title: 'The pass between two valleys', level: 2,
    line: 'Up in one direction, down in the other: at such a point fires are lit and telescopes are parked.',
    thread: 'A saddle is the lowest way over a mountain. Whoever wants from one valley to the next with the least effort goes through it.',
    acts: [
      { lab: 'surface', set: { mode: 'z', f: '(x^2 − y^2) / 5', a: 1, b: 1, c: 1, R: 3, mesh: true, ramp: 'ice', px: 0, py: 0 }, here: 'In the middle it is flat, and yet it is neither top nor bottom.', shots: [
        { title: 'Neither top nor bottom', say: 'A mountain pass. In one direction it goes up on both sides, in the other down on both sides. Right in the middle the ground is flat: slope {g:1}. Mathematicians call it a saddle.', cam: { az: 35, el: 24, dist: 1, turn: 3 }, show: ['g', 'z'], holds: r => Math.abs(+r.g) < 1e-9 },
        { title: 'The lowest way over', say: 'Walk along the valley, and the pass is the highest point of your way. Walk along the ridge, and it is the lowest. So it is the cheapest way from one valley to the next.', ramp: { py: [-2, 0] }, cam: { az: 75, el: 20, dist: 0.95, turn: 3 }, show: ['z', 'g'], secs: 12, holds: r => Math.abs(+r.g) < 1e-9 },
      ] },
      { lab: 'kinetics', set: { T: 260, Ea: 30, Q: 20, cat: false, n: 700, frac: 0.5 }, here: 'Every fire has to get over a pass first.', over: 'Molecules have such passes, too. That is why the forest does not burn on its own.', shots: [
        { title: 'Before the pass', say: 'Blue and orange could react and would set heat free. But nothing happens. They would first have to bend and stretch their bonds, and that costs energy. In the cold hardly any of them gets over the pass.', reset: true, skip: 2, cam: { az: 20, el: 18, dist: 1, turn: 3 }, show: ['arr', 'C'], holds: r => +r.arr < 0.001 },
        { title: 'Over the pass', say: 'Now it becomes hot. More and more of them have enough energy, and on the other side it goes downhill and sets free even more heat. A match does nothing but help the first ones over the pass.', ramp: { T: [260, 1100] }, cam: { az: 10, el: 25, dist: 0.95, turn: 3 }, show: ['arr', 'C'], chart: 'c', secs: 14, holds: r => +r.C > 60 },
      ] },
      { lab: 'missions', set: { craft: 'jwst', explode: 0, person: true, sun: 40, spin: false }, here: 'Webb is parked on a saddle behind the Earth.', over: 'Even in empty space there are passes, made of nothing but gravity.', shots: [
        { title: 'Parked on a saddle', say: 'The Webb telescope circles a point 1.5 million kilometres behind the Earth. There the pull of Sun and Earth just fits the orbit. Along one direction it is a hilltop, across it a valley. A little push from time to time is enough.', cam: { az: 25, el: 16, dist: 1, turn: 4 }, show: ['au', 'light'], holds: (r, p) => p.craft === 'jwst' && Math.abs(+r.au - 1.01) < 0.005 },
        { title: 'Roads through nothing', say: 'Spacecraft can slip from one valley of gravity to the next through such passes, with hardly any fuel. It takes long, but it costs almost nothing. Several probes have already travelled this way.', cam: { az: -30, el: 24, dist: 0.8, turn: 4 }, holds: (r, p) => p.craft === 'jwst' },
      ] },
    ],
    yours: { text: 'Move the marker over the saddle. In which direction do you have to go to keep the same height?', keys: ['px', 'py', 'f'] },
    deep: `At a peak, in a hollow and on a saddle the slope is zero. Only the curvature tells them apart. For $f = x^2 - y^2$ it is positive along $x$ and negative along $y$. A saddle is a point where the signs of the curvatures differ.

In chemistry the pass is called the transition state. In 1889 Svante Arrhenius found how strongly the speed of a reaction depends on its height $E_a$:

$$k = A\\,e^{-E_a/RT}$$

A rule of thumb follows from this: at room temperature many reactions become about twice as fast for every ten degrees. That is why food keeps longer in the fridge. A catalyst does not make the pass easier to climb, it opens another, lower one.

In space Leonhard Euler found three points in which a small body can keep up with two large ones, and in 1772 Joseph-Louis Lagrange found two more. Euler’s three lie on the line through both and are saddles. A telescope there would drift off within weeks if it were not corrected now and then.

In networks that learn, saddles are a nuisance: in thousands of directions there are far more of them than real valleys, and the slope there is so small that learning nearly comes to a halt.`,
    ask: { q: 'How does a catalyst speed up a reaction?', a: ['It heats up the mixture', 'It opens a way over a lower pass', 'It makes the valley on the other side deeper'], right: 1, why: 'Start and end stay the same. Only the way in between becomes lower, so more molecules get over at the same temperature.' },
    src: ['arrhenius', 'webb', 'lagrange', 'genesis', 'dauphin', 'chem'],
    sums: [['1.5 million kilometres', 'webb'], ['1889', 'arrhenius'], ['every ten degrees', 'chem'], ['1772', 'lagrange'], ['thousands of directions', 'dauphin']],
    also: ['fire-needs-spark', 'catalyst', 'wall-divides-space'],
  },
  {
    id: 'directions-of-rest', theme: 'maths', title: 'The directions that hold still', level: 3,
    line: 'In every stretching and twisting there are directions that stay. They explain spinning books and the colours of atoms.',
    thread: 'Ask of a change: what does it leave in place? The answer is a direction and a number.',
    acts: [
      { lab: 'matrix', set: { a: 1.4, d: 0.4, g: 0, b: 0.4, e: 1.1, h: 0.3, c: 0, f: 0.3, i: 0.7, t: 1, ghost: true, eig: true }, here: 'Nearly every arrow turns. A few only become longer or shorter.', shots: [
        { title: 'Everything turns', say: 'A table of nine numbers moves the whole space, pulls it apart here and presses it together there. Nearly every arrow ends up pointing somewhere else.', set: { eig: false }, ramp: { t: [0, 1] }, play: false, cam: { az: 37, el: 24, dist: 0.62, turn: 2 }, show: ['m'], holds: r => Math.abs(+r.det - 0.84) < 0.01 },
        { title: 'Three do not', say: 'But three directions stay as they are. One becomes {e0:3} times as long, one stays, one shrinks to {e2:2}. Looked at from there the wild twisting is quite simple: longer or shorter, nothing else.', set: { eig: true }, play: false, cam: { az: 95, el: 16, dist: 0.55, turn: 3 }, show: ['e0', 'e1', 'e2'], holds: r => Math.abs(+r.e0 - 1.708) < 0.01 && Math.abs(+r.e2 - 0.492) < 0.01 },
      ] },
      { lab: 'spin', set: { body: 'handle', axis: 'long', spin: 2, kick: 1, L: true }, here: 'Every body has three such axes, and one of them wobbles over.', over: 'Every solid body carries three such directions inside it. You can feel them.', shots: [
        { title: 'Three quiet axes', say: 'A handle in weightlessness, turning about its long axis. It runs true. Every body has three axes about which it can turn without wobbling, no matter how crooked it is.', reset: true, skip: 1, cam: { az: 27, el: 17, dist: 1, turn: 2 }, show: ['I1', 'flips'], holds: r => +r.flips === 0 },
        { title: 'The odd one', say: 'About the middle one things go strange. It turns, and suddenly it flips over, again and again. The direction is there, but like a ball on a hilltop. Try it with a book or your phone.', set: { axis: 'mid' }, reset: true, cam: { az: 27, el: 17, dist: 0.95, turn: 1 }, show: ['flips', 'I2'], chart: 'flip', secs: 15, holds: r => +r.flips >= 1 },
      ] },
      { lab: 'atom', set: { mode: 'orbital', n: 3, l: 2, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'The states of an atom are the directions that time leaves alone.', over: 'And in 1926 it turned out that atoms are nothing else.', shots: [
        { title: 'Shapes that stay', say: 'An electron in hydrogen. Time changes its wave all the time. But certain shapes only beat on the spot and otherwise stay as they are. These are the states we see. To each belongs a number, its energy: {E:3}.', cam: { az: 40, el: 20, dist: 1, turn: 3 }, show: ['name', 'E'], chart: 'lev', holds: r => /1\.51/.test(String(r.E)) },
        { title: 'Why colours are sharp', say: 'And because only certain numbers occur, atoms give off only certain colours. From the drop to the second state comes light of {w}. A question from algebra decides about the red of glowing hydrogen.', set: { l: 1 }, cam: { az: 70, el: 12, dist: 0.9, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /656/.test(String(r.w)) },
      ] },
    ],
    yours: { text: 'Change the numbers in the table. Can you find one in which only a single direction holds still?', keys: ['a', 'b', 'd', 'e', 'eig'] },
    deep: `The question is: for which arrows $v$ does the change $A$ only stretch?

$$A\\,v = \\lambda\\,v$$

$v$ is called an eigenvector, $\\lambda$ its eigenvalue, from the German word “eigen”, meaning own. In three dimensions there is always at least one such direction, because an equation of third degree has at least one real solution. This has a nice consequence: however you turn a ball, two points on it end up where they were. In the plane a rotation has none, except a half or a full turn.

For a spinning body the table is the inertia tensor. The middle axis is unstable because small errors grow there, while about the other two they only swing to and fro. The cosmonaut Vladimir Dzhanibekov saw it in 1985 with a wing nut and was amazed. The mathematics had been known since Louis Poinsot in 1834.

For atoms the table is infinitely large. Erwin Schrödinger called the paper in which he calculated hydrogen “Quantisation as an eigenvalue problem”.

The same question sorts web pages, finds the tones of a bridge and the main features in a pile of data. Hardly any idea in mathematics has more uses.`,
    ask: { q: 'You throw a book into the air so that it spins. About which axis does it tumble?', a: ['The one with the smallest inertia', 'The middle one', 'The one with the largest inertia'], right: 1, why: 'About the smallest and the largest small errors stay small. About the middle one they grow, and the book turns over.' },
    src: ['schrodinger', 'ashbaugh', 'poinsot', 'strang'],
    sums: [['1926', 'schrodinger'], ['third degree', 'strang'], ['1985', 'poinsot'], ['1834', 'poinsot']],
    also: ['directions-hold-still', 'wingnut-flips', 'atoms-glow'],
  },
  {
    id: 'numbers-that-do-not-exist', theme: 'maths', title: 'The numbers that do not exist', level: 3,
    line: 'For a long time people were ashamed to calculate with the root of minus one. Then it turned out that atoms do it too.',
    thread: 'What cannot be found on the number line lies beside it. And there things can turn.',
    acts: [
      { lab: 'complex', set: { mode: 'land', f: 'z', x: 0, y: 0, w: 2, relief: 1, t: 0 }, here: 'Beside the number line there is a whole plane.', shots: [
        { title: 'Beside the line', say: 'Which number times itself makes minus one? None on the number line. So people went beside it. Here is the whole plane of numbers. The colour tells the direction, the height the size.', play: false, cam: { az: 1, el: 40, dist: 1, turn: 2 }, show: ['wind'], holds: r => +r.wind === 1 },
        { title: 'Everything has roots', say: 'And suddenly every equation built from powers has as many solutions as its highest power, if you count double ones twice. This one asks for the fifth root of one, and there are {wind:1}, evenly spread on a circle. On the line you would see only one.', set: { f: 'z^5 - 1', w: 1.8 }, play: false, cam: { az: 10, el: 52, dist: 0.95, turn: 2 }, show: ['wind'], secs: 13, holds: r => +r.wind === 5 },
      ] },
      { lab: 'qubit', set: { view: 'ball', th: 90, ph: 0, spin: false }, here: 'A phase cannot be seen, only the way it turns.', over: 'A game of thought? In nature something turns that nobody can see directly.', shots: [
        { title: 'A hidden direction', say: 'The state of a quantum bit as an arrow on a ball. On the equator a measurement gives up or down with {pu:2} percent each, wherever the arrow points. Its direction around is a phase, an angle of such numbers.', ramp: { ph: [0, 360] }, cam: { az: 10, el: 40, dist: 1 }, show: ['pu', 'pd'], secs: 12, holds: r => Math.abs(+r.pu - 50) < 0.1 },
        { title: 'It turns by itself', say: 'Put it in a magnetic field, and the arrow goes round and round, while the chances stay the same. Hospital scanners listen to exactly this turning, in the hydrogen of your body.', set: { th: 60, spin: true }, cam: { az: 20, el: 20, dist: 1 }, show: ['pu'], secs: 12, holds: r => Math.abs(+r.pu - 75) < 0.5 },
      ] },
      { lab: 'quantum', set: { scene: 'double', E: 0.35, s: 3.2, d: 6, w: 1.5, V: 2, show: 'phase', h: 1.1 }, here: 'The wave of an electron has a colour at every place: its phase.', over: 'Now a whole wave, with such an angle at every place.', shots: [
        { title: 'A wave of angles', say: 'The wave of an electron. The height tells how likely it is to be found, the colour is the angle of the number at this place. The stripes of colour are {lam:3} nanometres apart.', reset: true, speed: 0.3, cam: { az: 17, el: 30, dist: 1, turn: 1.5 }, show: ['lam'], secs: 10, holds: r => Math.abs(+r.lam - 2.073) < 0.02 },
        { title: 'Angles that cancel', say: 'Behind the two slits both parts meet. Where their angles agree, they add up. Where they point against each other, nothing is left. Without this cancelling there would be no stripes, no chemistry and no you.', speed: 0.25, cam: { az: -14, el: 44, dist: 0.8, turn: 1 }, show: ['T'], chart: 'cut', holds: r => +r.T > 0.5 },
      ] },
    ],
    yours: { text: 'Type another formula. Where are its zeros, and how often do the colours run around each of them?', keys: ['f', 'w', 'relief'] },
    deep: `Gerolamo Cardano came across roots of negative numbers in 1545 when solving equations, and called them as subtle as they are useless. Descartes named them “imaginary”, imagined, and did not mean it kindly.

Multiplying by the number $i$ means a quarter turn. Do it twice, and you have turned round, which is minus one. That is the whole secret of

$$i^2 = -1, \\qquad e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi$$

So complex numbers are the natural language for everything that turns or swings. Electrical engineers calculate alternating current with them every day. There they are only convenient, everything could also be written with sines and cosines.

In quantum physics it goes deeper. Schrödinger’s equation contains $i$, and he himself was not happy about it. In 2021 a group of researchers showed that a quantum theory with only real numbers must fail in certain experiments with several sources, if one keeps the usual rule for putting systems together. The experiments were carried out and spoke for the complex numbers. Whether the rule itself could be changed instead is being debated.

A number that does not exist is a strange thing. But neither do minus three apples exist.`,
    ask: { q: 'What does multiplying by i do in the plane of numbers?', a: ['It makes everything smaller', 'It turns by a quarter', 'It mirrors'], right: 1, why: 'Two quarter turns make half a turn, and that is the same as multiplying by minus one.' },
    src: ['renou', 'cardano', 'schrodinger', 'phys3'],
    sums: [['1545', 'cardano'], ['2021', 'renou']],
    also: ['landscape-of-numbers', 'arrow-on-a-ball', 'one-electron-two-slits'],
  },
  {
    id: 'three-spirals', theme: 'maths', title: 'Three spirals, three reasons', level: 1,
    line: 'A galaxy, a sick heart and a sea shell look alike. But what makes the spiral is different each time.',
    thread: 'The same shape does not mean the same cause. You have to look at how it comes about.',
    acts: [
      { lab: 'galaxy', set: { type: 'spiral', arms: 2, pitch: 24, kind: 'material', dark: true, sun: true, neb: true, n: '60000' }, here: 'The arms of a galaxy are a traffic jam, not a thing.', shots: [
        { title: 'Wound up', say: 'If the arms of a galaxy were always made of the same stars, they would be wound up tightly: the inner ones get round faster than the outer ones. After a few laps nothing would be left of them.', reset: true, skip: 6, speed: 0.7, cam: { az: 0, el: 60, dist: 0.85, turn: 0.5 }, show: ['laps'], holds: r => +r.laps > 1 },
        { title: 'A traffic jam', say: 'So the arms are something else: a jam. Stars drive in, slow down and drive out again, the jam remains. Gas is squeezed there and new stars light up. That is why the arms shine.', set: { kind: 'wave' }, reset: true, skip: 20, cam: { az: 20, el: 45, dist: 0.9, turn: 1 }, show: ['laps', 'P'], holds: (r, p) => p.kind === 'wave' },
      ] },
      { lab: 'heartwave', set: { start: 'spiral', rate: 75, a: 0.15, height: 0.35, cores: true }, here: 'A wave that bites its own tail.', over: 'The second spiral is a few centimetres in size and dangerous.', shots: [
        { title: 'A torn wave', say: 'A wave of excitation in heart muscle. Here it was torn, and at the open end it curls in. Behind each wave the muscle has to rest, so the wave can only follow its own tail.', reset: true, skip: 0.6, cam: { az: 0, el: 60, dist: 0.8, turn: 2 }, show: ['tips'], holds: r => +r.tips >= 1 },
        { title: 'It feeds itself', say: 'Nobody drives it, it just keeps going round, {bpm:3} times a minute. The heart races and no longer pumps properly. The same spirals grow in dishes with chemicals, and in slime moulds.', skip: 6, cam: { at: 'Centre of a spiral', az: 30, el: 40, dist: 0.7, turn: 4 }, show: ['bpm', 'tips'], chart: 'ecg', holds: r => +r.bpm > 130 },
      ] },
      { lab: 'surface', set: { mode: 'param', X: 'exp(0.09u) cos(u) (1 + cos(v)) / 5', Y: 'exp(0.09u) sin(u) (1 + cos(v)) / 5', Z: '−exp(0.09u) (2.1 − sin(v)) / 5', u1: 8, v1: 2, mesh: true, ramp: 'ice' }, here: 'Growing without changing shape makes a spiral.', over: 'The third one lies on the beach.', shots: [
        { title: 'Building on', say: 'A snail only builds at the edge of its house. With each turn everything becomes larger by the same factor. The house grows, but its shape remains the same. The old rooms simply stay as they were.', ramp: { u1: [1, 8] }, cam: { az: 35, el: 20, dist: 1.1, turn: 6 }, secs: 14, holds: (r, p) => +p.u1 > 7.9 },
        { title: 'Three reasons', say: 'A jam of stars, a wave that follows itself, a house that grows evenly. The eye sees one shape, but there are three stories. If you only compare pictures, you miss the best part.', cam: { az: 120, el: 30, dist: 1, turn: 5 }, holds: (r, p) => p.mode === 'param' },
      ] },
    ],
    yours: { text: 'Change the growth in the formula of the shell. What does it look like if it grows twice as fast?', keys: ['X', 'Y', 'Z', 'u1'] },
    deep: `The spiral of the shell is the simplest: in polar coordinates it is

$$r = a\\,e^{b\\varphi}$$

It crosses every ray from the centre at the same angle. Jakob Bernoulli was so taken with it that he wanted it on his gravestone. The mason carved another spiral, one with even spacing.

You often read that the shell of the nautilus follows the golden ratio. If you measure real shells, this is not true: they grow by a factor of about three per turn, a golden spiral by almost seven.

In sunflowers it is different. There the golden ratio really occurs, because each new seed grows where there is the most room.

For galaxies Chia-Chiao Lin and Frank Shu worked out the idea of the density wave in 1964. For many galaxies with two clear arms it fits well. Others have many short, torn arms that come and go. There the explanation is probably simpler: clumps of gas that are pulled out into arcs by the uneven turning.

In the heart spirals have been filmed with dyes. If they break up into many, the heart only trembles. An electric shock stops all cells at the same moment, so that the normal beat has a chance to start again.`,
    ask: { q: 'Why can the arms of a galaxy not always consist of the same stars?', a: ['Because stars burn out too quickly', 'Because they would be wound up by the uneven turning', 'Because stars repel each other'], right: 1, why: 'The inner stars need less time for one lap. Within a few laps fixed arms would be wound so tightly that you could no longer see them.' },
    src: ['linshu', 'davidenko', 'nautilus', 'astro'],
    sums: [['a few centimetres', 'davidenko'], ['a factor of about three', 'nautilus'], ['almost seven', ((1 + Math.sqrt(5)) / 2) ** 4], ['1964', 'linshu']],
    also: ['spiral-arms', 'heart-loses-rhythm', 'shapes-with-one-side'],
  },
  {
    id: 'surface-without-inside', theme: 'maths', title: 'The surface without an inside', level: 2,
    line: 'A strip with one side is a joke with paper. In your cells and in every electron the mathematics behind it is serious.',
    thread: 'Some properties do not change however you stretch and bend. You can only get rid of them with scissors.',
    acts: [
      { lab: 'surface', set: { mode: 'param', X: '(2 + (v − pi) cos(u / 2) / 4) cos(u)', Y: '(2 + (v − pi) cos(u / 2) / 4) sin(u)', Z: '(v − pi) sin(u / 2) / 4', u1: 2, v1: 2, mesh: true, ramp: 'ice' }, here: 'Half a twist, and the ring has only one side.', shots: [
        { title: 'Half a twist', say: 'A strip of paper, twisted by half a turn and glued together. Start painting it on one side, go on and on, and in the end all of it is painted. It has only one side and only one edge.', ramp: { u1: [0.25, 2] }, cam: { az: 20, el: 34, dist: 0.95, turn: 3 }, secs: 13, holds: (r, p) => +p.u1 > 1.99 },
        { title: 'Without an inside', say: 'Sew the edge to itself, and you get a Klein bottle, here drawn as a twisted tube. It has no inside. In our space it has to pass through itself, in four dimensions it would not. Whatever you pour in is already outside.', set: { X: '(2 + cos(u/2) sin(v) − sin(u/2) sin(2v)) cos(u)', Y: '(2 + cos(u/2) sin(v) − sin(u/2) sin(2v)) sin(u)', Z: 'sin(u/2) sin(v) + cos(u/2) sin(2v)' }, cam: { az: 160, el: 20, dist: 0.85, turn: 5 }, holds: (r, p) => /sin\(2v\)/.test(String(p.X)) },
      ] },
      { lab: 'dna', set: { twist: 1, T: 37, read: false, letters: true, back: true }, here: 'In a closed ring the number of turns cannot be changed.', over: 'You cannot untwist it without cutting. Your cells have exactly this problem.', shots: [
        { title: 'Wound and closed', say: 'DNA is wound, one turn for about ten pairs of letters. In bacteria it is a closed ring. Pull the strands apart in one place, and it winds up all the more tightly elsewhere. The number of turns remains.', cam: { az: -10, el: 12, dist: 0.9, turn: 2 }, show: ['n', 'nm'], holds: r => +r.n === 162 },
        { title: 'With scissors', say: 'So the cell has scissors. An enzyme cuts the strand, lets another one through the gap and glues it together again. Some antibiotics and cancer medicines jam just these scissors, and the cell is left with broken DNA.', cam: { az: 20, el: 6, dist: 0.45, turn: 2 }, show: ['n'], holds: r => +r.n === 162 },
      ] },
      { lab: 'qubit', set: { view: 'ball', th: 90, ph: 0, spin: false }, here: 'An electron must turn twice to be as before.', over: 'And now the strangest place in which this strip turns up.', shots: [
        { title: 'Turn twice', say: 'Walk once around the strip, and you stand upside down. Only after the second lap is everything as before. An electron is like that. Turn it once all the way round, and its wave has changed its sign. You cannot see the sign in the picture.', ramp: { ph: [0, 360] }, cam: { az: 15, el: 30, dist: 1 }, show: ['pu'], secs: 13, holds: r => Math.abs(+r.pu - 50) < 0.1 },
        { title: 'Measured', say: 'This sounds like a trick of calculation. But in 1975 it was measured with neutrons: one part of a beam was turned, the other was not. Only after two full turns did both fit together again as at the start.', ramp: { ph: [0, 360] }, cam: { az: 60, el: 20, dist: 1 }, show: ['pu'], secs: 13, holds: r => Math.abs(+r.pu - 50) < 0.1 },
      ] },
    ],
    yours: { text: 'Make the strip with a full twist instead of half a twist: replace u/2 by u. How many sides does it have now?', keys: ['X', 'Y', 'Z', 'u1'] },
    deep: `August Ferdinand Möbius and Johann Benedict Listing described the strip in 1858, independently of each other. The field to which it belongs is called topology. It asks only for what survives stretching and bending. For it a cup is the same as a ring, because both have one hole.

For a closed ring of two wound strands there is a number that cannot change without a cut:

$$Lk = Tw + Wr$$

$Lk$ counts how often the strands are linked, $Tw$ how often they are wound around each other, and $Wr$ how often the whole ring crosses itself. If you take out windings, the ring twists into loops instead. James Wang found the first enzyme of this kind in 1971.

For the electron the sum is not about length but about rotations. The rotations of our space form a set in which a path of one full turn cannot be pulled together to a point, but a path of two turns can. You can try it with a cup on your hand: turn it once around under your arm, and your arm is twisted. Turn on in the same direction, and it is straight again.

In 2016 the Nobel Prize in Physics went to three researchers who found such numbers in the electrons of thin layers. There they make a current that does not care about dirt and dents.`,
    ask: { q: 'You cut a Möbius strip along its middle line. What do you get?', a: ['Two separate rings', 'One longer ring', 'Two rings hooked into each other'], right: 1, why: 'Because there is only one edge, the strip does not fall apart. It becomes one ring, twice as long, with several twists.' },
    src: ['werner', 'rauch', 'wang71', 'nobel16', 'bio', 'moebius'],
    sums: [['about ten pairs', 10.5], ['1975', 'rauch'], ['1858', 'moebius'], ['1971', 'wang71'], ['2016', 'nobel16']],
    also: ['shapes-with-one-side', 'dna-falls-apart', 'arrow-on-a-ball'],
  },
  {
    id: 'every-shape-is-a-chord', theme: 'maths', title: 'Every shape is a chord', level: 2,
    line: 'Whoever can hear a chord can also measure atoms. Both take a mixture apart into pure waves.',
    thread: 'Every shape, however jagged, is a sum of even waves. If you know the recipe, you know the shape.',
    acts: [
      { lab: 'drum', set: { kind: 'string', how: 'hit', at: 0.2, m: 0, n: 1, f0: 110, sand: false, slow: 100, fade: false }, here: 'A sharp corner made of soft waves.', shots: [
        { title: 'A corner of waves', say: 'A plucked string starts out as a sharp corner. And yet it is nothing but a sum of soft waves, each with its own strength. {num} of them are strong here, the rest only sharpen the corner.', reset: true, cam: { az: 10, el: 12, dist: 0.95, turn: 1.5 }, show: ['num', 'f'], chart: 'wave', holds: r => +r.num > 5 },
        { title: 'The recipe', say: 'Here is the recipe: how much of each wave is in it. Your ear reads such lists all the time. By them you can tell a violin from a flute, even if both play the same note.', cam: { az: 24, el: 16, dist: 0.9, turn: 1.5 }, show: ['num'], chart: 'spec', holds: r => +r.num > 5 },
      ] },
      { lab: 'heat', set: { mat: 'copper', mat2: 'same', init: 'three', hot: 200, left: 'ins', right: 'ins', power: 0 }, here: 'Fine patterns fade first, broad ones last.', over: 'The idea was first tried on strings. It became famous through heat: in 1807 Joseph Fourier wanted to know how it spreads.', shots: [
        { title: 'Heat, taken apart', say: 'Three hot spots on a plate. Fourier took such a pattern apart into waves. Then it becomes easy: each wave fades on its own, the fine ones quickly, the broad ones slowly.', reset: true, speed: 0.012, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['max'], chart: 'cut', holds: r => +r.max > 80 },
        { title: 'First the details', say: 'So the sharp peaks vanish first, then the hills, and in the end one soft slope is left. His colleagues did not believe that corners could consist of smooth waves. He was right.', speed: 0.05, cam: { az: 50, el: 28, dist: 0.9, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: r => +r.max < 80 },
      ] },
      { lab: 'crystal', set: { c: 'copper', n: 3, size: 0.3, cell: true, plane: '1 1 1', beam: true, theta: 12 }, here: 'X-rays read out the waves in a crystal.', over: 'And if you do not hear the waves but see them? Then you can find atoms.', shots: [
        { title: 'The tones of a crystal', say: 'X-rays on copper. At certain angles they come back brightly. Each of these angles belongs to one wave of the crystal, to one of its tones. Together they are the recipe for the arrangement of the atoms.', ramp: { theta: [12, 21.65] }, cam: { az: 0, el: 8, dist: 0.9, turn: 1 }, chart: 'xrd', secs: 13, holds: (r, p) => +p.theta > 21.6 },
        { title: 'Calculate back', say: 'Put the waves together again, and the atoms appear. This is how penicillin and insulin were deciphered. A phone does the same with pictures and voices: it stores only the strongest waves.', cam: { az: 40, el: 22, dist: 1, turn: 3 }, chart: 'xrd', holds: r => +r.n === 12 },
      ] },
    ],
    yours: { text: 'Pluck the string in the middle or near the end. How does the recipe change?', keys: ['at', 'how', 'f0'] },
    deep: `In formulas, a pattern $f(x)$ on the length $L$ is a sum of waves with strengths $b_n$:

$$f(x) = \\sum_{n=1}^{\\infty} b_n \\sin\\frac{n\\pi x}{L}, \\qquad b_n = \\frac{2}{L}\\int_0^L f(x)\\,\\sin\\frac{n\\pi x}{L}\\,dx$$

For heat each wave fades with $e^{-\\alpha (n\\pi/L)^2 t}$. Because $n$ enters squared, a wave ten times finer disappears a hundred times faster. That is why you can blur a picture but hardly sharpen a blurred one: the fine waves are almost gone.

Lagrange and others rejected Fourier’s work in 1807, because at corners and jumps the sum seemed to go wrong. Only in the nineteenth century was it understood in what sense it works. Close to a jump the sum always overshoots by about nine percent of the jump, however many waves you take.

In 1965 James Cooley and John Tukey published a quick way to calculate such sums. It turned out later that Carl Friedrich Gauss had already had it in 1805. Without this method there would hardly be mobile phones, digital music and scanners in hospitals.

With X-rays there is a catch: one measures only the strength of the waves, not their position. Finding this lost part is called the phase problem, and several Nobel Prizes have been given for ways around it.`,
    ask: { q: 'Which parts of a heat pattern vanish first?', a: ['The broad ones', 'The fine ones', 'All equally fast'], right: 1, why: 'In a fine pattern hot and cold lie close together, so the heat has only a short way to go.' },
    src: ['fourier', 'cooley', 'bragg', 'phys1'],
    sums: [['1807 Joseph', 'fourier'], ['Three hot', 3], ['ten times finer', 10], ['a hundred times', 100], ['1807, because', 'fourier'], ['nineteenth', 'fourier'], ['about nine percent', 8.95], ['1965', 'cooley'], ['1805', 'cooley']],
    also: ['string-sounds', 'metal-feels-cold', 'atoms-with-x-rays'],
  },
  {
    id: 'endless-detail', theme: 'maths', title: 'Endless detail', level: 1,
    line: 'A lung holds a surface as large as a flat in a space the size of a football. The trick comes from mathematics.',
    thread: 'Repeat a simple rule at every size, and a small space holds a huge border.',
    acts: [
      { lab: 'complex', set: { mode: 'mandel', g: 'z^2 + c', x: -0.7463, y: 0.1102, w: 1.2, it: 400, relief: 0.6 }, here: 'One short rule, and the border never becomes smooth.', shots: [
        { title: 'One short rule', say: 'Start with zero. Multiply it by itself, add a fixed number, and again. Does it stay small or run away? Every point of the picture is one such fixed number. The border between the two is this shape. No one drew it.', play: false, cam: { az: 0, el: 50, dist: 1, turn: 1 }, show: ['zoom'], holds: (r, p) => p.mode === 'mandel' },
        { title: 'Going in', say: 'Go closer. Where a smooth line should come, new arms, spirals and islands appear, at every enlargement. We are now at {zoom:2} times. You could go on like this for ever.', set: { w: 0.4 }, speed: 0.9, cam: { az: 0, el: 62, dist: 0.85, turn: 0.5 }, show: ['zoom'], secs: 14, holds: r => parseFloat(String(r.zoom).replace(/\s/g, '')) > 20 },
      ] },
      { lab: 'anatomy', set: { ...bare, respiratory: true }, here: 'Twenty-three times the airway forks.', over: 'Nature likes such rules. Look inside your own chest.', shots: [
        { title: 'Fork, and again', say: 'The windpipe divides into two, each of these again into two, about twenty-three times in a row. Always the same rule, only smaller. At the ends sit hundreds of millions of tiny bubbles.', cam: { at: 'trachea', az: 15, el: 6, dist: 3.4, turn: 4 }, show: ['n'], holds: (r, p) => p.respiratory === true && +r.n > 5 },
        { title: 'A flat in a football', say: 'Together the bubbles have a surface of more than a hundred square metres. All of it fits into your chest. The larger the border between air and blood, the more oxygen gets across.', cam: { at: 'trachea', az: -40, el: 0, dist: 3, turn: 5 }, holds: (r, p) => p.respiratory === true && +r.n > 5 },
      ] },
      { lab: 'cosmos', set: { age: 13.8, grow: false, mix: 'real', box: '100', slab: true, turn: 1 }, here: 'The web of galaxies repeats itself, but not without end.', over: 'Does this go on without end in nature as well? Look at the largest thing there is.', shots: [
        { title: 'Holes in the web', say: 'Galaxies form threads and walls, and between them lie holes of every size. For a while it was thought that this goes on for ever, holes within holes.', play: false, cam: { az: 8, el: 6, dist: 0.9, turn: 1.5 }, show: ['dense'], holds: r => +r.dense > 10 },
        { title: 'Here it ends', say: 'But it ends. If you take balls about 660 million light-years across, all of them contain nearly the same amount. And in the small it ends at the atoms. Endless detail exists only in mathematics.', set: { slab: false }, play: false, cam: { az: 40, el: 18, dist: 1, turn: 2 }, show: ['dense', 'rms'], holds: r => +r.dense > 10 },
      ] },
    ],
    yours: { text: 'Look for your own place on the border and fly in. What does it look like a thousand times larger?', keys: ['x', 'y', 'w', 'it'] },
    deep: `How long is the coast of Britain? The question sounds simple. The finer the ruler, the more bays you follow. Every time you halve the ruler, the coast becomes about 19 percent longer. In 1967 Benoit Mandelbrot made a famous article out of it.

For such shapes one can state a dimension that is not a whole number. If you need $N$ pieces that are smaller by the factor $s$, then

$$D = \\frac{\\log N}{\\log s}$$

For the coast of Britain this gives about 1.25: more than a line, less than a surface. The border of the Mandelbrot set reaches 2, as Mitsuhiro Shishikura proved in a paper of 1998. It is a line as wild as a line can be: it counts like a surface.

Lungs, blood vessels, rivers, trees, lightning: they all have to get something from one point to a whole space or collect it from there. Branching at every size solves this with little material. Broccoli shows it most beautifully.

In nature the repetition always ends somewhere. For lungs it covers about twenty-three steps, for the galaxies it stops at a few hundred million light-years. That it does stop is good news for cosmology. Only because the universe looks the same everywhere on the large scale can it be described with a few numbers.`,
    ask: { q: 'Why does the measured length of a coast become longer with a shorter ruler?', a: ['Short rulers are less exact', 'It follows smaller and smaller bays', 'The coast grows'], right: 1, why: 'A long ruler jumps over the bays, a short one goes along with them. With a circle the length would settle down, with a coast it does not.' },
    src: ['mandelbrot67', 'shishikura', 'ochs', 'gehr', 'weibel', 'homog'],
    sums: [['Twenty-three times', 'weibel'], ['about twenty-three times in', 'weibel'], ['hundreds of millions of tiny', 'ochs'], ['more than a hundred square', 'gehr'], ['about 660 million', ((2 * 71) / 0.7) * 3.2616e6], ['a thousand times', 1000], ['about 19 percent', (2 ** 0.25 - 1) * 100], ['1967', 'mandelbrot67'], ['about 1.25', 'mandelbrot67'], ['1998', 'shishikura'], ['about twenty-three steps', 'weibel'], ['few hundred million', 'homog']],
    also: ['into-the-mandelbrot-set', 'universe-grew-a-web', 'spots-draw-themselves'],
  },
  {
    id: 'order-from-chance', theme: 'maths', title: 'Order out of pure chance', level: 1,
    line: 'You cannot say when one atom will decay. For a billion you can say it almost exactly.',
    thread: 'Chance is wild in the single case and obedient in the crowd. The larger the number, the more obedient.',
    acts: [
      { lab: 'dots', set: { what: 'electron', rate: 6, slits: 'both', know: 0, d: 1 }, here: 'Single dots by chance, together a clear pattern.', shots: [
        { title: 'Pure chance', say: 'Single electrons fly through two slits. Where will the next one land? Nobody can know, not even with the best instruments. The first dots look as if somebody had scattered them.', reset: true, cam: { az: 60, el: 14, dist: 0.95 }, show: ['n'], holds: r => +r.n > 8 && +r.n < 250 },
        { title: 'And yet a pattern', say: 'Now thousands. And there is a pattern, sharp and always the same. No electron knows anything of the others. Each one was pure chance, but the chances themselves are fixed exactly.', set: { rate: 1200 }, reset: true, skip: 4, cam: { az: 65, el: 14, dist: 0.95 }, show: ['n', 'mid', 'dark'], chart: 'hist', holds: r => +r.n > 3e3 && +r.dark < +r.mid / 6 },
      ] },
      { lab: 'nuclei', set: { view: 'crowd', kind: 'c14', pace: 0.1 }, here: 'Each atom decays when it likes, the crowd keeps time.', over: 'With this you can even build a clock.', shots: [
        { title: 'Nobody knows when', say: 'Carbon-14. Pick out one of these atoms: it may decay in a second or in ten thousand years. It does not age, and it has no plan. Every moment the dice are thrown anew.', reset: true, cam: { dist: 1, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: r => +r.left > 0 },
        { title: 'The crowd keeps time', say: 'But all together they are reliable: after 5,700 years half are left, after 11,400 a quarter. That is how the age of mummies and cave paintings is measured. A clock made of nothing but chance.', cam: { dist: 0.95, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: r => +r.left < 700 },
      ] },
      { lab: 'ising', set: { T: 1.4, h: 0, n: '256', start: 'hot', relief: 0.12 }, here: 'Neighbours follow each other, and large patches arise.', over: 'And what happens if chance also looks at its neighbours?', shots: [
        { title: 'Looking at the neighbour', say: 'More than 65,000 tiny magnets, thrown at random. Each prefers to point like its neighbours. No one gives orders. And yet areas grow, first small, then larger and larger.', reset: true, speed: 0.6, cam: { az: 20, el: 46, dist: 0.9, turn: 1.5 }, show: ['m', 'E'], holds: r => +r.E < -1.5 },
        { title: 'Which side wins', say: 'Which side wins in the end is an accident. That one of them wins sooner or later is almost certain in this small model. In iron, too, neighbours line up like this, and opinions spread much like this as well. Order needs no boss.', skip: 20, cam: { az: 0, el: 58, dist: 0.85, turn: 1 }, show: ['m', 'E'], chart: 'm', holds: r => +r.E < -1.7 },
      ] },
    ],
    yours: { text: 'Heat the little magnets. From which temperature does order no longer have a chance?', keys: ['T', 'h', 'start'] },
    deep: `The law behind it is that of large numbers. Jakob Bernoulli worked on it for twenty years; it appeared in 1713, after his death. If you throw a coin $N$ times, the number of heads typically strays by

$$\\sigma = \\frac{\\sqrt{N}}{2}$$

With 100 throws that is 5, or 5 percent. With a million it is 500, only 0.05 percent. The absolute error grows, the relative one shrinks. In a gram of matter there are so many atoms that the rest is no longer measurable. That is why pressure and temperature seem so steady.

Radioactive decay is even purer chance than dice. With a die you could calculate the result if you knew the throw exactly. For an atom, as far as we know, there is nothing to know. Two identical atoms of the same age can behave differently, and nobody has ever found a reason why.

A common mistake: the crowd does not become even because chance makes up for its mistakes. After five heads in a row tails is no more likely than before. The coin has no memory. The five heads are simply diluted among the many throws that follow.

With magnets one thing is added: they influence each other. Then something new can arise that no single one has, order over large distances.`,
    ask: { q: 'A coin has come up heads five times in a row. What is the chance of heads on the next throw?', a: ['Less than one half', 'Exactly one half', 'More than one half'], right: 1, why: 'The coin has no memory. The law of large numbers does not balance out, it only dilutes.' },
    src: ['bernoulli', 'nubase', 'onsager', 'phys3'],
    sums: [['a billion you', 1e9], ['Now thousands', 1000], ['ten thousand years', 'nubase'], ['5,700 years', 'nubase'], ['11,400', 2 * 5700], ['More than 65,000', 256 ** 2], ['twenty years', 'bernoulli'], ['1713', 'bernoulli'], ['100 throws', 100], ['is 5, or', Math.sqrt(100) / 2], ['5 percent. With', ((Math.sqrt(100) / 2) / 100) * 100], ['a million it', 1e6], ['500, only', Math.sqrt(1e6) / 2], ['0.05 percent', (Math.sqrt(1e6) / 2 / 1e6) * 100]],
    also: ['dot-by-dot', 'magnet-makes-up-its-mind', 'past-looks-different'],
  },
  {
    id: 'what-stays-the-same', theme: 'maths', title: 'What stays the same', level: 3,
    line: 'In 1918 Emmy Noether found out why there are things in nature that never become more or less.',
    thread: 'Wherever nature does not care about a smooth change, something is preserved. The two are one and the same.',
    acts: [
      { lab: 'rink', set: { view: 'dish', sq: 1 }, here: 'In a round dish the swing around the middle is preserved.', shots: [
        { title: 'A round dish', say: 'A ball rolls in a round dish. Its path looks confused. But one number never moves: speed times distance from the middle, only the sideways part counted. It is {L:3} and stays so.', reset: true, cam: { az: 0, el: 72, dist: 1.05 }, show: ['L', 'lo', 'hi'], chart: 'L', holds: r => +r.hi - +r.lo < 0.001 },
        { title: 'Squash it', say: 'Now the dish is a little oval. All other laws are the same, but the number begins to waver. Why? A round dish looks the same however you turn it. This one does not. With the symmetry the constancy is gone.', set: { sq: 1.6 }, reset: true, cam: { az: 25, el: 50, dist: 1.1, turn: 1 }, show: ['L', 'lo', 'hi'], chart: 'L', secs: 13, holds: r => +r.hi - +r.lo > 0.3 },
      ] },
      { lab: 'gravity', set: { setup: 'orbit', third: false, m1: 1, m2: 0.3, d: 1.5, v: 0.85, g: 1, scheme: 'yoshida4', dt: 0.0005, vec: true, well: true }, here: 'Because the laws are the same today and tomorrow, energy remains.', over: 'There are more such pairs. The most important one has to do with time.', shots: [
        { title: 'The same tomorrow', say: 'Two stars. Near they are fast, far away slow, yet the energy stays: in this calculation it has changed by less than a millionth. The reason is that gravity works today exactly as it did yesterday.', reset: true, skip: 4, cam: { az: 20, el: 34, dist: 1, turn: 2 }, show: ['v', 'dE'], chart: 'sep', holds: r => Math.abs(+r.dE) < 1e-6 },
        { title: 'The same everywhere', say: 'And because space is the same everywhere, momentum stays. Because it is the same in all directions, rotation stays. If something here were to vanish, somewhere a law would be uneven.', cam: { az: 60, el: 30, dist: 1.05, turn: 2 }, show: ['dL', 'dE'], holds: r => Math.abs(+r.dL) < 1e-6 },
      ] },
      { lab: 'particles', set: { view: 'judge', re: 'beta0' }, here: 'Energy was missing. So there had to be another particle.', over: 'How far can you trust such a rule? In 1930 it was put to a hard test.', shots: [
        { title: 'Something is missing', say: 'A neutron falls apart into a proton and an electron, and that is all? The balance says no, the row for leptons does not fit. In the experiments energy was missing, too. Some physicists were ready to give up its law.', reset: true, skip: 1.5, cam: { at: 'Balance', az: 8, el: 10, dist: 1.6 }, show: ['ok', 'why'], holds: r => r.ok !== 'allowed' },
        { title: 'Trust the rule', say: 'Wolfgang Pauli preferred to trust the rule and postulated an invisible particle that carries off the rest. In 1956 it was found: the neutrino. What stays the same is a better guide than what we see.', set: { re: 'beta' }, reset: true, skip: 1.5, cam: { az: 6, el: 12, dist: 1.1, turn: 0.4 }, show: ['ok', 'free'], holds: r => r.ok === 'allowed' },
      ] },
    ],
    yours: { text: 'Try the other processes on the balance. Which rule forbids that the proton falls apart?', keys: ['re'] },
    deep: `Emmy Noether proved in 1918: to every continuous symmetry of the laws belongs a quantity that is preserved. The most important pairs are

- same at all times: energy
- same at all places: momentum
- same in all directions: angular momentum
- same for every phase of the electron’s wave: electric charge

She worked in Göttingen for years without pay, because women were not allowed to become professors. David Hilbert protested: the senate was, after all, not a bathhouse. In 1933 she was dismissed because she was Jewish, and went to the USA.

For simple cases you can see the connection directly. If the energy does not depend on the place $x$, then no force acts, because a force is the slope of the energy:

$$F = -\\frac{dE}{dx} = 0 \\quad\\Rightarrow\\quad \\frac{dp}{dt} = 0$$

The reverse is also instructive. The universe expands, so it is not the same at all times. And indeed light on its way through space loses energy, without anybody getting it. For the universe as a whole the law of energy does not hold in its simple form.

Modern physics goes the other way round. One looks for symmetries first and derives the forces from them. All the known forces can be described in this way.`,
    ask: { q: 'Why is energy preserved, according to Noether?', a: ['Because space is empty', 'Because the laws of nature are the same at all times', 'Because energy is a substance'], right: 1, why: 'If gravity were weaker on Mondays, you could lift water then and let it fall on Tuesday. Energy out of nothing would be possible.' },
    src: ['noether', 'mactutor', 'brown', 'reines', 'weinbergcc', 'pdg'],
    sums: [['1918 Emmy', 'noether'], ['less than a millionth', 1e-6 * 0.75], ['1930', 'brown'], ['1956', 'reines'], ['1918: to', 'noether'], ['1933', 'mactutor']],
    also: ['round-dish', 'energy-only-changes', 'what-may-happen'],
  },
  {
    id: 'straight-in-a-curved-world', theme: 'maths', title: 'Straight lines in a curved world', level: 3,
    line: 'Two people walk straight ahead side by side and yet meet. Nobody pulled them. Gravity could be just like this.',
    thread: 'Straight means: never turning off. In a curved world even straight ways bend towards each other.',
    acts: [
      { lab: 'surface', set: { mode: 'param', X: 'cos(u) sin(v / 2)', Y: 'sin(u) sin(v / 2)', Z: '−cos(v / 2)', u1: 2, v1: 1, mesh: true, ramp: 'ice' }, here: 'On a ball all ways north meet at the pole.', shots: [
        { title: 'Two walkers', say: 'Two people start at the equator, a little apart, and both walk due north. At the start their ways run side by side. Neither of them ever turns off, not one step to the left or right.', ramp: { v1: [0.5, 1.3] }, cam: { az: 30, el: 10, dist: 1, turn: 4 }, secs: 12, holds: (r, p) => +p.v1 > 1.29 },
        { title: 'And yet they meet', say: 'But they come closer and closer, and at the pole they bump into each other. As if a force had pulled them together. There was none. The ground under their feet is curved, that is all.', ramp: { v1: [1.3, 2] }, cam: { az: 60, el: 45, dist: 0.9, turn: 4 }, secs: 12, holds: (r, p) => +p.v1 > 1.99 },
      ] },
      { lab: 'orbits', set: { body: 'earth', h: 420, v: 1, gamma: 0, inc: 51.6, j2: false, warp: '600', dv: 100 }, here: 'In orbit nobody feels a force.', over: 'That was Einstein’s thought in 1907: perhaps gravity is no force either.', shots: [
        { title: 'Nobody feels anything', say: 'The space station races around the Earth at {v:3} kilometres per second. The people inside float. Scales on board show nothing. For them everything goes straight on, without turning.', reset: true, cam: { az: 20, el: 30, dist: 1, turn: 2 }, show: ['v', 'T'], holds: r => Math.abs(+r.v - 7.66) < 0.05 },
        { title: 'Straight ahead', say: 'So perhaps they really fly straight, straight through a space and a time that the Earth has curved. We on the ground are the ones who are constantly being pushed off our straight way, by the floor.', cam: { at: 'Satellite', az: 40, el: 24, dist: 1.4, turn: 1 }, show: ['h'], holds: r => Math.abs(+r.v - 7.66) < 0.05 },
      ] },
      { lab: 'curved', set: { view: 'light', b: 22 }, here: 'Even light, which weighs nothing, takes the bend.', over: 'Can this be tested? Send something that has no weight at all: light.', shots: [
        { title: 'Light takes the bend', say: 'Light always takes the straightest way. Close to a mass even that is bent, here by {turn:2} degrees. At the edge of our Sun it is only {sun:3} seconds of arc, as wide as a coin three kilometres away.', ramp: { b: [22, 9] }, cam: { az: 10, el: 48, dist: 1 }, show: ['turn', 'sun'], secs: 13, holds: r => Math.abs(+r.sun - 1.751) < 0.005 && +r.turn > 15 },
        { title: 'Twice as much', say: 'If light were simply a falling stone, it would be only half as much. In 1919 it was measured during a solar eclipse, and Einstein was right. Overnight he was famous all over the world.', cam: { az: 25, el: 34, dist: 1.05, turn: 0.8 }, show: ['sun', 'half'], holds: r => Math.abs(+r.half - +r.sun / 2) < 0.001 },
      ] },
    ],
    yours: { text: 'Send the light closer and closer past the mass. How far can you turn it round?', keys: ['b', 'view'] },
    deep: `A straightest line on a curved surface is called a geodesic. On a ball these are the great circles. That is why aircraft from Frankfurt to San Francisco fly over Greenland: on the map it looks like a detour, on the globe it is the shortest way.

You can notice curvature without leaving the surface. In a triangle on a ball the angles add up to more than 180 degrees. Carl Friedrich Gauss developed this idea in 1827, Bernhard Riemann extended it to any number of dimensions in 1854. Einstein only had to pick it up.

For gravity one surprising thing is added. What makes an apple fall is almost entirely the curvature of time, not of space. Below, time runs a little slower than above. The straightest way through such a time leads downwards.

For a ray of light that passes a mass $M$ at the distance $b$, theory says

$$\\alpha = \\frac{4GM}{c^2 b}$$

One half comes from time, the other from space. At the edge of the Sun that makes 1.75 seconds of arc. Radio telescopes have confirmed the value to within about one part in ten thousand.

Whether space and time “really” are curved or only behave as if they were is a question of taste. The equations are the same.`,
    ask: { q: 'Why does an astronaut in the space station float?', a: ['There is no gravity up there', 'The astronaut and the station fall together', 'The air pressure is lower'], right: 1, why: 'At this height gravity is still about nine tenths as strong as on the ground. But the station falls along with everything in it.' },
    src: ['einstein07', 'eddington', 'will', 'gauss', 'phys3'],
    sums: [['1907', 'einstein07'], ['three kilometres', (0.02325 / ((1.751 / 3600) * (Math.PI / 180))) / 1e3], ['only half as much', 0.5], ['1919', 'eddington'], ['180 degrees', 180], ['1827', 'gauss'], ['1854', 'gauss'], ['1.75 seconds', ((4 * K.G * K.sun.M) / (K.c ** 2 * K.sun.R)) * (180 / Math.PI) * 3600], ['one part in ten thousand', 'will'], ['about nine tenths', (K.earth.R / (K.earth.R + 420e3)) ** 2]],
    also: ['light-bends', 'falling-round-earth', 'nature-picks-a-path'],
  },
] satisfies Connection[] as Connection[]
