import * as K from '../constants'
import type { Connection } from '../types'
const box = (nm: number, m = K.me) => (K.h ** 2 / (8 * m * (nm * 1e-9) ** 2)) / K.eV
export default [
  {
    id: 'carrot-is-a-trap', theme: 'quantum', title: 'A carrot is a trap for electrons', level: 2,
    line: 'Why is a carrot orange? Because its electrons are locked up in a molecule of just the right length.',
    thread: 'A long string has low notes. An electron in a long molecule has low steps, and low steps catch other colours.',
    acts: [
      { lab: 'well', set: { view: 'level', shape: 'box', w: 1, n: 1 }, here: 'The wider the box, the smaller the steps of energy.', shots: [
        { title: 'Locked in', say: 'An electron in a box one nanometre wide. It is a wave, and only whole humps fit between the walls. So it cannot have just any energy. The lowest is {E:3} electronvolts.', cam: { turn: 1 }, show: ['E'], holds: r => Math.abs(+r.E - 0.376) < 0.003 },
        { title: 'A wider box', say: 'Pull the walls apart to twice the width. The wave has more room and becomes calmer, its energy falls to a quarter. All steps shrink along with it. A longer string sounds lower, too.', ramp: { w: [1, 2] }, cam: { az: 25, el: 14, dist: 1.05 }, show: ['E', 'step'], chart: 'E', secs: 12, holds: r => Math.abs(+r.E - 0.094) < 0.003 },
      ] },
      { lab: 'molecule', set: { smiles: 'CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C/C(=C/C=C/C=C(/C=C/C=C(/C=C/C2=C(CCCC2(C)C)C)\\C)\\C)/C)/C', style: 'ball', h: false, labels: false, spin: false }, here: 'In this chain electrons can run from end to end.', over: 'Nature builds such boxes. One of them is in every carrot.', shots: [
        { title: 'The long box', say: 'Carotene, the dye of the carrot. Along the middle single and double bonds take turns. There the outermost electrons belong to no single atom. They have a box about three nanometres long.', cam: { az: 0, el: 25, dist: 1, turn: 4 }, show: ['formula'], holds: r => /C.?40|C₄₀/.test(String(r.formula)) },
        { title: 'Cut in two', say: 'Your body cuts carotene through the middle and gets vitamin A. The box is now only half as long and the steps are higher. The orange is gone, the new substance is almost colourless.', set: { smiles: 'CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C/C(=C/CO)/C)/C', h: true }, cam: { az: 10, el: 25, dist: 1, turn: 5 }, show: ['formula', 'mw'], holds: r => Math.abs(parseFloat(String(r.mw)) - 286.5) < 0.5 },
      ] },
      { lab: 'emwave', set: { view: 'wave', lam: 4.5e-7, pol: 0, mag: true }, here: 'Blue has just the energy to lift the electrons of the carrot.', over: 'And what has the length of a box to do with colour? Light comes in portions.', shots: [
        { title: 'Blue is swallowed', say: 'Blue light of {len}. Each portion carries {eV:3} electronvolts, just enough for one step in the long box. So the carrot swallows blue. What is left over looks orange.', cam: { az: 20, el: 18, dist: 0.95, turn: 1.5 }, show: ['len', 'eV'], holds: r => Math.abs(+r.eV - 2.755) < 0.01 },
        { title: 'Out of sight', say: 'For half the box a portion needs {eV:3} electronvolts. That is ultraviolet, which we cannot see. Many sun creams are built like this: short boxes that swallow the ultraviolet and let visible light through.', set: { lam: 3.25e-7 }, cam: { az: -20, el: 22, dist: 0.9, turn: 1.5 }, show: ['band', 'eV'], holds: r => /ultra/i.test(String(r.band)) },
      ] },
    ],
    yours: { text: 'Send other colours. From which wavelength on does a portion have more than 3 electronvolts?', keys: ['lam'] },
    deep: `For a box with length $L$ the energies are

$$E_n = \\frac{n^2 h^2}{8 m L^2}$$

In carotene 22 electrons share the box. Each level takes two of them, so eleven levels are full. The first step up leads from the eleventh to the twelfth, and for a box of 2.9 nanometres it comes out at about 1 electronvolt. Measured are about 2.7. So the simple box gets the idea right, but not the number.

The reason is known. The bonds along the chain are not all equal, they are short and long in turn. Such a wavy floor opens an additional gap, as in a semiconductor. Also, the electrons repel each other. Real calculations take both into account.

With particles made of semiconductors one can choose the size of the box. A grain of two nanometres shines blue, one of six shines red, though both are the same substance. For these quantum dots the Nobel Prize in Chemistry was given in 2023.

The yellow of autumn leaves and the red of tomatoes, salmon and flamingos come from relatives of carotene. Hardly any animal can make them itself. A flamingo is pink because of what it eats.`,
    ask: { q: 'You make the molecule of a dye longer. Which light does it then swallow?', a: ['Light with a longer wavelength', 'Light with a shorter wavelength', 'The same as before'], right: 0, why: 'A longer box has smaller steps. Smaller portions of energy are then enough, and these belong to longer waves.' },
    src: ['kuhn49', 'nobel23c', 'omegabook', 'phys3'],
    sums: [['a quarter', box(2) / box(1)], ['about three nanometres', 2.94], ['only half as long', 'kuhn49'], ['3 electronvolts', 3], ['22 electrons', 'kuhn49'], ['2.9 nanometres', 2.94], ['about 1 electronvolt', 23 * box(2.94)], ['about 2.7', 'omegabook'], ['2023', 'nobel23c']],
    also: ['carrots-orange', 'steps-of-energy', 'atoms-glow'],
  },
  {
    id: 'million-times-stronger', theme: 'quantum', title: 'Why nuclear is a million times stronger', level: 2,
    line: 'One kilogram of uranium-235, fully split, replaces 1.5 million kilograms of gas. The reason is simply how small it is.',
    thread: 'The tighter the space, the higher the energy. A nucleus is more than ten thousand times smaller than its atom.',
    acts: [
      { lab: 'kinetics', set: { T: 260, Ea: 30, Q: 20, cat: false, n: 700, frac: 0.5 }, here: 'Every fire only moves electrons around between atoms.', shots: [
        { title: 'What a fire is', say: 'Molecules meet, let go of their old partners and take new ones. The atoms stay what they are. Only their outermost electrons move a little closer to a nucleus, and that sets energy free.', ramp: { T: [260, 1100] }, reset: true, cam: { az: 20, el: 18, dist: 1, turn: 3 }, show: ['C', 'arr'], chart: 'c', secs: 13, holds: r => +r.C > 40 },
        { title: 'A few electronvolts', say: 'One molecule of natural gas gives about 9 electronvolts when it burns. That is chemistry: whether petrol, dynamite or your lunch, it is always about one electronvolt for each atom that takes part.', cam: { az: 50, el: 14, dist: 0.7, turn: 3 }, show: ['C'], holds: r => +r.C > 40 },
      ] },
      { lab: 'atom', set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'So much energy holds an electron to its nucleus.', over: 'Why just this much? Look at the place where the electrons are held.', shots: [
        { title: 'A roomy place', say: 'An atom of hydrogen. To tear off its electron costs {ion}. That is what the electric force can do over this distance. Chemistry cannot get more, because atoms do not come any closer.', cam: { az: 25, el: 16, dist: 1, turn: 3 }, show: ['ion', 'r'], chart: 'lev', holds: r => /13\.6/.test(String(r.ion)) },
        { title: 'Now into the middle', say: 'The nucleus sits in the middle, tens of thousands of times smaller than the cloud. In uranium 92 protons are crowded together there. They all repel each other, with the same force as in chemistry, only from very close.', cam: { az: 60, el: 8, dist: 0.4, turn: 3 }, show: ['r'], holds: r => /13\.6/.test(String(r.ion)) },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'In a nucleus millions of electronvolts are at stake.', over: 'What holds such a heap together must be far stronger. And so is what comes free.', shots: [
        { title: 'Millions, not a few', say: 'In iron each particle is held by {fe:3} million electronvolts. That is about 650,000 times as much as the electron in hydrogen. Here one counts in quite different numbers.', cam: { at: 'Iron-56', az: 10, el: 34, dist: 0.6, turn: 3 }, show: ['fe'], chart: 'be', tags: [['Iron-56', 'Iron-56']], holds: r => Math.abs(+r.fe - 8.79) < 0.01 },
        { title: 'Splitting', say: 'In uranium the protons push so hard that it is held less well: {u:3} million for each particle. If it breaks, the halves fly apart, driven by the electric force. About 200 million electronvolts come free.', cam: { at: 'Uranium-238', az: 80, el: 30, dist: 0.6, turn: 3 }, show: ['u', 'fe'], chart: 'be', tags: [['Uranium', 'Uranium-238']], holds: r => +r.u < +r.fe - 1 },
      ] },
    ],
    yours: { text: 'Look at the light side of the map as well. Why does joining hydrogen set free even more for each particle?', keys: ['up', 'stable'] },
    deep: `The electric energy of two elementary charges at the distance $r$ is

$$E = \\frac{e^2}{4\\pi\\varepsilon_0\\, r}$$

At 0.1 nanometres, the distance in a molecule, this gives 14 electronvolts. At a distance ten thousand times smaller it is ten thousand times as much. And in a uranium nucleus not two charges repel each other but 92, in more than 4,000 pairs. Together that makes about a billion electronvolts. When the nucleus breaks into two parts that fly away from each other, about a fifth of it comes free.

So the energy of nuclear fission is mostly electric. The nuclear force only holds the spring together until it snaps.

The quantum rule adds to this: whoever is locked up must move. For an electron in the space of an atom that makes a few electronvolts, for a proton in a nucleus about 20 million.

A kilogram of uranium-235 gives as much heat as about 1.5 million kilograms of natural gas. In a power plant the fuel for a year therefore fits on a few trucks. The other side of it: the fragments are unstable, and each of their decays also carries thousands to millions of electronvolts, enough to break many chemical bonds in a cell. The same reason that makes the fuel so small makes its waste so dangerous.`,
    ask: { q: 'Where does most of the energy from splitting uranium come from?', a: ['From the electric repulsion of the protons', 'From the electrons of the atom', 'From gravity in the nucleus'], right: 0, why: 'The 92 protons sit very close together. When the nucleus breaks, they push the two halves apart.' },
    src: ['ame', 'nubase', 'chem', 'fission', 'phys3'],
    sums: [['a million times stronger', 'fission'], ['millions of electronvolts are', 'ame'], ['Millions, not', 'ame'], ['about 20 million', (0.6 * (K.hbar * ((3 * Math.PI ** 2 * 0.5) / ((4 / 3) * Math.PI * 1.2e-15 ** 3)) ** (1 / 3)) ** 2) / (2 * K.mp) / K.eV], ['1.5 million kilograms of gas', (200e6 * K.eV * K.NA / 0.235) / (890.8e3 / 0.01604)], ['more than ten thousand times smaller than', 1e-10 / 7.4e-15], ['about 9 electronvolts', 890.8e3 / K.NA / K.eV], ['tens of thousands', 5.29e-11 / 8.4e-16], ['uranium 92', 92], ['650,000', 8.79e6 / 13.6], ['About 200 million', 'fission'], ['0.1 nanometres', 0.1], ['14 electronvolts', K.e ** 2 / (4 * Math.PI * K.eps0 * 1e-10) / K.eV], ['ten thousand times smaller it', 1e4], ['ten thousand times as much', 1e4], ['but 92', 92], ['more than 4,000', (92 * 91) / 2], ['about a billion', (0.6 * 92 * 91 * K.e ** 2) / (4 * Math.PI * K.eps0 * 7.4e-15) / K.eV], ['about 1.5 million kilograms', (200e6 * K.eV * K.NA / 0.235) / (890.8e3 / 0.01604)], ['thousands to millions', 'nubase'], ['The 92 protons', 92]],
    also: ['why-stars-shine', 'uranium-to-lead', 'fire-needs-spark'],
  },
  {
    id: 'how-light-does-work', theme: 'quantum', title: 'How light does work', level: 1,
    line: 'Light can knock electrons out of metal, fill batteries and push spacecraft. It does all of this in single portions.',
    thread: 'Light carries energy and push in single portions. In metal and in a solar cell one portion goes to one electron.',
    acts: [
      { lab: 'photo', set: { nm: 650, I: 100, metal: 'K', U: 0 }, here: 'It is not the amount that counts, but the single portion.', shots: [
        { title: 'Much, but no use', say: 'Bright red light on a metal. {sent} portions have already arrived, and not one electron has come out. Each portion carries too little, and they cannot save up together.', reset: true, cam: { turn: 1 }, show: ['sent', 'freed', 'E'], secs: 10, holds: r => +r.freed === 0 && +r.sent > 10 },
        { title: 'Little, but enough', say: 'Now a little violet light. A portion of violet carries {E:2} electronvolts, and {W:2} are enough to get out. The rest becomes speed. Already a single portion does the work.', set: { nm: 400, I: 20 }, reset: true, skip: 5, cam: { az: 20, el: 16, dist: 0.9 }, show: ['E', 'W', 'freed'], holds: r => +r.freed > 0 && Math.abs(+r.E - 3.1) < 0.01 },
      ] },
      { lab: 'well', set: { view: 'row', cells: 8 }, here: 'A gap that electrons can only cross with a push from light.', over: 'Getting electrons out is good. But how do you make them flow through a wire?', shots: [
        { title: 'A step to climb', say: 'In a crystal the energies form broad bands, with a gap between them. In silicon the lower band is full, and nothing can flow. Light lifts an electron across the gap, and up there it is free.', cam: { az: 15, el: 12, dist: 1, turn: 1 }, show: ['band', 'gap'], chart: 'E', holds: r => +r.band === 8 && +r.gap > 0 },
        { title: 'A solar cell', say: 'Before it falls back, an electric field built into the cell pulls it to one side. There it has to go round through your lamp to get home. Each portion moves one electron, again and again, as long as the Sun shines.', cam: { at: 'Level', az: 5, el: 6, dist: 2 }, show: ['gap'], holds: r => +r.gap > 0 },
      ] },
      { lab: 'missions', set: { craft: 'jwst', explode: 0, person: true, sun: 40, spin: false }, here: 'Even sunlight pushes, very gently and without a break.', over: 'Light can do one more thing. It has no weight, and yet it pushes.', shots: [
        { title: 'A gentle push', say: 'Here {light} of sunlight fall on each square metre. If it is reflected, it gives a push. On a sail the size of a tennis court that is about as much as 0.24 grams weigh. Little, but it never stops.', cam: { az: 25, el: 16, dist: 1, turn: 4 }, show: ['light', 'w'], holds: r => /1334/.test(String(r.light).replace(/[,\s]/g, '')) },
        { title: 'It has to be balanced', say: 'So sunlight slowly turns the Webb telescope. A flap at the back catches a little light to balance it, wheels and small engines do the rest. Others make use of the push: they fly with sails of thin foil.', cam: { az: 150, el: 14, dist: 0.85, turn: 4 }, show: ['light'], holds: (r, p) => p.craft === 'jwst' },
      ] },
    ],
    yours: { text: 'Look for the reddest light that still frees electrons from potassium.', keys: ['nm', 'metal'] },
    deep: `The energy and the push of a portion of light with frequency $f$ are

$$E = hf, \\qquad p = \\frac{E}{c}$$

Einstein put forward the first formula in 1905. With it he also explained why red light frees no electrons from many metals, however bright it is. It was this work that brought him the Nobel Prize, not relativity.

For a solar cell the gap decides. If it is large, much of the light passes through without use. If it is small, each electron delivers little. For a simple cell under sunlight William Shockley and Hans Queisser calculated an upper limit of 30 percent in 1961. With today’s better data on sunlight it is about 34 percent. Stacks of several cells get beyond this.

Plants use the same first step. In a leaf, light lifts an electron in chlorophyll, and a chain of molecules takes it away before it can fall back. In the end it is stored in sugar.

The push of sunlight was measured around 1900 by Pyotr Lebedev. In 2010 the Japanese probe IKAROS was the first to travel with a sail of light. The tails of dust behind comets are swept back by the same push.`,
    ask: { q: 'Red light frees no electrons from a metal. What helps?', a: ['Much brighter red light', 'Waiting longer', 'Light with a shorter wavelength'], right: 2, why: 'With brighter light more portions come, but each one is still too small. Only a shorter wavelength makes the single portion larger.' },
    src: ['photo', 'webb', 'shockley', 'ruhle', 'lebedev', 'ikaros', 'phys3'],
    sums: [['0.24 grams', ((2 * 1334 * 261) / K.c / 9.81) * 1e3], ['1905', 'photo'], ['about 34 percent', 'ruhle'], ['30 percent', 'shockley'], ['1961', 'shockley'], ['1900', 'lebedev'], ['2010', 'ikaros']],
    also: ['red-light-fails', 'levels-become-bands', 'golden-mirror'],
  },
  {
    id: 'light-in-step', theme: 'quantum', title: 'A crowd of light in step', level: 2,
    line: 'A lamp is a crowd in a market square, a laser a marching column. What brings light into step?',
    thread: 'Portions of light like to do what the others are already doing. A laser is built on this one habit.',
    acts: [
      { lab: 'atom', set: { mode: 'orbital', n: 3, l: 1, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'An atom that falls down a step gives off one portion of light.', shots: [
        { title: 'Falling makes light', say: 'An atom that has been lifted up falls down again some time and gives off a portion of light, here with {w}. When it happens and in which direction is pure chance. That is how a neon lamp shines.', cam: { az: 40, el: 20, dist: 1, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /656/.test(String(r.w)) },
        { title: 'Somebody passes by', say: 'But if a portion of exactly this colour comes along first, it draws the atom with it. Then the atom falls much sooner, and its light goes the same way, with the same colour and in step. Now there are two.', cam: { az: 75, el: 12, dist: 0.7, turn: 3 }, show: ['w'], holds: r => /656/.test(String(r.w)) },
      ] },
      { lab: 'crowds', set: { kind: 'bosons', N: 60, T: 6 }, here: 'Such particles prefer to go where many already are.', over: 'Why does light do this? It belongs to the sociable kind of particles.', shots: [
        { title: 'The sociable ones', say: 'There are two kinds of particles in the world. Electrons avoid each other. Portions of light and some atoms do the opposite: the more of them are already in a state, the sooner the next one goes there.', reset: true, cam: { turn: 1.2 }, show: ['low', 'top'], holds: r => +r.law < 5 },
        { title: 'All in one', say: 'Cool such atoms down, and nearly all of them fall into the same state: {low} of 60. For light a laser does the same without any cold. It keeps the light between two mirrors, until one state wins.', set: { T: 1.2 }, reset: true, cam: { at: 'Lowest shelf', az: 15, el: 14, dist: 2.4 }, show: ['low', 'law'], holds: r => +r.law > 45 && +r.avg > 40 },
      ] },
      { lab: 'waves', set: { scene: 'none', lambda: 14, src: 'plane', n: 1.5, show: 'field', relief: 0.35, w: 12, d: 46 }, here: 'Waves in step can be brought together to one tiny spot.', over: 'And what is the use of a crowd in step?', shots: [
        { title: 'In step', say: 'Here are such waves: all crests side by side, all in the same direction. The light of a lamp would be a wild muddle of short pieces. That is why a laser beam spreads out so little.', reset: true, skip: 5, cam: { az: -19, el: 42, dist: 1, turn: 1.5 }, show: ['lam'], holds: (r, p) => p.scene === 'none' && +r.ste >= 0 },
        { title: 'To a point', say: 'A lens brings all of it together in a spot hardly larger than one wave. In this way lasers cut steel, read discs and operate on eyes. The energy is not large, but it is all in one place.', set: { scene: 'lens', lambda: 12, show: 'mean' }, reset: true, skip: 9, cam: { az: 15, el: 40, dist: 0.9, turn: 2 }, chart: 'screen', holds: (r, p) => p.scene === 'lens' },
      ] },
    ],
    yours: { text: 'Change the wavelength behind the lens. How does the size of the spot change?', keys: ['lambda', 'n', 'show'] },
    deep: `In 1917 Albert Einstein thought about how atoms and light can be in balance. The calculation only worked if light could also force atoms to give off light. He called it stimulated emission. If a state already holds $n$ portions, the next one goes there with a chance that is larger by the factor

$$n + 1$$

The one stands for chance, the $n$ for the drawing along.

For a long time nobody saw a use in it. In normal matter more atoms are at the bottom than at the top, so light is swallowed rather than strengthened. One has to pump the atoms up first until more are above than below. In 1960 Theodore Maiman managed this with a ruby and a flash lamp. Colleagues called the laser “a solution looking for a problem”.

Today it carries nearly all of the internet through glass fibres, measures the distance to the Moon to within millimetres and cools atoms almost to absolute zero.

A laser beam is not perfectly parallel either. Waves always spread out a little behind an opening. By the time it reaches the Moon, a beam from a telescope is a few kilometres wide.

Electrons cannot be brought together like this. Pauli’s rule allows only one in each state. That is why there is no laser made of electrons, but there is matter you can stand on.`,
    ask: { q: 'What is special about the light an atom gives off when other light draws it along?', a: ['It is brighter', 'It has the same colour, direction and beat', 'It is always red'], right: 1, why: 'The new portion is an exact copy of the one that passed by. With many copies you get a beam in step.' },
    src: ['einstein17', 'maiman', 'llr', 'bec', 'phys3'],
    sums: [['of 60', 60], ['1917', 'einstein17'], ['1960', 'maiman']],
    also: ['atoms-glow', 'atoms-that-gather', 'lens-gathers-light'],
  },
  {
    id: 'why-a-magnet-holds', theme: 'quantum', title: 'Why a magnet holds', level: 3,
    line: 'On your fridge hangs a piece of quantum physics. Without two strange rules, no magnet would stick.',
    thread: 'Electrons are tiny magnets. That they line up is not due to magnetism, but to their refusal to be in the same place.',
    acts: [
      { lab: 'crystal', set: { c: 'iron', n: 3, size: 0.35, cell: true, plane: 'none', beam: false }, here: 'Iron: every atom has eight neighbours.', shots: [
        { title: 'Inside the iron', say: 'Iron from inside. Each atom has {n} neighbours at a distance of {d}. Copper is also a neat crystal, and yet no magnet holds on it. So order alone is not enough.', cam: { az: 32, el: 18, dist: 1, turn: 4 }, show: ['n', 'd'], holds: r => +r.n === 8 },
        { title: 'Four left over', say: 'It is the electrons. In most substances they come in pairs that cancel out. A free atom of iron has four without a partner. Each of them is a tiny magnet that nobody ever has to switch on.', cam: { az: 60, el: 10, dist: 0.5, turn: 4 }, show: ['n'], holds: r => +r.n === 8 },
      ] },
      { lab: 'qubit', set: { view: 'magnets', a1: 0, second: false, third: false }, here: 'Each electron is a magnet with only two answers.', over: 'What kind of magnets are these? Send silver atoms through a crooked field. Each carries one electron without a partner.', shots: [
        { title: 'Only two answers', say: 'Compass needles would be spread out evenly here. But these small magnets land in two spots only, up or down: {up} and {down} so far. In 1922 Otto Stern and Walther Gerlach saw this for the first time.', reset: true, skip: 8, cam: { turn: 1 }, show: ['up', 'down'], secs: 11, holds: r => +r.up > 1 && +r.down > 1 },
        { title: 'Nothing is spinning', say: 'It is called spin, but no little ball is turning. If it were, its surface would have to be faster than light. An electron has this property as it has its charge. It simply belongs to it.', cam: { az: 25, el: 18, dist: 0.95, turn: 1 }, show: ['share', 'law'], holds: r => +r.up > 1 && +r.down > 1 },
      ] },
      { lab: 'ising', set: { T: 1.4, h: 0, n: '256', start: 'hot', relief: 0.12 }, here: 'Neighbours agree, and whole regions line up.', over: 'A piece of iron holds countless such tiny magnets. Who tells them all to point the same way?', shots: [
        { title: 'The neighbour counts', say: 'Not their magnetism, that is far too weak. But electrons with the same spin keep out of each other’s way. In iron this saves electric energy. So neighbours like to point the same way.', reset: true, speed: 0.6, cam: { az: 20, el: 46, dist: 0.9, turn: 1.5 }, show: ['E', 'm'], holds: r => +r.E < -1.5 },
        { title: 'Too hot', say: 'Heat shakes everything up. Above a certain temperature order loses, for iron at 770 degrees. Then iron no longer holds. As it cools, the order comes back by itself, but only in small regions that cancel out.', set: { T: 3.5 }, skip: 10, cam: { az: 0, el: 56, dist: 0.85, turn: 1 }, show: ['m', 'tc'], holds: r => Math.abs(+r.m) < 0.2 },
      ] },
    ],
    yours: { text: 'Find the temperature at which the order collapses. How do the patches look shortly before?', keys: ['T', 'h', 'start'] },
    deep: `Two iron atoms side by side also pull at each other as ordinary magnets. The energy of that is so small that a few degrees above absolute zero would be enough to destroy any order. But iron stays magnetic up to 1,043 kelvin. So something else must be at work.

Werner Heisenberg found it in 1928. The wave of two electrons must change its sign when they are exchanged. If their spins are the same, the wave has to vanish where both are in the same place. They are therefore farther apart on average and repel each other less. This gain is called the exchange energy. It is purely electric, but the rule behind it is quantum physics.

$$E = -J \\sum_{\\text{neighbours}} s_i\\, s_j$$

is the simplest formula with this idea, the Ising model. The simulation calculates exactly this, for 65,536 little magnets.

Why is not every piece of iron a magnet? It consists of many regions that point in different directions and cancel out. A magnet from outside makes the suitable regions grow, and so the iron is attracted. In steel or in alloys with neodymium the walls between the regions get stuck. Then the order stays.

Only a few elements are magnetic at room temperature: iron, cobalt and nickel, and in the cold also gadolinium. In the others the exchange energy is too small or works the other way round.`,
    ask: { q: 'Which force lines up the electrons in iron?', a: ['The magnetic force between them', 'The electric repulsion together with Pauli’s rule', 'Gravity'], right: 1, why: 'Electrons with the same spin keep apart and so repel each other less. The magnetic force between them would be thousands of times too weak.' },
    src: ['stern', 'heisenberg28', 'onsager', 'pauli', 'phys3'],
    sums: [['Four left over', 'phys3'], ['1922', 'stern'], ['770 degrees', 1043 - 273.15], ['1,043', 'phys3'], ['1928', 'heisenberg28'], ['65,536', 256 ** 2], ['thousands of times', 1043 / 0.2]],
    also: ['magnet-makes-up-its-mind', 'only-up-or-down', 'never-two-alike'],
  },
  {
    id: 'picture-that-solved-dna', theme: 'quantum', title: 'The picture that helped to solve DNA', level: 2,
    line: 'A cross of dark spots on a film from 1952. Whoever could read it saw that the molecule of life is a spiral.',
    thread: 'What is too small to see betrays itself by the pattern it leaves in waves.',
    acts: [
      { lab: 'waves', set: { scene: 'double', lambda: 14, w: 12, d: 46, src: 'plane', n: 1.5, show: 'field', relief: 0.35 }, here: 'Two gaps leave stripes whose spacing gives away their distance.', shots: [
        { title: 'Waves give it away', say: 'Waves pass two gaps. Behind them they add up in some directions and cancel in others. The pattern depends on the distance between the gaps. Here the first bright stripe lies at {th:2} degrees.', reset: true, skip: 5, cam: { az: 0, el: 58, dist: 0.9, turn: 1 }, show: ['th'], holds: r => Math.abs(+r.th - 17.7) < 0.3 },
        { title: 'Small makes wide', say: 'If the gaps are closer together, the stripes spread out. So a wide pattern means a small distance. Whoever measures the pattern knows the distance, even if nobody could ever see the gaps.', set: { d: 30 }, reset: true, skip: 5, cam: { az: 20, el: 50, dist: 0.9, turn: 1 }, show: ['th', 'dy'], holds: r => +r.th > 25 },
      ] },
      { lab: 'crystal', set: { c: 'copper', n: 3, size: 0.3, cell: true, plane: '1 1 1', beam: true, theta: 12 }, here: 'For atoms you need waves as short as atoms are apart.', over: 'Atoms are far too close together for light. But there are shorter waves.', shots: [
        { title: 'X-rays', say: 'X-rays have waves about as long as atoms are apart. If they fall on a crystal, each layer throws back a little. Usually it cancels out. At certain angles all of it is in step, and a spot appears.', ramp: { theta: [12, 21.65] }, cam: { az: 0, el: 8, dist: 0.9, turn: 1 }, chart: 'xrd', secs: 13, holds: (r, p) => +p.theta > 21.6 },
        { title: 'Reading backwards', say: 'From the angles of the spots you calculate back to the distances of the atoms. This works even with something as untidy as a thread of DNA, if you moisten it and stretch it well.', cam: { az: 40, el: 22, dist: 1, turn: 3 }, chart: 'xrd', holds: (r, p) => p.beam === true },
      ] },
      { lab: 'dna', set: { twist: 1, T: 37, read: false, letters: true, back: true }, here: 'A cross in the picture means a spiral in the molecule.', over: 'In May 1952 Raymond Gosling, a student of Rosalind Franklin, took picture number 51.', shots: [
        { title: 'A cross means a spiral', say: 'The spots formed a cross. That is how a spiral looks in X-rays. Their distances gave its measures: one turn every 3.4 nanometres, with ten steps in it. And the backbone had to be on the outside.', cam: { az: 10, el: 12, dist: 0.8, turn: 2 }, show: ['n', 'nm'], holds: r => Math.abs(parseFloat(String(r.nm)) / +r.n - 0.34) < 0.01 },
        { title: 'Two threads', say: 'James Watson was shown the picture without Franklin knowing. In 1953 he and Francis Crick found the missing part: how pairs of letters hold the two threads together. She died in 1958, four years before the Nobel Prize.', cam: { az: 5, el: 8, dist: 0.42, turn: 2 }, show: ['gc'], holds: r => +r.n === 162 },
      ] },
    ],
    yours: { text: 'Turn the crystal and look for another angle at which it lights up.', keys: ['theta', 'plane', 'c'] },
    deep: `For layers at the distance $d$ the condition for a bright spot is

$$2d \\sin\\theta = n\\lambda$$

William Lawrence Bragg found it in 1912, at the age of 22. For a thread with a spiral, Alexander Stokes, William Cochran and Francis Crick worked out the pattern in the early fifties: a cross with evenly spaced lines. In the picture of DNA the tenth line is especially strong, because ten steps make one turn. The fourth is missing. This means that the two threads do not face each other exactly, but are shifted. That is why DNA has a wide and a narrow groove.

Franklin had already noted in her notebooks that the backbone lies outside and that the pattern is a double spiral. Her data also reached Watson and Crick through a report of the research council. In the same issue of Nature in which their model appeared, papers by Wilkins and by Franklin and Gosling stood as well. How important her work had been became widely known only later.

Almost everything we know about the shape of proteins came for decades from such patterns. Today electron microscopes that take pictures of frozen molecules do much of the work, and programs predict shapes from the sequence. These programs, too, learned from the structures measured with X-rays.`,
    ask: { q: 'The spots in an X-ray picture lie far apart. What does this say about the distances in the molecule?', a: ['They are small', 'They are large', 'Nothing at all'], right: 0, why: 'With waves the relation is turned round: the closer the gaps, the wider the pattern.' },
    src: ['bragg', 'franklin53', 'watson53', 'cobb', 'klug', 'bio'],
    sums: [['from 1952', 'franklin53'], ['May 1952', 'klug'], ['number 51', 'klug'], ['3.4 nanometres', 'franklin53'], ['ten steps in', 'franklin53'], ['1953', 'watson53'], ['1958', 'klug'], ['four years', 1962 - 1958], ['1912', 'bragg'], ['age of 22', 1912 - 1890], ['early fifties', 'klug'], ['the tenth', 'klug'], ['ten steps make', 'klug'], ['The fourth', 'klug']],
    also: ['light-two-slits', 'atoms-with-x-rays', 'two-metres-of-dna'],
  },
  {
    id: 'never-quite-nothing', theme: 'quantum', title: 'Nothing is never quite nothing', level: 3,
    line: 'Take away everything: air, light, heat. Something remains and trembles. Perhaps we owe it all the galaxies.',
    thread: 'Complete rest would be certainty, and nature does not give that away.',
    acts: [
      { lab: 'well', set: { view: 'level', shape: 'box', w: 1, n: 1 }, here: 'Even the lowest level is not zero.', shots: [
        { title: 'The lowest step', say: 'An electron in a box, in the lowest state there is. It has {E1:3} electronvolts, and nobody can take them away. If it lay still, place and speed would both be certain. That is not possible.', cam: { az: 25, el: 14, dist: 1, turn: 1 }, show: ['E1', 'prod'], holds: r => +r.prod > 0.5 && +r.E1 > 0.3 },
        { title: 'The liquid that does not freeze', say: 'The tighter the box, the stronger the trembling. With helium you can see it. Its atoms are light and hardly attract each other. Even at the absolute zero of temperature their trembling is enough to keep them liquid. All other substances freeze.', ramp: { w: [1, 0.6] }, cam: { at: 'Chance', az: 15, el: 12, dist: 1.6 }, show: ['E1'], secs: 12, holds: r => +r.E1 > 1 },
      ] },
      { lab: 'field', set: { view: 'vacuum', fine: 6 }, here: 'The empty space trembles as well.', over: 'And empty space? It is full of fields. They, too, have a lowest state.', shots: [
        { title: 'Empty, not quiet', say: 'Not one particle is here. And yet the field is not flat. Every possible wave keeps a last rest of movement. What you see is one calculated example of it, enlarged very much. Between two measurements nothing jumps about.', cam: { az: 25, el: 34, dist: 0.95, turn: 1 }, show: ['n', 'rms'], holds: r => +r.rms > 0.2 },
        { title: 'The closer you look', say: 'The finer you look, the wilder it becomes. This is no fancy: in 1997 it was measured how two metal surfaces close together are drawn to each other because the field between them is different.', ramp: { fine: [6, 16] }, cam: { at: 'Middle', az: 30, el: 24, dist: 1.4 }, show: ['n', 'rms'], secs: 12, holds: r => +r.rms > 0.8 },
      ] },
      { lab: 'cosmos', set: { age: 0.2, grow: false, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'Tiny differences became galaxies.', over: 'Now think big. What if such a trembling is suddenly stretched to the size of a sky?', shots: [
        { title: 'Almost even', say: 'The young universe was almost perfectly even. Only here and there was a little more matter, about one part in a hundred thousand. Without these differences there would be only thin gas today, everywhere the same.', play: false, cam: { az: 32, el: 17, dist: 1, turn: 3 }, show: ['age', 'dense'], holds: r => +r.dense < 3 },
        { title: 'From trembling to galaxies', say: 'Where did they come from? The best idea so far: space was once stretched enormously in a tiny moment, and with it the trembling of its fields. Gravity did the rest. It fits the measurements, but it is not proved.', ramp: { age: [0.3, 13.8] }, play: false, cam: { az: 60, el: 14, dist: 0.9, turn: 3 }, show: ['age', 'dense'], secs: 15, holds: r => +r.dense > 10 },
      ] },
    ],
    yours: { text: 'Make the box narrower and wider. How does the lowest energy change?', keys: ['w', 'n', 'shape'] },
    deep: `Behind it is Heisenberg’s relation from 1927:

$$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$$

A thing that lies still in one place would have both at zero. So everything that is held has a rest of energy. For a swing with frequency $f$ it is $\\tfrac12 hf$.

Helium becomes solid only when it is squeezed, at about 25 times normal air pressure.

A field can be thought of as countless swings, one for each wavelength. Each contributes its half portion. If you add all of them, the sum is infinite. If you stop at the smallest sensible length, the energy of empty space comes out larger than what astronomers measure by a factor with about 120 digits. This is probably the worst prediction in physics. Nobody knows what is wrong with it.

One should also be careful with a popular picture: particles that pop up out of nothing and vanish again. It comes from a way of calculating. What can be measured are forces and shifted energies, not little balls.

That the galaxies go back to such a trembling is part of the theory of inflation. The pattern in the oldest light fits it well: the differences are random and almost equally strong at all sizes. A direct sign, waves of space from that time, has not been found so far.`,
    ask: { q: 'Why does helium not freeze at normal pressure?', a: ['It is too warm everywhere', 'Its atoms keep trembling even at absolute zero', 'It has no atoms'], right: 1, why: 'The atoms are light and attract each other only weakly. The movement that nobody can take away from them is enough to keep the liquid.' },
    src: ['heisenberg', 'casimir', 'plancksat', 'weinbergcc', 'helium', 'inflation'],
    sums: [['1997', 'casimir'], ['one part in a hundred thousand', 'plancksat'], ['1927', 'heisenberg'], ['about 25 times', 'helium'], ['about 120 digits', 'weinbergcc']],
    also: ['never-at-rest', 'empty-space-trembles', 'universe-grew-a-web'],
  },
  {
    id: 'why-metal-conducts', theme: 'quantum', title: 'Why metal conducts', level: 3,
    line: 'In a copper wire the electrons race, and yet they only creep forward. How do the two fit together?',
    thread: 'Whether something conducts is decided by one question: is there a free place right beside the last electron?',
    acts: [
      { lab: 'crystal', set: { c: 'copper', n: 3, size: 0.35, cell: true, plane: 'none', beam: false }, here: 'Each copper atom gives one electron to all.', shots: [
        { title: 'Shared by all', say: 'Copper, atom beside atom, each with {n} neighbours. Each gives away one electron, and these belong to nobody any more. They pass through the whole piece as waves, past the atoms, almost without bumping into them.', cam: { az: 32, el: 18, dist: 1, turn: 4 }, show: ['n', 'd'], holds: r => +r.n === 12 },
        { title: 'It creeps', say: 'Connect a lamp to a battery, and the electrons in the wire creep along, often by less than a millimetre a second. The lamp is on at once all the same, because the push spreads through the wire almost as fast as light.', cam: { az: 70, el: 6, dist: 0.6, turn: 4 }, show: ['d'], holds: r => +r.n === 12 },
      ] },
      { lab: 'crowds', set: { kind: 'fermions', N: 35, T: 0.05 }, here: 'Only the electrons at the very top can move.', over: 'But the electrons are anything but slow. They are stacked up like people in a stadium.', shots: [
        { title: 'Stacked up', say: 'Each place takes only one. So even in the deepest cold they have to fill up shelf after shelf. Those at the top are therefore fast: in copper they race at about 1,600 kilometres per second.', reset: true, cam: { az: 25, el: 16, dist: 1, turn: 1 }, show: ['most', 'top'], holds: r => +r.most === 1 && +r.top <= 6 },
        { title: 'Only the edge counts', say: 'Whoever sits deep below is trapped, all places around are taken. Only at the upper edge is there room. There a small push is enough to shift the whole crowd a little to one side. That is the current.', cam: { at: 'Edge', az: 15, el: 12, dist: 1.7 }, show: ['E', 'top'], holds: r => +r.most === 1 && +r.top <= 6 },
      ] },
      { lab: 'well', set: { view: 'row', cells: 1 }, here: 'Many atoms, and single steps become broad bands.', over: 'Then why does glass not conduct? It has more than enough electrons, too.', shots: [
        { title: 'From steps to bands', say: 'One atom has single steps. Put a second one beside it, a third, a whole row, and each step fans out into a band of many. Between the bands there are gaps in which no electron can be.', set: { cells: 8 }, cam: { az: 15, el: 12, dist: 1 }, show: ['band', 'wide', 'gap'], chart: 'E', holds: r => +r.band === 8 },
        { title: 'Full or half full', say: 'If the band is only half full, there is a free place right beside it: a metal. If it is full to the brim, the next place lies beyond the gap: glass. And if the gap is small, you have silicon, and with it every computer.', cam: { at: 'Level', az: 5, el: 6, dist: 2 }, show: ['gap'], holds: r => +r.gap > 0 },
      ] },
    ],
    yours: { text: 'Add more and more atoms to the row. What becomes of the width of the band, and what of the number of steps in it?', keys: ['cells'] },
    deep: `The current through a wire is

$$I = n\\,e\\,A\\,v$$

with the number $n$ of free electrons in each cubic metre. In copper that is $8.5\\cdot 10^{28}$. With a direct current of 10 amperes in a cable of 1.5 square millimetres a speed of about half a millimetre per second follows. The random speed is about three billion times larger, but it points in all directions and cancels out.

In 1928 Felix Bloch asked how electrons get past all the atoms at all. His answer: a wave runs through a perfectly regular lattice without being held up. Resistance arises only where the order is disturbed, by foreign atoms or because the atoms tremble with heat. That is why metals conduct better when they are cold.

With silicon it is the other way round. Heat lifts a few electrons over the gap, so it conducts better when it is warm. In diamond the gap is about five times as large as in silicon, and hardly an electron ever gets across.

The electrons in the filled depths are not useless. Their pressure makes the metal hard to squeeze.

Some metals lose their resistance completely at low temperature. There electrons pair up, and the pairs behave like the sociable particles in a laser. But that is a story of its own.`,
    ask: { q: 'Why does a metal conduct worse when it is hot?', a: ['It has fewer electrons', 'The trembling atoms disturb the waves of the electrons', 'The electrons freeze'], right: 1, why: 'In a perfect lattice the waves run through undisturbed. The more the atoms tremble, the more often an electron is thrown off its way.' },
    src: ['bloch', 'pauli', 'bcs', 'phys3'],
    sums: [['8.5 × 10²⁸', (8.96e6 / 63.546) * K.NA], ['about 1,600 kilometres', (K.hbar * (3 * Math.PI ** 2 * 8.5e28) ** (1 / 3)) / K.me / 1e3], ['only half full', 0.5], ['10 amperes', 10], ['1.5 square', 1.5], ['half a millimetre per second', (10 / (8.5e28 * K.e * 1.5e-6)) * 1e3], ['about three billion', (K.hbar * (3 * Math.PI ** 2 * 8.5e28) ** (1 / 3)) / K.me / (10 / (8.5e28 * K.e * 1.5e-6))], ['1928', 'bloch'], ['about five times', 5.47 / 1.12]],
    also: ['levels-become-bands', 'never-two-alike', 'metal-feels-cold'],
  },
  {
    id: 'is-the-future-fixed', theme: 'quantum', title: 'Is the future already fixed?', level: 3,
    line: 'If you knew exactly how everything is today, could you calculate tomorrow? Three experiments give three different answers.',
    thread: 'Not being able to predict and not being fixed are two different things.',
    acts: [
      { lab: 'attractors', set: { sys: 'lorenz', a: 10, b: 28, c: 2.667, n: 1500, start: 'blob', speed: 1, path: true }, here: 'Everything here follows from the start, and yet nobody can foresee it.', shots: [
        { title: 'Everything is fixed', say: 'A very simple model of weather. Three numbers, three formulas, no dice. If you start twice from exactly the same place, you get exactly the same. Here 1,500 copies start almost together.', reset: true, speed: 0.4, cam: { az: 20, el: 12, dist: 0.95, turn: 3 }, show: ['spread'], holds: r => +r.spread < 1 },
        { title: 'And yet lost', say: 'Almost is not enough. The small differences double about every {dbl:2} units of time, and soon the copies are everywhere. The future is fixed here, but you would have to know today with infinite accuracy.', skip: 14, cam: { az: 60, el: 14, dist: 0.95, turn: 2 }, show: ['spread', 'dbl'], chart: 's', secs: 14, holds: r => +r.ly > 0.7 && +r.spread > 3 },
      ] },
      { lab: 'nuclei', set: { view: 'crowd', kind: 'c14', pace: 0.08 }, here: 'Which atom is next? Nature itself does not seem to know.', over: 'So is all chance only our lack of knowledge? Look at something smaller.', shots: [
        { title: 'Without a reason', say: 'Atoms of carbon-14. They are all alike, down to the last detail. Nevertheless one decays now and another in ten thousand years. In more than a hundred years nobody has found a sign that gives away the next one.', reset: true, cam: { dist: 1, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: r => +r.left > 0 },
        { title: 'Or a hidden note?', say: 'Einstein did not like this. Perhaps, he thought, every atom carries a kind of hidden note with the time on it, and we just cannot read it. That sounds reasonable. For decades it was only a matter of taste.', skip: 4, cam: { az: 20, el: 12, dist: 0.9, turn: 2 }, show: ['time', 'left'], holds: r => +r.left > 0 },
      ] },
      { lab: 'bell', set: { model: 'cards', rate: 2000, free: true, a: 0, a2: 90, b: 45, b2: 135 }, here: 'Hidden notes can be put to the test.', over: 'Then in 1964 John Bell noticed that notes would leave a trace.', shots: [
        { title: 'With notes', say: 'Pairs of particles are asked far apart from each other. If both carry notes with their answers, then in the long run a certain number cannot exceed 2, however cleverly the notes are written. Here it is {S:3}.', reset: true, skip: 4, cam: { at: 'Bars', az: 12, el: 26, dist: 1.7 }, show: ['N', 'S', 'lim'], holds: r => +r.N > 2e3 && +r.S < 2.15 },
        { title: 'Nature', say: 'Nature gives {S:3}. This has been measured many times, most carefully since 2015. So such notes alone cannot explain it, unless the particles are linked over any distance. Many physicists conclude: the next answer does not exist yet.', set: { model: 'quantum' }, reset: true, skip: 4, cam: { at: 'Bars', az: 0, el: 22, dist: 1.8 }, show: ['N', 'S', 'lim'], secs: 13, holds: r => +r.S > 2.5 },
      ] },
    ],
    yours: { text: 'Turn the questions in the last experiment. For which angles is the difference between notes and nature largest?', keys: ['a', 'a2', 'b', 'b2', 'model'] },
    deep: `In 1814 Pierre-Simon Laplace imagined a mind that knows the place and speed of all particles. For it nothing would be uncertain, and the future would lie before its eyes like the past.

Chaos does not refute this. It only shows that the mind would need infinitely many digits. For the weather that means a limit of roughly two weeks, however large the computers become.

In quantum physics it is different. The limit that Bell found reads

$$|S| \\le 2$$

if the answers are fixed in advance and no influence is faster than light. Quantum theory allows up to $2\\sqrt2$, about 2.83. The experiments agree with quantum theory.

What follows from this is not settled. There are several ways to see it:

- Chance is real. The answer arises only when the question is asked. Many physicists hold this view.
- Everything is fixed after all, but by an influence that acts at once over any distance. This is what David Bohm’s theory of 1952 says.
- Everything happens, each time in a branch of its own. This is Hugh Everett’s idea of 1957. As a whole nothing is left to chance.
- Even the choice of the questions was fixed from the beginning. This cannot be refuted, but then one could not learn anything from any experiment.

No experiment so far decides between these. And about free will neither chaos nor chance says anything directly: a will that throws dice would not be any freer.`,
    ask: { q: 'What is the difference between chaos and quantum chance?', a: ['None, both are only lack of knowledge', 'In chaos everything follows from the start, with quantum chance, as far as we know, it does not', 'Chaos exists only in weather'], right: 1, why: 'In chaos the same start leads to the same end. With atoms that are exactly alike, different things can happen.' },
    src: ['laplace', 'lorenz', 'bell', 'hensen', 'bohm', 'everett', 'nubase', 'ecmwf'],
    sums: [['1,500 copies', 1500], ['ten thousand years', 'nubase'], ['more than a hundred years', 2026 - 1900], ['1964', 'bell'], ['2015', 'hensen'], ['1814', 'laplace'], ['about 2.83', 2 * Math.SQRT2], ['1952', 'bohm'], ['1957', 'everett']],
    also: ['butterfly', 'bells-bet', 'uranium-to-lead'],
  },
  {
    id: 'steadiest-beat', theme: 'quantum', title: 'The steadiest beat', level: 2,
    line: 'From the pendulum to a clock that would not be one second wrong since the Big Bang.',
    thread: 'Every clock counts something that repeats. The faster and the less disturbed, the better the clock.',
    acts: [
      { lab: 'pendulum', set: { kind: 'simple', n: 1, eps: 0.5, a1: 6, l1: 1, g: 9.81 }, here: 'A pendulum keeps time, as long as nothing around it changes.', shots: [
        { title: 'A string and a weight', say: 'A pendulum one metre long needs {T:3} seconds to swing to and fro, almost no matter how far it swings. In 1656 Christiaan Huygens built it into a clock. Suddenly clocks were wrong by seconds a day, no longer by a quarter of an hour.', reset: true, cam: { at: [0, -0.5, 0], az: 20, el: 8, dist: 0.65, turn: 2 }, show: ['T'], holds: r => Math.abs(+r.T - 2.0075) < 0.01 },
        { title: 'Everything disturbs it', say: 'But if it swings wider, it becomes slower. If it is warm, the rod grows longer. And at the equator gravity is weaker. No two pendulums are quite alike. What would you need? Something that is the same everywhere.', set: { a1: 60 }, reset: true, cam: { at: [0, -0.5, 0], az: 30, el: 10, dist: 0.7, turn: 2 }, show: ['T', 'ratio'], chart: 'per', holds: r => +r.ratio > 1.05 },
      ] },
      { lab: 'well', set: { view: 'mix', shape: 'double', w: 1.2, V0: 6, n: 1, n2: 2 }, here: 'Two states together make a beat that never wears out.', over: 'Atoms are the same everywhere. And something swings in them as well.', shots: [
        { title: 'A beat inside', say: 'An electron in two states at once. It sloshes to and fro, once in {beat:3} femtoseconds. The beat depends only on the distance of the two energies. No rod, no friction, no wear.', reset: true, cam: { at: 'Chance', az: 18, el: 14, dist: 1.7 }, show: ['beat', 'dE'], secs: 12, holds: r => +r.beat > 20 && +r.beat < 30 },
        { title: 'The second', say: 'Since 1967 the second has been defined like this: 9,192,631,770 swings of the microwave that belongs to two states of the caesium atom. Each such atom swings alike, in Paris, on the Moon and, as far as we can measure, ten billion years ago.', cam: { az: 30, el: 20, dist: 1.05, turn: 1 }, show: ['beat'], chart: 'E', holds: r => +r.beat > 20 && +r.beat < 30 },
      ] },
      { lab: 'clocks', set: { view: 'depth', q: 1.392e-9 }, here: 'The best clocks notice when you lift them.', over: 'What do you notice when clocks become good enough?', shots: [
        { title: 'Higher up it is later', say: 'Time itself is not the same everywhere. If one clock stands a metre higher than another, it runs ahead by {step:3} billionths of a second in a year. That is gravity. No clock on Earth can escape it.', reset: true, cam: { az: 25, el: 26, dist: 0.95, turn: 0.8 }, show: ['step'], holds: r => Math.abs(+r.step - 3.45) < 0.05 },
        { title: 'Clocks as rulers', say: 'The best clocks today count swings of light. They notice when you lift them by a centimetre. So a clock has become a tool for measuring heights, and one day perhaps for finding water or magma deep below.', cam: { az: -15, el: 34, dist: 1.05, turn: 0.8 }, show: ['step', 'gps'], holds: r => Math.abs(+r.step - 3.45) < 0.05 },
      ] },
    ],
    yours: { text: 'Raise the wall between the two rooms. What happens to the beat?', keys: ['V0', 'w', 'n2'] },
    deep: `For a pendulum of length $L$ and for two states with the energies $E_1$ and $E_2$ the beat is

$$T = 2\\pi\\sqrt{\\frac{L}{g}}, \\qquad f = \\frac{E_2 - E_1}{h}$$

In the first formula there are things that change: length and gravity. In the second there are only properties of the atom and a constant of nature.

A good clock needs a fast beat. If you count to ten billion in a second and lose one, that hardly matters. That is why the next generation counts light instead of microwaves, with some 400 thousand billion swings per second. The counting only became possible around the year 2000 with the frequency comb.

In the whole age of the universe the best of these clocks would not go wrong by one second. That is why the second is to be defined anew, probably in 2030.

Then there is a new difficulty: at this accuracy it is no longer clear what “the same time” means at all. If you want to compare two clocks in different cities, you have to know their difference in height to within a centimetre. Time and gravity can no longer be separated.`,
    ask: { q: 'Why are atoms better clocks than pendulums?', a: ['They are smaller', 'All atoms of one kind have exactly the same beat', 'They swing more slowly'], right: 1, why: 'A pendulum depends on its length, on the temperature and on the place. A caesium atom is like every other.' },
    src: ['huygens', 'si', 'chou', 'aeppli', 'comb', 'redefine', 'wilczynska'],
    sums: [['1656', 'huygens'], ['a quarter of an hour', 'huygens'], ['1967', 'si'], ['9,192,631,770', 'si'], ['ten billion years', 'wilczynska'], ['ten billion in', 9192631770], ['some 400 thousand billion', 429e12], ['2000', 'comb'], ['2030', 'redefine']],
    also: ['pendulum-keeps-time', 'thin-wall-sloshing', 'clock-deep-down'],
  },
] satisfies Connection[] as Connection[]
