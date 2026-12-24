import * as K from '../constants'
import type { Connection } from '../types'
export default [
  {
    id: 'atom-to-star', theme: 'sizes', title: 'From an atom to a star', level: 1,
    line: 'Why a ball of gas more than a million kilometres wide lives and dies by what happens in the smallest place we know.',
    thread: 'Things that hold together firmly weigh a little less than their parts, and the missing weight is the light of the stars.',
    acts: [
      {
        lab: 'atom', set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'The electron holds on loosely.',
        shots: [
          { title: 'The simplest atom', say: 'This is hydrogen: one electron, spread out like a cloud, around one proton. About three quarters of the ordinary matter in the universe is hydrogen.', cam: { az: 25, el: 16, dist: 1.05, turn: 3 }, show: ['name', 'r'], holds: r => r.an === 0 && r.rn === 0 },
          { title: 'A loose grip', say: 'To pull the electron away takes {ion:3} electronvolts. Fire, food and batteries live on even smaller steps. It is far too little to run a star.', cam: { az: 60, el: 12, dist: 0.5, turn: 3 }, show: ['ion'], chart: 'lev', holds: r => Math.abs(+r.ion - 13.6) < 0.05 },
        ],
      },
      {
        lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'The parts of the nucleus hold on half a million times harder.',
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

Why are nuclei bound half a million times more firmly than electrons? Two reasons work together. The strong force between protons and neutrons is much stronger than the electric force, and the nucleus is tens of thousands of times smaller. Squeezing something into a smaller space needs more energy of motion, and the force has to match it.

The curve in the second laboratory explains the rest. It rises steeply at the light side, is highest near iron and nickel, and falls gently towards uranium. That is why light nuclei give energy when they join, and very heavy ones when they split. Strictly, nickel-62 is bound a little more firmly than iron-56.`,
    ask: { q: 'Why can a star not live on iron?', a: ['Iron is too heavy to move', 'Joining iron nuclei costs energy and gives none', 'There is too little iron', 'Iron does not burn in air'], right: 1, why: 'Iron sits near the top of the curve. Every step away from it, up or down in size, needs energy from outside. The core then has nothing left to hold it up.' },
    src: ['codata', 'ame', 'astro', 'bio'],
sums: [['more than a million kilometres', 2 * K.sun.R / 1e3], ['four million', K.sun.L / K.c ** 2 / 1e3], ['tens of thousands of times', K.a0 / 0.84e-15], ['About three quarters', 'astro'], ['half a million times', 7.074e6 / K.Ry], ['0.7 percent', (1 - 4.002602 / (4 * 1.00782503)) * 100], ['3.83 × 10²⁶', K.sun.L], ['4.3 million', K.sun.L / K.c ** 2 / 1e3], ['2 × 10²⁷', K.sun.M / 1e3], ['20 Suns', 20], ['ten billion years', (0.1 * 0.0071 * K.sun.M * K.c ** 2) / K.sun.L / K.year]],
    also: ['why-stars-shine', 'how-a-star-explodes'],
  },
  {
    id: 'you-to-edge', theme: 'sizes', title: 'From you to the edge of everything', level: 1,
    line: 'Four steps lead from your own body to the web of galaxies. On the way, one force takes over.',
    thread: 'The larger a thing is, the more its shape is decided by one force alone: gravity.',
    acts: [
      { lab: 'anatomy', set: { skeletal: true, muscular: true, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }, here: 'Bones and muscles hold you up. Your own gravity is far too weak to matter.', shots: [
        { title: 'The first ruler', say: 'Start with yourself. You are between one and two metres tall, and muscles, bones and tendons keep your shape. What holds them together is electricity between atoms, not gravity.', cam: { az: 15, el: 4, dist: 1, turn: 5 }, holds: r => +r.n > 300 },
      ] },
      { lab: 'planets', set: { view: 'line', set: 'rocky', size: true, by: 'r', spin: true }, here: 'Gravity has pressed the rock into a ball.', over: 'Step back until your whole country fits into one look, and then the whole planet.', shots: [
        { title: 'A ball of rock', say: 'From here to the centre of the Earth it is {Earth} kilometres. At this size rock behaves like dough: over millions of years its own weight presses every large bump flat.', cam: { at: 'Earth', az: 10, el: 8, dist: 2.2, turn: 2 }, show: ['Earth', 'Mars'], holds: r => +r.Earth > 6360 && +r.Earth < 6380 },
      ] },
      { lab: 'solar', set: { focus: 'neptune', scale: 'true', date: '2027-03-01', rate: 0.0417, orbits: true, labels: true, small: false, craft: false, belt: false, stars: true }, here: 'One star keeps eight planets on their paths.', over: 'Now away from the Earth, past all the planets, to the last of them.', shots: [
        { title: 'Neptune', say: 'Light from the Earth has been on its way for {lt:3} minutes when it arrives here. One star far behind us still holds this planet, across almost nothing at all.', cam: { az: 30, el: 12, dist: 1, turn: 4 }, show: ['dE', 'lt'], holds: r => +r.lt > 235 && +r.lt < 262 },
      ] },
      { lab: 'galaxy', set: { type: 'barred', arms: 2, pitch: 15, kind: 'wave', dark: true, sun: true, neb: true }, here: 'A hundred billion stars circle their common centre.', over: 'The next step needs patience. The nearest star after the Sun is four light-years away. Go on until you see them all together.', shots: [
        { title: 'Our galaxy', say: 'The Sun is one of more than a hundred billion stars in this disc. It moves at {v:3} kilometres per second and still needs {P:3} million years for one lap.', cam: { az: 14, el: 34, dist: 1, turn: 2 }, show: ['v', 'P'], holds: r => +r.v > 215 && +r.v < 245 },
        { title: 'The part you cannot see', say: 'The stars alone are too light to hold themselves at this speed. Most of the weight that keeps the galaxy together is dark, and nobody knows what it is made of.', cam: { az: 50, el: 18, dist: 0.7, turn: 2 }, show: ['v2'], chart: 'rot', holds: r => +r.v2 > 195 },
      ] },
      { lab: 'cosmos', set: { age: 13.8, grow: false, mix: 'real', box: 200, slab: false, turn: 1 }, here: 'Gravity has pulled matter into a web, and space itself grows.', over: 'One last step. Now every point is not a star but a place where whole galaxies gather.', shots: [
        { title: 'The web', say: 'Threads and knots of matter, with great empty rooms between them. Gravity has drawn this pattern in {age:3} billion years, starting from an almost even fog.', play: false, cam: { az: 45, el: 14, dist: 0.9, turn: 2.5 }, show: ['age', 'dense'], holds: r => Math.abs(+r.age - 13.8) < 0.1 && +r.dense > 4 },
        { title: 'No edge', say: 'Is there an edge? Only for our eyes. Light from further away has not had time to reach us. Someone out there would see a similar web, with themselves in the middle.', play: false, cam: { az: 80, el: 20, dist: 0.6, turn: 3 }, holds: (r, p) => +r.size > 99 && +p.box === 200 },
      ] },
    ],
    yours: { text: 'Run the age of the universe back and forth. When do you first see the web?', keys: ['age', 'box', 'slab'] },
    deep: `You need surprisingly few steps to cross everything. From a person to the Earth it is a factor of about seven million. From the Earth to the orbit of Neptune it is a factor of several hundred thousand, and from there to the width of the Milky Way a hundred million. The part of the universe we can see is then only about a million times larger than our galaxy.

Along the way, one force takes over. The electric force is enormously stronger than gravity, but it has two signs, and in large bodies the plus and the minus cancel almost perfectly. Gravity only adds up. So a stone keeps the shape it was broken into, while everything above a few hundred kilometres is pulled into a ball, and everything larger still is arranged by gravity alone.

The edge is an edge in time. Light travels at a fixed speed and the universe has an age, so there is a farthest place from which light can have reached us. What lies behind it we do not know. Nothing we have measured suggests that the universe stops there.`,
    ask: { q: 'Why does gravity shape galaxies although the electric force is far stronger?', a: ['The electric force does not act in empty space', 'Plus and minus cancel in large bodies, but gravity only adds up', 'Galaxies are too cold for electricity'], right: 1, why: 'Every large body holds nearly equal amounts of positive and negative charge. There is no negative mass to cancel gravity.' },
    src: ['planets', 'astro', 'plancksat', 'rubin'],
    sums: [['millions of years', 'astro'], ['more than a hundred billion stars', 'astro'], ['A hundred billion stars', 'astro'], ['about seven million', 2 * K.earth.R / 1.7], ['several hundred thousand', (2 * 30.07 * K.AU) / (2 * K.earth.R)], ['a hundred million', (1e5 * K.ly) / (2 * 30.07 * K.AU)], ['a million times larger', 93e9 / 1e5], ['a few hundred kilometres', 'astro']],
    also: ['solar-system-is-empty', 'universe-grew-a-web'],
  },
  {
    id: 'how-deep', theme: 'sizes', title: 'How deep does it go', level: 2,
    line: 'Water into atoms, atoms into nuclei, nuclei into quarks. Four doors, and behind the last one we do not know.',
    thread: 'Every time we looked closer with more energy, something that seemed simple turned out to have parts.',
    acts: [
      { lab: 'molecule', set: { smiles: 'O', style: 'space', h: true, labels: false, spin: false }, here: 'Atoms, held together by shared electrons.', shots: [
        { title: 'Water', say: 'This is water, the smallest amount there can be: {n} atoms. Take one of them away and you have something else, with other properties.', cam: { az: 10, el: 20, dist: 1, turn: 6 }, show: ['formula', 'n'], holds: r => +r.n === 3 },
      ] },
      { lab: 'atom', set: { mode: 'element', el: 8, cut: true, count: 60000 }, here: 'Electrons in shells around a core.', over: 'The large red ball was oxygen. Look inside that ball.', shots: [
        { title: 'Shells of electrons', say: 'Oxygen is eight electrons around a nucleus. Two sit close to it, six further out, and those six decide what oxygen does with the rest of the world.', cam: { az: 20, el: 20, dist: 0.9, turn: 4 }, holds: (r, p) => +p.el === 8 && p.mode === 'element' },
        { title: 'The dot in the middle', say: 'And the nucleus? It is there, in the centre, drawn far too large. If this cloud were a stadium, the nucleus would be a pea on the grass. It holds 99.97 percent of the weight.', cam: { az: 45, el: 12, dist: 0.35, turn: 4 }, holds: (r, p) => +p.el === 8 },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'deep', stable: true }, here: 'Protons and neutrons, packed like marbles in a bag.', over: 'Down into the pea.', shots: [
        { title: 'Every kind there is', say: 'A nucleus is made of protons and neutrons. This landscape shows nearly every mixture that is known. Only those at the bottom of the valley last. The others change until they reach it.', cam: { az: 30, el: 56, dist: 1, turn: 2 }, holds: r => Math.abs(+r.he - 7.074) < 0.01 },
      ] },
      { lab: 'particles', set: { view: 'proton', anti: false, who: 'none' }, here: 'Quarks, held by the strong force.', over: 'And now into a single proton.', shots: [
        { title: 'Three in a crowd', say: 'Shoot fast electrons at a proton and some bounce back hard. There are smaller things in it: quarks. They weigh only {share:2} percent of the proton. The rest is energy of motion and of the force between them.', cam: { at: 'Quarks', az: 10, el: 10, dist: 3, turn: 1 }, show: ['q', 'p', 'share'], holds: r => +r.share > 0.8 && +r.share < 1.2 },
        { title: 'The last page, so far', say: 'These are the pieces nobody has been able to split. Electrons and quarks have been tested down to less than a ten-thousandth of the size of a proton. That does not prove that they are the end.', set: { view: 'table' }, cam: { az: 6, el: 8, dist: 1.02, turn: 0.5 }, show: ['n'], holds: r => +r.n === 17 },
      ] },
    ],
    yours: { text: 'Touch a particle in the table and see who found it, when, and what it does.', keys: ['who', 'anti'] },
    deep: `Looking at something small needs a probe that is even smaller. Every particle is also a wave, and its wavelength shrinks when its momentum grows:

$$\\lambda = \\frac{h}{p}$$

Visible light has waves of about 500 nanometres, more than a thousand times too long for an atom. X-rays show atoms. To see a nucleus you need particles of many million electronvolts, and to see quarks thousands of millions. That is why the machines for the smallest things are the largest ones we have.

Two of these doors were opened by the same surprise. In 1911 Ernest Rutherford explained why a few alpha particles bounced straight back from a thin gold foil: the atom had a hard core. In the late 1960s fast electrons bounced off something hard inside the proton.

The story may go on, or it may stop here. In our best theory electrons and quarks are points without a size. Experiments agree down to about $10^{-19}$ metres. Below that, nobody has looked.`,
    ask: { q: 'Why do we need huge machines to see the smallest things?', a: ['Small things need more room', 'Only fast particles have waves short enough', 'Large machines are more precise'], right: 1, why: 'The wavelength of a particle shrinks as its momentum grows. Without a wave shorter than the object, nothing about its shape comes back.' },
    src: ['pdg', 'chem', 'ame', 'debroglie', 'feynman'],
    sums: [['99.97 percent', (1 - (8 * K.me) / (15.9949 * K.u)) * 100], ['less than a ten-thousandth', 1e-19 / (2 * 0.84e-15)], ['500 nanometres', 'chem'], ['more than a thousand times', 500e-9 / 4e-10], ['many million', 'pdg'], ['thousands of millions', 'pdg'], ['1911', 'pdg'], ['1960s', 'pdg'], ['10⁻¹⁹', 'pdg']],
    also: ['seventeen-pieces', 'weight-of-a-proton'],
  },
  {
    id: 'round-things', theme: 'sizes', title: 'Why drops and planets are round', level: 1,
    line: 'A raindrop, the heart of an atom and the Earth have the same shape, and nobody shaped them.',
    thread: 'When the parts of a heap pull on each other, the ball wins, because no other shape brings the parts so close together.',
    acts: [
      { lab: 'matter', set: { T: 75, rho: 0.4, cells: 5, th: true, color: 'order', size: 0.85 }, here: 'Atoms at the surface miss half their neighbours, so the surface shrinks.', shots: [
        { title: 'A drop is born', say: 'Here a gas has cooled, and its atoms gather in strands and lumps. With enough room and time they become a ball. Inside a drop each has neighbours on all sides. At the surface some are missing, and that costs energy.', reset: true, skip: 17, cam: { az: 70, el: 12, dist: 0.9, turn: 3 }, show: ['nb', 'state'], holds: r => /drop/.test(String(r.state)) },
        { title: 'The cheapest shape', say: 'So the drop keeps its surface as small as it can. Of all shapes with the same content the ball has the smallest skin. Nobody plans it. Every atom just takes the place with more neighbours.', cam: { az: 100, el: 20, dist: 0.7, turn: 3 }, holds: r => +r.nb > 4 },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'Protons and neutrons feel the same shortage at the surface.', over: 'The same happens inside every atom, in the smallest drops there are.', shots: [
        { title: 'Drops of nuclear matter', say: 'The orange line in the chart treats every nucleus as a drop with a skin and a charge. That simple idea comes very close to what was measured. Small nuclei are held badly because they are almost all skin.', cam: { az: 0, el: 30, dist: 0.8, turn: 2 }, show: ['he', 'fe'], chart: 'be', holds: r => +r.fe > +r.he + 1.5 },
      ] },
      { lab: 'planets', set: { view: 'line', set: 'rocky', size: true, by: 'g', spin: true }, here: 'Here gravity does the work, and it needs size.', over: 'A planet is held together by gravity, not by neighbours. The shape comes out the same.', shots: [
        { title: 'Heavy enough to flow', say: 'A mountain is a bump that has not been pressed flat yet. On Earth, with {Earth:3} metres per second squared, about ten kilometres is the limit. Then the rock at its foot gives way.', cam: { at: 'Earth', az: 10, el: 10, dist: 2.4, turn: 2 }, show: ['Earth', 'Mars'], holds: r => Math.abs(+r.Earth - 9.82) < 0.03 },
        { title: 'Weaker pull, taller mountains', say: 'Mars pulls with only {Mars:3}. Its highest volcano rises more than 20 kilometres. And below a few hundred kilometres gravity loses altogether: small asteroids look like potatoes.', cam: { at: 'Mars', az: -15, el: 8, dist: 2, turn: 3 }, show: ['Earth', 'Mars'], chart: 'cmp', holds: r => +r.Mars / +r.Earth < 0.4 },
      ] },
    ],
    yours: { text: 'Compare the pull of gravity on moons and planets. On which of them could mountains grow highest?', keys: ['set', 'by'] },
    deep: `Two different forces lead to the same shape. In a drop, atoms attract only their nearest neighbours. An atom at the surface has fewer of them and is held less firmly, so every bit of surface costs energy. This cost is called surface tension. A drop of water settles into the shape with the least surface, and mathematicians have proved that this is the ball.

In a planet, every part attracts every other part, near or far. The energy is lowest when all of them are as close to the centre as possible, and again that is a ball. But rock is stiff. Gravity has to be strong enough to break it, and that takes a body of a few hundred kilometres. For ice, which is weaker, somewhat less is enough.

Neither ball is perfect. A falling raindrop of some millimetres is flattened by the air below it. The Earth turns, and the turning makes its equator 21 kilometres further from the centre than its poles. Many heavy nuclei are not round either but slightly stretched, like a rugby ball.`,
    ask: { q: 'Why are small asteroids not round?', a: ['They spin too fast', 'Their gravity is too weak to break the rock', 'They are too young'], right: 1, why: 'Only the weight of a large body can make solid rock flow into a ball. Below a few hundred kilometres the stiffness of the rock wins.' },
    src: ['planets', 'ame', 'feynman', 'astro'],
    sums: [['about ten kilometres', 8.849], ['more than 20 kilometres', 21.9], ['a few hundred kilometres', 'astro'], ['21 kilometres', 6378.137 - 6356.752]],
    also: ['how-a-drop-is-born', 'planets-in-line'],
  },
  {
    id: 'small-stays-cold', theme: 'sizes', title: 'Why cells are small and planets stay warm', level: 2,
    line: 'Crossing twice the distance takes four times as long. This one rule limits a cell and keeps a planet warm.',
    thread: 'Whatever wanders by chance, a molecule or warmth, needs a time that grows with the square of the way.',
    acts: [
      { lab: 'cell', set: { view: 'cell', focus: 'all', cut: true, skeleton: false, names: false, size: 20 }, here: 'Oxygen has to wander in from the skin.', shots: [
        { title: 'A quick delivery', say: 'This cell is {p.size} micrometres wide. Oxygen that enters through its skin drifts to the centre in {to2}. No pump is needed, chance is fast enough.', cam: { az: 35, el: 26, dist: 1, turn: 3 }, show: ['to2', 'sv'], holds: r => +r.to2raw < 0.02 },
        { title: 'Ten times wider', say: 'Make it ten times wider and the way takes a hundred times as long: {to2}. Meanwhile the inside goes hungry, for there is a thousand times more of it and only a hundred times more skin.', set: { size: 200 }, cam: { az: 60, el: 20, dist: 0.7, turn: 3 }, show: ['to2', 'sv'], chart: 'diff', holds: r => +r.to2raw > 0.7 && +r.to2raw < 1 },
      ] },
      { lab: 'heat', set: { mat: 'glass', mat2: 'same', init: 'spot', hot: 200, left: 'ins', right: 'ins', power: 0 }, here: 'Warmth wanders in the same way.', over: 'Warmth has no goal either. It is passed on from atom to atom, back and forth.', shots: [
        { title: 'Heat on the move', say: 'In glass, which is not far from rock, warmth needs {tau} to cross this small plate. Its spreading follows the same law as the oxygen: twice the way, four times the time.', reset: true, speed: 0.06, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['tau', 'alpha'], chart: 'cut', holds: r => /h|min/.test(String(r.tau)) },
      ] },
      { lab: 'planets', set: { view: 'inside', body: 'earth', by: 'r', spin: true }, here: 'Rock is so thick here that the warmth of the beginning is still inside.', over: 'Now take a piece of rock as large as a world.', shots: [
        { title: 'Too thick to cool', say: 'If heat could only wander, it would need far longer than the age of the universe to get out of here. The Earth helps itself: the mantle slowly turns over like thick soup. It is still hot inside.', cam: { az: -52, el: 14, dist: 1, turn: 2 }, show: ['sure'], holds: (r, p) => p.body === 'earth' },
        { title: 'Small worlds go cold', say: 'The Moon is a quarter as wide. It has much more skin for its content, and it cooled faster. Its great volcanoes fell silent long ago. Size keeps a planet alive.', set: { body: 'moon' }, cam: { az: -40, el: 18, dist: 1, turn: 2 }, show: ['sure'], holds: (r, p) => p.body === 'moon' },
      ] },
    ],
    yours: { text: 'Cut open other worlds. Which of them still have something liquid inside?', keys: ['body'] },
    deep: `A thing that wanders by chance goes forward as often as back. After a hundred steps it is on average only ten steps from its start. To get twice as far it needs four times as many steps. For heat and for molecules this gives the same formula:

$$t \\approx \\frac{L^2}{D}$$

$L$ is the way and $D$ says how quickly the thing spreads. For oxygen in water $D$ is about $2\\times10^{-9}$ square metres per second, for warmth in rock about $10^{-6}$.

Put in the numbers. Ten micrometres take oxygen well under a tenth of a second. Ten centimetres would take it two months. This is a rough rule. Depending on the shape it goes several times faster. That is why most larger animals have blood, gills or lungs. Jellyfish and flatworms do without, because their living layers are thin.

For the Earth, with $L$ of 6,371 kilometres, warmth alone would need about a thousand billion years. The mantle does move, which speeds things up a great deal. Even so the Earth has kept a good part of the heat of its birth, and radioactive atoms add new heat all the time.`,
    ask: { q: 'A cell grows three times as wide. How much longer does oxygen need to its centre?', a: ['Three times', 'Nine times', 'Twenty-seven times'], right: 1, why: 'The time grows with the square of the way: three times three is nine.' },
    src: ['numbers', 'bio', 'planets', 'phys2'],
    sums: [['Twenty-seven times', 3 ** 3], ['a hundred times as long', 100], ['a thousand times more', 1000], ['a hundred times more skin', 100], ['After a hundred steps', 100], ['2 × 10⁻⁹', 'numbers'], ['10⁻⁶', 'phys2'], ['two months', 'numbers'], ['6,371 kilometres', K.earth.R / 1e3], ['about a thousand billion years', K.earth.R ** 2 / 1e-6 / K.year]],
    also: ['why-cells-are-small', 'metal-feels-cold'],
  },
  {
    id: 'never-touch', theme: 'sizes', title: 'Nothing ever quite touches', level: 2,
    line: 'Two steel balls click together. Look closely enough, and there is no moment at which anything meets.',
    thread: 'What we call touching is a push between clouds of electrons that refuse to share the same state.',
    acts: [
      { lab: 'collisions', set: { mode: 'cradle', lift: 1, e: 1, cm: false }, here: 'A hard click, or so it seems.', shots: [
        { title: 'Click', say: 'One ball comes in, one ball goes out. Momentum and energy pass through the row in an instant. It looks as if the balls touch.', reset: true, cam: { az: 14, el: 12, dist: 0.9, turn: 2 }, show: ['P', 'K'], holds: (r, p) => p.mode === 'cradle' && +r.K > 0 },
      ] },
      { lab: 'matter', set: { T: 40, rho: 1.68, cells: 5, th: true, color: 'order', size: 0.85 }, here: 'Atoms keep their distance and tremble.', over: 'Go into the metal, to the atoms at the place where the balls meet. Atoms of argon stand in for them here.', shots: [
        { title: 'A fixed distance', say: 'Here are atoms of a solid. Each has about {nb:2} neighbours, all at the same distance. Pull them apart and they attract each other. Push them closer and they resist, more and more steeply.', reset: true, skip: 3, cam: { az: 29, el: 18, dist: 0.9, turn: 3 }, show: ['nb', 'state'], chart: 'g', holds: r => r.state === 'solid' && +r.nb > 11 },
        { title: 'A wall without a wall', say: 'There is no hard shell anywhere. The balls are pictures of a distance. And yet it takes enormous pressure to squeeze a solid by even one percent.', cam: { az: 50, el: 12, dist: 0.5, turn: 3 }, holds: r => r.state === 'solid' },
      ] },
      { lab: 'crowds', set: { kind: 'fermions', N: 35, T: 0.05 }, here: 'Two electrons never take the same state.', over: 'Why do they resist? The reason lies with the electrons, and it is one of the strangest rules in nature.', shots: [
        { title: 'One seat, one electron', say: 'Every ball is an electron, every place a possible state. However cold it gets, the most ever found in one place is {most}. Whoever comes later has to go higher, and that costs energy.', reset: true, cam: { at: 'Edge', az: 15, el: 12, dist: 1.7 }, show: ['most', 'top'], holds: r => +r.most === 1 && +r.top <= 6 },
        { title: 'What touching is', say: 'When two clouds of electrons overlap, some electrons must move up to higher places. That is the push you feel in your fingertips. You are sitting on it now.', cam: { az: 40, el: 20, dist: 1.05, turn: 1 }, show: ['most', 'E'], holds: r => +r.most === 1 && +r.E > 2 },
      ] },
    ],
    yours: { text: 'Add electrons one by one. How high does the last one have to climb?', keys: ['N', 'T', 'kind'] },
    deep: `An atom has no edge. Its cloud of electrons gets thinner and thinner with distance. When two atoms come close, their clouds begin to overlap. Two things happen.

First, the electrons repel each other, and the nuclei do so too as soon as the clouds no longer hide them. Second, and more important for the steep rise, electrons obey the rule that Wolfgang Pauli found in 1925: no two of them can be in the same state. States of low energy are already taken, so electrons in the overlap have to move into states of higher energy. The bill grows quickly with every step closer.

In 1967 Freeman Dyson and Andrew Lenard proved that matter keeps its size, and that Pauli’s rule is needed for it. Without Pauli’s rule a stone would collapse and set free a huge amount of energy.

So is it wrong to say that things touch? In daily life it is a fine word. It means: the distance has become so small that the push balances the pressure. For atoms that is roughly the width of one atom.`,
    ask: { q: 'What keeps your hand from sinking into the table?', a: ['Atoms have hard shells', 'Air between hand and table', 'Electrons that cannot share the same states'], right: 2, why: 'When the clouds overlap, electrons have to climb to higher states. The energy for that is the resistance you feel.' },
    src: ['pauli', 'dyson', 'feynman', 'phys3'],
    sums: [['one percent', 'phys3'], ['1925', 'pauli'], ['1967', 'dyson']],
    also: ['never-two-alike', 'crash-cannot-change'],
  },
  {
    id: 'two-metres-of-thread', theme: 'sizes', title: 'Two metres of thread in a cell', level: 1,
    line: 'The DNA in one of your cells is longer than you are tall and fit into a ball that you cannot see.',
    thread: 'Order saves space: a thread that is wound on spools takes up far less room than a tangled one, and can still be read.',
    acts: [
      { lab: 'dna', set: { twist: 1, T: 37, read: false, letters: true, back: true }, here: 'A thread two nanometres thick.', shots: [
        { title: 'A thread with letters', say: 'A short piece of DNA with {n} pairs of letters. It is two nanometres thick and {nm:3} nanometres long. Every pair adds a third of a nanometre.', cam: { az: 10, el: 12, dist: 1, turn: 2 }, show: ['n', 'nm'], holds: r => +r.n === 162 && Math.abs(+r.nm - 55.08) < 0.1 },
        { title: 'Six billion of them', say: 'In a human cell there are about six billion pairs. Laid end to end that is two metres, in every cell that has a nucleus.', cam: { az: 30, el: 6, dist: 0.4, turn: 2 }, holds: r => Math.abs(+r.nm / +r.n - 0.34) < 0.005 },
      ] },
      { lab: 'protein', set: { id: '1aoi', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'Spools of protein, each with less than two turns.', over: 'A thread like that would knot itself at once. So nature uses spools.', shots: [
        { title: 'The spool', say: 'Eight proteins form a drum, and the thread runs around it almost twice. Both strands together show {nt} letters here. Some 30 million of these spools sit in every cell that has a nucleus.', cam: { az: 0, el: 10, dist: 1, turn: 5 }, show: ['ch', 'nt'], holds: r => +r.nt === 292 },
        { title: 'Held by charge', say: 'The thread is negative, the spool is positive. That is enough to hold it, and loose enough to let go when a gene has to be read.', set: { style: 'surface' }, cam: { az: 20, el: 35, dist: 0.9, turn: 5 }, holds: r => +r.ch === 10 },
      ] },
      { lab: 'cell', set: { view: 'cell', focus: 'nucleus', cut: true, skeleton: false, names: true, size: 20 }, here: 'All of it in a nucleus a few thousandths of a millimetre wide.', over: 'Spools line up, the thread forms loops, and the loops go here.', shots: [
        { title: 'The library', say: 'The nucleus. All two metres are in this ball, which is about six thousandths of a millimetre wide. As if you had stowed 23 kilometres of very thin thread in a tennis ball.', cam: { at: 'Nucleus', az: 25, el: 20, dist: 0.5, turn: 4 }, holds: (r, p) => p.focus === 'nucleus' },
        { title: 'And it stays readable', say: 'Before a cell divides, the whole thread is copied within hours, untangled and shared out evenly. It happens in your body millions of times while you listen to this sentence.', set: { focus: 'all' }, cam: { az: 45, el: 26, dist: 1, turn: 4 }, show: ['vol'], holds: r => +r.vol > 4000 && +r.vol < 4400 },
      ] },
    ],
    yours: { text: 'Look at the parts of the cell one by one. Which of them also have DNA of their own?', keys: ['focus', 'cut', 'names'] },
    deep: `The sum is short. A human cell holds two copies of the genome, together about 6.2 billion pairs of letters. Each pair takes 0.34 nanometres along the thread. Multiply, and you get 2.1 metres.

Volume is not the problem. The thread is so thin that it fills only a small part of the nucleus. The problem is order. A loose thread of this length would curl up into a tangle far larger than the nucleus, and nobody could find anything in it.

The first step of packing is the spool you saw, the nucleosome. About 146 pairs wind around eight proteins called histones, and a short free piece leads to the next spool. This makes the thread roughly seven times shorter. Proteins shaped like rings then pull it into loops. How the next levels look inside a living cell is still being studied. An older textbook picture, a regular thick cord, has not been found in most living cells.

The packing also decides what is read. Genes on tightly packed stretches are silent. That is one reason why a skin cell and a nerve cell differ although they hold the same letters.`,
    ask: { q: 'What holds the DNA on its spools?', a: ['Knots', 'Opposite electric charges', 'Pressure from the nucleus'], right: 1, why: 'The backbone of DNA is negative and histones are rich in positive building blocks. Cells loosen the grip by changing those charges.' },
    src: ['numbers', 'bio', 'luger', 'body', 'sender'],
    sums: [['six billion', 6.2e9], ['Six billion', 6.2e9], ['Some 30 million', 6.2e9 / 200], ['a few thousandths', 'numbers'], ['six thousandths', 'numbers'], ['23 kilometres', (2.1 / 6e-6) * 0.067 / 1e3], ['millions of times', 'numbers'], ['6.2 billion', 'numbers'], ['0.34 nanometres', 'numbers'], ['2.1 metres', 6.2e9 * 0.34e-9], ['146 pairs', 'luger']],
    also: ['two-metres-of-dna', 'gene-to-protein'],
  },
  {
    id: 'mostly-nothing', theme: 'sizes', title: 'Mostly nothing', level: 2,
    line: 'Atoms, the Solar System and whole galaxies seem to be empty. But “empty” means something else each time.',
    thread: 'Weight sits in tiny places with wide room between them, and that room is never without a force.',
    acts: [
      { lab: 'atom', set: { mode: 'orbital', n: 2, l: 0, m: 0, Z: 1, count: 100000, cut: true, axes: false }, here: 'The weight sits in the nucleus. The room belongs to the electron.', shots: [
        { title: 'Is an atom empty?', say: 'Nearly all the weight of an atom sits in a dot, here drawn far too large. People say the rest is empty. But look: the electron is a cloud, and it fills the whole room.', cam: { az: 30, el: 16, dist: 0.9, turn: 4 }, show: ['name', 'r'], holds: r => +r.rn === 1 && +r.an === 0 },
        { title: 'Empty of weight, not of force', say: 'So a better word is thin. You cannot walk through a wall because that thin cloud pushes back. For a neutrino, which does not feel the push, a wall really is almost nothing.', cam: { az: 70, el: 10, dist: 0.45, turn: 4 }, chart: 'rad', holds: r => +r.rn === 1 },
      ] },
      { lab: 'solar', set: { focus: 'sun', scale: 'true', date: '2027-03-01', rate: 7, orbits: true, labels: true, small: false, craft: false, belt: false, stars: true }, here: 'Pinheads and cherries around a grapefruit, the last more than 300 metres away.', over: 'It used to be said that an atom is a small Solar System. Compare them.', shots: [
        { title: 'The real thing', say: 'Sun and planets at their true size and distance. You see only lines, because everything else is too small. If the Sun were a grapefruit, the Earth would be a pinhead eleven metres away.', cam: { az: 25, el: 28, dist: 1, turn: 2 }, show: ['year'], holds: (r, p) => p.scale === 'true' || p.scale === true },
        { title: 'Held across nothing', say: 'There is no cloud between them, only a thin wind of particles from the Sun. And yet gravity reaches across all of it and keeps the planets on these lines.', cam: { az: 50, el: 20, dist: 0.6, turn: 3 }, holds: r => +r.v === 0 || r.where === 'Sun' },
      ] },
      { lab: 'collision', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1, n: 9000, color: 'galaxy', paths: false }, here: 'Two galaxies pass through each other, and hardly any stars meet.', over: 'And between the stars it is emptier still. So empty that something strange can happen.', shots: [
        { title: 'Through each other', say: 'Two galaxies with billions of stars run into each other. Hardly two stars will collide. In our neighbourhood, if stars were grapefruits, the next one would be about 3,000 kilometres away.', reset: true, skip: 1.5, speed: 0.2, cam: { az: 30, el: 28, dist: 0.7, turn: 3 }, show: ['sep', 'v'], holds: r => +r.sep < 77 },
        { title: 'And still changed for ever', say: 'No stars collide, but their common gravity pulls both galaxies out of shape. Long tails of stars are thrown out. Empty space is full of gravity.', speed: 0.3, skip: 3.5, cam: { az: 40, el: 40, dist: 1.35, turn: 2 }, show: ['lost', 'sep'], holds: r => +r.lost > 5 },
      ] },
    ],
    yours: { text: 'Let galaxies of different sizes meet. When does the smaller one lose its shape completely?', keys: ['ratio', 'inc1', 'inc2'] },
    deep: `Three kinds of emptiness are mixed up in one word.

An atom is empty only if you count weight. The nucleus holds more than 99.9 percent of it and is tens of thousands of times narrower than the atom. The electron, however, is not a small ball that circles somewhere. Quantum theory describes it as a cloud that fills the whole atom at once. That cloud repels other clouds, and this is what makes matter solid.

The Solar System is empty in the everyday sense. Between the planets there are on average only a few particles in each cubic centimetre, about as many as in the best vacuum on Earth, or fewer. The planets move through it without any noticeable brake.

Galaxies are empty enough to pass through each other. Around the Sun the distance between two stars is some thirty million times the width of a star. If two such galaxies meet, the chance of a direct hit is tiny for every single star. The gas between the stars is different: it does collide, is squeezed together and forms new stars.`,
    ask: { q: 'Why do hardly any stars collide when galaxies meet?', a: ['Stars repel each other', 'The gaps between stars are millions of times wider than the stars', 'Galaxies move too slowly'], right: 1, why: 'The distances are so large compared with the stars that they almost always miss each other. Gravity still changes their paths.' },
    src: ['planets', 'astro', 'phys3', 'codata'],
    sums: [['more than 300 metres', 0.1 * ((30.07 * K.AU) / (2 * K.sun.R))], ['eleven metres', (K.AU / (2 * K.sun.R)) * 0.1], ['billions of stars', 'astro'], ['about 3,000 kilometres', (4.25 * K.ly) / (2 * K.sun.R) * 0.1 / 1e3], ['more than 99.9 percent', (1 - K.me / (K.mp + K.me)) * 100], ['tens of thousands of times', K.a0 / 0.84e-15], ['thirty million times', (4.25 * K.ly) / (2 * K.sun.R)], ['millions of times', (4.25 * K.ly) / (2 * K.sun.R)]],
    also: ['solar-system-is-empty', 'when-galaxies-meet'],
  },
  {
    id: 'grain-of-salt', theme: 'sizes', title: 'What a grain of salt knows', level: 1,
    line: 'One of the two charged atoms in your salt also carries your thoughts.',
    thread: 'Salt is made of atoms that have given or taken one electron, and such charges can build and can signal.',
    acts: [
      { lab: 'crystal', set: { c: 'salt', n: 3, size: 0.35, cell: true, plane: 'none', beam: false }, here: 'Plus and minus take turns, and a cube appears.', shots: [
        { title: 'Inside a grain', say: 'A grain of table salt from the inside. Sodium and chlorine take turns in every direction. Each has exactly {n} neighbours, all of the other kind, {d} ångströms away.', cam: { az: 32, el: 20, dist: 1, turn: 4 }, show: ['n', 'd'], tags: [['Sodium', 'Sodium'], ['Chlorine', 'Chlorine']], holds: r => +r.n === 6 && /2\.82/.test(String(r.d)) },
        { title: 'A cube of cubes', say: 'The pattern repeats every {cell} ångströms, and an ångström is a ten-billionth of a metre. A grain you can pick up with a fingertip repeats it about half a million times along each edge. That is why grains of salt are little cubes.', cam: { az: 20, el: 28, dist: 0.75, turn: 4 }, show: ['cell'], holds: r => /5\.64/.test(String(r.cell)) },
      ] },
      { lab: 'charges', set: { set: 'dipole', q: 1, lines: 26, surf: true, flow: true, test: true, damp: 0.4 }, here: 'One electron has moved over. The rest is attraction.', over: 'Why do they take turns? Look at a single pair.', shots: [
        { title: 'One electron changed hands', say: 'Sodium has given away an electron and is positive. Chlorine has taken it and is negative. Together their charge is {net}. Field lines run from one to the other and pull them together.', reset: true, cam: { az: 10, el: 40, dist: 0.95, turn: 2 }, show: ['net', 'E'], chart: 'v', holds: r => Math.abs(+r.net) < 1e-9 },
      ] },
      { lab: 'nerve', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 100, every: 14 }, here: 'Sodium rushes in, and a signal runs.', over: 'Dissolve the salt in water and the charged atoms are free. Your body uses exactly that.', shots: [
        { title: 'A thought is a wave of salt', say: 'This is a nerve. Outside there is salt water, inside hardly any sodium. When a gate opens, sodium rushes in and the voltage jumps to {peak:2} millivolts.', reset: true, skip: 1.2, speed: 0.22, cam: { az: -14, el: 12, dist: 0.66, turn: 2 }, show: ['V1', 'peak'], chart: 'v', holds: r => +r.peak > 20 },
        { title: 'No salt, no signal', say: 'Close the sodium gates and nothing runs. This is how local anaesthetics work. Your body holds a fairly constant amount of salt for this reason, among others.', set: { na: 0 }, reset: true, skip: 2, speed: 0.4, cam: { az: 0, el: 18, dist: 0.85, turn: 1.5 }, show: ['V1', 'state'], chart: 'v', holds: r => +r.peak < 0 },
      ] },
    ],
    yours: { text: 'Open the sodium gates little by little. How many percent does the nerve need for a signal?', keys: ['na', 'k', 'push'] },
    deep: `Sodium has one electron in its outer shell and chlorine lacks one. When they meet, the electron moves over. What remains are two charged atoms, called ions: sodium with one positive charge, chlorine with one negative.

In the crystal every ion surrounds itself with ions of the other sign. The pattern that fits best for these two sizes is a cube, and a grain of salt splits most easily along its faces. The density you can calculate from this pattern, 2.16 grams per cubic centimetre, is the one you measure for a solid salt crystal.

In water the ions let go of each other, because water molecules crowd around each of them. Now they can move, and a cell can sort them. Pumps in the skin of a nerve cell push sodium out and potassium in. The difference is a store of energy, like a charged battery. For a signal the cell opens tiny gates for a thousandth of a second. Very few ions cross each time, and the pumps restore the difference later.

So salt is not just a spice. Without sodium and potassium no nerve would fire and no muscle would move.`,
    ask: { q: 'Why does a grain of salt look like a cube?', a: ['It is cut that way in the factory', 'Its ions take turns in a cubic pattern', 'Water makes it square'], right: 1, why: 'The pattern of the ions repeats equally in three directions at right angles. The shape of the grain shows the arrangement of its atoms.' },
    src: ['chem', 'bio', 'body', 'numbers'],
    sums: [['a ten-billionth', 1e-10], ['about half a million times', 0.3e-3 / 5.64e-10], ['2.16 grams', (4 * 58.443) / K.NA / (5.6402e-8) ** 3], ['a thousandth of a second', 'body']],
    also: ['why-salt-is-square', 'nerve-fires'],
  },
  {
    id: 'made-of-stars', theme: 'sizes', title: 'The iron in your blood', level: 1,
    line: 'Every breath depends on atoms that were made in stars before the Earth existed.',
    thread: 'Atoms are older than the things they build. They are only borrowed, by stars, stones and people.',
    acts: [
      { lab: 'protein', set: { id: '4hhb', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'Four iron atoms carry the oxygen.', shots: [
        { title: 'What makes blood red', say: 'Haemoglobin fills your red blood cells. It has {ch} chains and {at} atoms in this picture. Only four of them are iron, and everything depends on those four.', cam: { az: 10, el: 15, dist: 1, turn: 5 }, show: ['ch', 'at'], holds: r => +r.ch === 4 },
        { title: 'A seat for oxygen', say: 'Here is one of them, in the middle of a flat ring. Oxygen can sit down on it and get up again. Without the iron your blood could carry only a fraction of the oxygen you need.', cam: { at: 'HEM', az: 20, el: 10, dist: 1.1, turn: 5 }, tags: [['Iron in its ring', 'HEM']], holds: r => +r.aa > 570 },
      ] },
      { lab: 'atom', set: { mode: 'element', el: 26, cut: true, count: 60000 }, here: 'One iron atom, with 26 protons that no fire can change.', over: 'Take a single iron atom out of the ring.', shots: [
        { title: 'Twenty-six electrons', say: 'Iron has 26 electrons in shells, around 26 protons. You can heat it, melt it, eat it or breathe with it: the number of protons stays. Chemistry cannot make iron from anything else.', cam: { az: 20, el: 20, dist: 0.5, turn: 3 }, holds: (r, p) => +p.el === 26 },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 15, f: 0.74, orb: false }, here: 'Only stars and their explosions are hot enough to build it.', over: 'So where does it come from? From the only place hot enough to make it.', shots: [
        { title: 'The furnace', say: 'A star of {p.m} Suns near its end. In its core silicon turns into iron at several billion degrees. This stage lasts only a few days. Then this core falls in and stays behind.', play: false, cam: { az: 45, el: 14, dist: 0.7, turn: 3 }, show: ['st', 'L'], holds: (r, p) => +p.m === 15 && +r.L > 2e4 },
        { title: 'Scattered', say: 'This is what remains of a star that people could have seen explode about 350 years ago. Much of the iron that got out was made in the explosion itself. The debris still flies apart at {v}, and telescopes see iron in it.', set: { view: 'cas' }, cam: { az: 14, el: 20, dist: 1, turn: 6 }, show: ['d', 'v'], holds: r => +r.d === 11000 },
      ] },
    ],
    yours: { text: 'Turn the remains of the star. Can you see that the explosion was not even?', keys: ['view', 'm', 'f'] },
    deep: `The universe began with hydrogen, helium and a trace of lithium. Everything else had to be made. Stars build heavier nuclei by fusing lighter ones, step by step, and iron is the last one that gives energy.

Iron reaches space in two ways. Heavy stars collapse at the end and blow their outer layers away, together with freshly made elements. And white dwarfs, the cores of smaller stars, can explode when they take in too much matter from a neighbour. Astronomers think that this second kind has made about half of the iron around us, or more.

The clouds from which the Sun formed 4.6 billion years ago had already been enriched by many generations of stars. Part of the iron sank into the centre of the Earth, a little stayed in the rocks, plants took it up, and you ate it. An adult carries about four grams, enough for a small nail. About two thirds of it sit in haemoglobin.

So the sentence that we are made of star dust is not poetry. Only your hydrogen, about ten percent of your weight, is older than the stars.`,
    ask: { q: 'Why can no chemical reaction turn another element into iron?', a: ['It would take too long', 'Reactions move electrons and leave the nucleus alone', 'Iron is too heavy'], right: 1, why: 'The number of protons in the nucleus decides the element. Chemistry only rearranges electrons, with more than a million times less energy than a nucleus would need.' },
    src: ['iron', 'body', 'fermi', 'astro', 'pdg'],
    sums: [['Twenty-six electrons', 26], ['About two thirds', 'iron'], ['26 electrons', 26], ['26 protons', 26], ['several billion degrees', 'astro'], ['about 350 years', 'astro'], ['4.6 billion years', 'astro'], ['ten percent', 'body'], ['more than a million times less', 8.79e6 / 7]],
    also: ['blood-carries-oxygen', 'how-a-star-explodes'],
  },
] satisfies Connection[] as Connection[]
