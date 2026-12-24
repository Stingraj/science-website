import type { Topic } from './types'
const MBOC = { text: 'Alberts et al., Molecular Biology of the Cell, 4th edition, NCBI Bookshelf', url: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/' }, ATKINS = { text: 'Atkins, de Paula and Keeler, Atkins’ Physical Chemistry, Oxford University Press' }, ASD = { text: 'NIST Atomic Spectra Database', url: 'https://doi.org/10.18434/T4W30F' }, BP3D = { text: 'Mitsuhashi et al. 2009, BodyParts3D: 3D structure database for anatomical concepts, Nucleic Acids Research 37, D782', url: 'https://doi.org/10.1093/nar/gkn613' }, GRAY = { text: 'OpenStax, Anatomy and Physiology, 2nd edition', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' }, BNID = { text: 'Milo and Phillips, Cell Biology by the Numbers', url: 'https://book.bionumbers.org/' }
const NONE = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
const CAROTENE = String.raw`CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C/C(=C/C=C/C=C(/C=C/C=C(/C=C/C2=C(CCCC2(C)C)C)\C)\C)/C)/C`, RETINOL = String.raw`CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C/C(=C/CO)/C)/C`
export default [
  { id: 'atom-looks-like', lab: 'atom', title: 'What an atom looks like', level: 1, line: 'Not a tiny solar system. A cloud, with a shape you can calculate.',
    set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: false, axes: false },
    shots: [
      { title: 'A cloud', say: 'This is a hydrogen atom with its one electron. Every dot is a place where a measurement could find it. Where dots crowd together, you would find it more often.', cam: { az: 25, el: 16, dist: 1.05, turn: 3 }, show: ['name', 'r'], holds: r => /^79\.4 pm/.test(r.r) },
      { title: 'Nothing to touch', say: 'Come closer. There is no shell and no surface, only a chance that fades with distance. On average the electron is {r} from the centre.', cam: { az: 60, el: 10, dist: 0.42, turn: 3 }, chart: 'rad', show: ['r'] },
      { title: 'Give it energy', say: 'Lift the electron to the next level and the cloud changes shape. This one has two lobes with an empty plane between them. The electron is found on both sides, never in the plane.', set: { n: 2, l: 1, m: 0 }, cam: { az: 15, el: 8, dist: 1, turn: 3 }, show: ['name', 'an', 'E'], holds: r => r.an === 1 },
      { title: 'Shells inside shells', say: 'Cut open the 3s cloud. It is round, but it has {rn} empty shells inside it. These gaps are what a standing wave looks like in three dimensions.', set: { n: 3, l: 0, m: 0, cut: true }, cam: { az: 30, el: 22, dist: 0.85, turn: 2 }, show: ['rn', 'r'], chart: 'rad', holds: r => r.rn === 2 },
      { title: 'Petals', say: 'Higher still, the clouds become flowers. This is a 5f state. Nobody drew these shapes. They are the basic patterns a wave can hold around a point that pulls on it.', set: { n: 5, l: 3, m: 2, cut: false }, cam: { az: 40, el: 30, dist: 1, turn: 4 }, show: ['name', 'an', 'rn'] },
      { title: 'Many electrons', say: 'Iron has 26 electrons. They fill the patterns from the inside out, two to each. Which ones are left half empty decides how iron bonds, rusts and becomes a magnet.', set: { mode: 'element', el: 26, cut: true }, cam: { az: 20, el: 20, dist: 0.4, turn: 3 } },
    ],
    yours: { text: 'Go through the shapes of level 4. How many flat or cone-shaped gaps does each have? Compare it with the second number, l.', keys: ['n', 'l', 'm', 'cut'], set: { mode: 'orbital', n: 4, l: 1, m: 0, cut: false } },
    deep: `The electron in an atom is described by a wave, $\\psi$, that obeys Schrödinger's equation. The square of the wave, $|\\psi|^2$, gives the chance of finding the electron in each small piece of space. The dots here are drawn at random with exactly that chance.

For hydrogen the equation can be solved with pen and paper. The solutions carry three whole numbers. The first, $n$, sets the energy:

$$E_n=-\\frac{13.6\\ \\text{eV}}{n^2}$$

The second, $l$, counts the gaps that pass through the centre, flat or cone-shaped. The gaps shaped like spheres number $n-l-1$. The third, $m$, says how the pattern is turned.

How empty is an atom? The proton at the centre is about 60 000 times smaller than the cloud. If the cloud were one kilometre across, the proton would be a marble. The dot at the centre here is far too large, because at true size you could not see it.

For atoms with many electrons there is no exact solution, because the electrons push on each other. This laboratory then uses the usual approximation: each electron sees the nucleus partly hidden by the others. The order of filling and the rough sizes come out right. Fine details do not.`,
    ask: { q: 'An electron is in the state with two lobes and an empty plane between them. How does it get from one lobe to the other?', a: ['It jumps through the plane too fast to be seen', 'It goes round the edge', 'The question does not apply: it is one wave that fills both lobes', 'It cannot, so it stays in one lobe'], right: 2, why: 'The cloud is not a record of a small ball rushing about. The wave exists in both lobes at the same time. Only a measurement gives one place.' },
    src: [ATKINS, ASD, { text: 'Tiesinga et al. 2021, CODATA recommended values of the fundamental physical constants: 2018, Reviews of Modern Physics 93, 025010', url: 'https://doi.org/10.1103/RevModPhys.93.025010' }], also: ['atoms-glow', 'one-electron-two-slits'] },
  { id: 'atoms-glow', lab: 'atom', title: 'Why atoms glow in their own colours', level: 1, line: 'An electron can only stand on certain steps. Each fall gives one exact colour.',
    set: { mode: 'orbital', n: 1, l: 0, m: 0, Z: 1, count: 60000, cut: false, axes: false },
    shots: [
      { title: 'The lowest step', say: 'The electron of hydrogen on its lowest step. It needs {ion:3} electronvolts to be pulled off. It cannot sink lower, because no lower pattern exists.', cam: { az: 20, el: 14, dist: 1, turn: 3 }, show: ['E', 'ion'], chart: 'lev', holds: r => Math.abs(r.ion - 13.6) < 0.05 },
      { title: 'Lifted to step three', say: 'A spark or a flash of light lifts it to the third level. The cloud is now about eight times as wide. It will not stay here for long.', set: { n: 3, l: 1, m: 0 }, cam: { az: 50, el: 20, dist: 1, turn: 3 }, show: ['r', 'E'], chart: 'lev', holds: r => Math.abs(parseFloat(String(r.r)) / 0.794 - 8.3) < 0.1 },
      { title: 'Falling makes light', say: 'When it drops to level two, the difference leaves as light: {w}. Always that colour, in a laboratory on Earth and in a cloud in Orion.', cam: { az: 80, el: 12, dist: 0.6, turn: 3 }, show: ['w'], eq: 'h\\nu=E_3-E_2', holds: r => /656/.test(r.w) },
      { title: 'Bigger steps, bluer light', say: 'From level two down to level one is a much larger fall. The light is {w}. Your eye cannot see it, and the air above us absorbs it.', set: { n: 2, l: 1, m: 0 }, cam: { az: 30, el: 18, dist: 0.9, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /12[12]/.test(r.w) },
      { title: 'Another nucleus, another code', say: 'Give the nucleus two protons, as in helium with one electron gone. Every step is four times as high, and the same drop now gives another colour. That is why light can name the atom that sent it.', set: { n: 3, Z: 2 }, cam: { az: 10, el: 14, dist: 0.9, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /164/.test(r.w) },
    ],
    yours: { text: 'Find a drop that gives green or blue light. Which level does it start from? Try higher charges too.', keys: ['n', 'Z'], set: { Z: 1, n: 4, l: 1 } },
    deep: `The energy of an electron in hydrogen can only take the values $-13.6/n^2$ electronvolts. When it falls from level $a$ to level $b$, the light carries the difference:

$$\\frac1\\lambda=R\\,Z^2\\left(\\frac1{b^2}-\\frac1{a^2}\\right),\\qquad R=1.097\\times10^{7}\\ \\text{per metre}$$

Balmer found this pattern for visible hydrogen lines in 1885 by playing with numbers. It took Bohr until 1913 to give a reason and quantum mechanics until 1926 to give the right one.

The red line at 656 nanometres is why clouds of gas between the stars glow pink in photographs. The line at 121.6 nanometres, the strongest of all, lies in the ultraviolet. Light from the most distant galaxies is stretched so much on its way that this line arrives as red or infrared.

This is the basis of spectroscopy. In 1868 astronomers saw a yellow line in the light of the Sun that matched no known substance. They called it helium. It was found on Earth 27 years later.

The laboratory only shows drops to the next lower level. Real atoms may skip levels, as long as the shape number $l$ changes by one. Heavier atoms have the same kind of code, but hundreds or thousands of lines, because their electrons disturb each other.`,
    ask: { q: 'A gas cloud shows hydrogen’s red line, but at 1312 nanometres instead of 656. What is the best explanation?', a: ['The hydrogen there has two protons', 'The light was stretched to twice its length on the way to us', 'The atoms fell only half a step', 'The gas is twice as hot'], right: 1, why: 'The steps are the same everywhere. If the whole pattern of lines arrives stretched by one factor, space grew by that factor while the light travelled.' },
    src: [ASD, ATKINS, { text: 'NASA, What is spectroscopy? (Webb telescope)', url: 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-introduction/' }], also: ['atom-looks-like', 'everything-moves-away'] },
  { id: 'caffeine-shape', lab: 'molecule', title: 'The shape of caffeine', level: 1, line: 'Coffee keeps you awake because one molecule looks enough like another.', set: { smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', style: 'ball', h: true, labels: false, spin: false },
    shots: [
      { title: 'Twenty-four atoms', say: 'This is caffeine, {formula}: {n} atoms. Black is carbon, blue nitrogen, red oxygen and white hydrogen. The sticks are pairs of shared electrons.', cam: { az: 0, el: 20, dist: 1, turn: 8 }, show: ['formula', 'n'], holds: r => r.n === 24 },
      { title: 'Flat', say: 'Seen from the side it is nearly flat. Two rings are fused together, and electrons spread over both. Only the three outer groups with three hydrogens each stick out.', cam: { az: 90, el: 2, dist: 0.8, turn: 5 }, show: ['rings', 'rot'], holds: r => r.rings === 2 },
      { title: 'Its true outline', say: 'Atoms have no hard edge, but they do keep their distance. Drawn at that size, this is the shape that other molecules feel.', set: { style: 'space' }, cam: { az: 20, el: 45, dist: 0.9, turn: 8 } },
      { title: 'The molecule it copies', say: 'This is adenosine. It builds up in your brain while you are awake, fits into receptors there and makes you drowsy. Look at the pair of rings on one end.', set: { smiles: 'c1nc(c2c(n1)n(cn2)[C@H]3[C@@H]([C@@H]([C@H](O3)CO)O)O)N', style: 'ball' }, cam: { az: 10, el: 30, dist: 1, turn: 7 }, show: ['formula', 'mw'] },
      { title: 'The wrong key', say: 'Caffeine again. It slips into the same receptor but does not switch it on. While it sits there, adenosine cannot get in, and you do not notice how tired you are.', set: { smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', style: 'surface' }, cam: { az: -20, el: 40, dist: 0.95, turn: 8 }, show: ['tpsa', 'logp'] },
    ],
    yours: { text: 'Compare the ways of drawing. Each hides something and shows something. Then look at the same molecule with atom names.', keys: ['style', 'labels', 'h'] },
    deep: `The shape shown here was computed, not photographed. The program starts from a line of text that lists atoms and bonds, places the atoms in space, and lets them slide until bond lengths, angles and repulsions are as relaxed as possible. For small, stiff molecules such as caffeine the result agrees with X-ray structures to a few hundredths of a nanometre or better.

Why flat? Most atoms in the rings have three neighbours, spread flat around them, and their remaining electrons sit above and below the plane. They overlap with those of the next atom and form one cloud over both rings. Bending the ring would break that overlap and cost energy.

Adenosine and caffeine share the double ring, called a purine. The receptor holds adenosine by that ring and by its sugar. Caffeine has the ring but not the sugar, so it binds without setting off the signal. Chemists call such a molecule an antagonist.

Half of the caffeine you drink is still in your blood after about five hours, with large differences between people. The adenosine has not gone away in the meantime. It waits.

This page shows structure. It says nothing about what dose is safe for you.`,
    ask: { q: 'A chemist adds a large, bulky group to caffeine, sticking up out of the flat rings. What is the most likely effect?', a: ['It fits the receptor better, because there is more to hold', 'It no longer fits well, so it wakes you less', 'Nothing, because the formula of the rings has not changed', 'It turns into adenosine'], right: 1, why: 'The receptor has a narrow slot for a flat ring. Shape decides, not only the list of atoms.' },
    src: [{ text: 'PubChem, Caffeine, CID 2519', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/2519' }, { text: 'Fredholm et al. 1999, Actions of caffeine in the brain with special reference to factors that contribute to its widespread use, Pharmacological Reviews 51, 83' }], also: ['carrots-orange', 'potassium-gate'] },
  { id: 'carrots-orange', lab: 'molecule', title: 'Why carrots are orange', level: 1, line: 'A long chain where electrons roam free swallows blue light.', set: { smiles: CAROTENE, style: 'ball', h: true, labels: false, spin: false },
    shots: [
      { title: 'The colour of a carrot', say: 'Beta-carotene, {formula}. It or a close relative colours carrots, autumn leaves, egg yolk and flamingos. Its secret is the long chain in the middle.', cam: { az: 0, el: 25, dist: 1, turn: 5 }, show: ['formula', 'n'], holds: r => r.n === 96 },
      { title: 'Double, single, double, single', say: 'Along the chain, double and single bonds take turns, eleven double bonds in a row. In such a chain the outer electrons do not belong to one bond. They spread along the whole length.', set: { h: false }, cam: { az: 25, el: 12, dist: 0.42, turn: 4 } },
      { title: 'A long string has a low note', say: 'Electrons are waves, and a longer room lets them have lower steps of energy. Here the step is small enough for blue light, at about 450 nanometres. What is left for your eye is orange.', cam: { az: -30, el: 35, dist: 0.75, turn: 5 }, eq: '\\Delta E\\ \\text{shrinks as the chain grows}' },
      { title: 'Cut it in two', say: 'Your body can cut the chain in the middle. This is one half, vitamin A. It has only five double bonds in a row, so it absorbs in the ultraviolet and looks pale yellow.', set: { smiles: RETINOL, h: true }, cam: { az: 10, el: 25, dist: 1, turn: 6 }, show: ['formula', 'mw'] },
      { title: 'And then you can see', say: 'A close relative of this half sits in every light-sensing cell of your eye. When light hits it, a bend in the chain snaps straight. Every sight you have ever seen began with that movement.', cam: { az: 60, el: 15, dist: 0.7, turn: 6 } },
    ],
    yours: { text: 'Look at the whole pigment as a surface. The high number for fat preference explains why carrots need a little oil.', keys: ['style', 'h'], set: { smiles: CAROTENE, style: 'surface' } },
    deep: `A simple model already gets the trend right. Treat the shared electrons as waves in a box as long as the chain. The energy between the highest filled step and the lowest empty one is roughly

$$\\Delta E\\approx\\frac{h^2(N+1)}{8mL^2}$$

for $N$ electrons in a box of length $L$. As the chain grows, $L^2$ grows faster than $N$, so the step shrinks and the light it can absorb moves from ultraviolet to blue. Ethylene, with one double bond, absorbs near 165 nanometres. Vitamin A, with five in a row, absorbs near 325. Beta-carotene, with eleven, absorbs near 450.

The real step in long chains stops shrinking after a while, because double bonds stay a little shorter than single ones. The box model misses that.

Colour in dyes, in tomatoes and in the glowing screens of many phones follows the same rule: more freedom for electrons, redder light.

Plants do not make carotene for our sake. It gathers light that chlorophyll misses and takes up energy that could do damage. In autumn, green chlorophyll is broken down first, and the orange that was there all summer appears.`,
    ask: { q: 'A chemist makes a chain like carotene but with fifteen double bonds in a row. What colour of light will it absorb best?', a: ['Shorter waves than carotene, in the ultraviolet', 'Exactly the same as carotene', 'Longer waves than carotene, more towards green', 'No light at all'], right: 2, why: 'A longer chain has smaller steps of energy, and smaller steps match longer waves. The substance would look redder.' },
    src: [{ text: 'PubChem, beta-Carotene, CID 5280489', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/5280489' }, ATKINS, MBOC], also: ['atoms-glow', 'caffeine-shape'] },
  { id: 'blood-carries-oxygen', lab: 'protein', title: 'How blood carries oxygen', level: 2, line: 'Four proteins hold hands, and each oxygen makes it easier for the next.', set: { id: '4hhb', style: 'ribbon', color: 'chain', water: false, spin: false },
    shots: [
      { title: 'Four together', say: 'Haemoglobin, the red protein of blood. It is built from {ch} chains, two of one kind and two of another. A single red blood cell carries about 270 million of these.', cam: { az: 10, el: 15, dist: 1, turn: 5 }, show: ['ch', 'aa', 'res'], holds: r => r.ch === 4 },
      { title: 'Built from springs', say: 'Each chain is folded into short coiled rods called helices. They make up {h} of it. They hold a pocket open at exactly the right shape.', set: { color: 'structure' }, cam: { az: 50, el: 20, dist: 0.6, turn: 5 }, show: ['h', 'e'], holds: r => parseFloat(String(r.h)) > 70 },
      { title: 'The iron', say: 'In each pocket lies a flat ring with one iron atom at its centre, the haem. This is where one oxygen molecule sits down. Four haems, so four oxygens for each haemoglobin.', set: { color: 'chain' }, cam: { at: 'HEM', az: 20, el: 10, dist: 1.1, turn: 5 }, tags: [['Haem, with iron', 'HEM']] },
      { title: 'One helps the next', say: 'When oxygen binds, the iron moves by less than the width of an atom. It pulls a helix along, and the chains shift against each other. The other pockets then hold oxygen more strongly.', cam: { at: 'HEM', az: -30, el: 25, dist: 2.6, turn: 5 } },
      { title: 'Load up, let go', say: 'So it fills up almost completely in the lungs, where oxygen is plentiful, and gives up a large share in a working muscle. A carrier without this trick would hold on too tightly to be useful.', set: { style: 'surface' }, cam: { az: 0, el: 20, dist: 1, turn: 6 } },
    ],
    yours: { text: 'Compare with myoglobin, the single-chain store in muscles. It has one haem and no partner to shift.', keys: ['id', 'style', 'color'], set: { id: '1mbo', style: 'ribbon' } },
    deep: `If the four pockets acted alone, the share that is filled would rise smoothly with oxygen pressure. Instead it follows an S-shaped curve, described well by Hill's formula

$$Y=\\frac{p^{\\,n}}{p^{\\,n}+p_{50}^{\\,n}},\\qquad n\\approx2.8,\\quad p_{50}\\approx26\\ \\text{mmHg}$$

In the lungs, near 100 mmHg, about 97 percent of the places are taken. In resting tissue, near 40 mmHg, about 75 percent. In a muscle at work the pressure falls lower and more than half can be delivered.

The structure shown is the form without oxygen, solved at 1.74 ångström. Max Perutz spent 22 years on the first structure of haemoglobin and then showed that the molecule has two shapes, one that holds weakly and one that holds strongly.

Acid and carbon dioxide, which a busy muscle gives off, push the molecule towards the weak form. So oxygen is released where it is needed most. Carbon monoxide is dangerous for the same reason that oxygen is useful: it sits on the same iron, about 200 times more firmly.

In sickle cell disease one single building block out of 146 in one kind of chain is changed. The molecules then stick together into fibres and bend the whole cell.`,
    ask: { q: 'Imagine haemoglobin whose four pockets did not influence each other, but which still fills up completely in the lungs. What would go wrong?', a: ['It could not pick up oxygen', 'It would give up much less of its oxygen in the tissues', 'It would turn blue', 'Nothing would change'], right: 1, why: 'A pocket that holds firmly enough to fill in the lungs still holds firmly in the tissue. The switch between two shapes is what makes a large delivery possible.' },
    src: [{ text: 'Fermi et al. 1984, The crystal structure of human deoxyhaemoglobin at 1.74 Å resolution, J. Mol. Biol. 175, 159', url: 'https://doi.org/10.1016/0022-2836(84)90472-8' }, { text: 'RCSB Protein Data Bank, entry 4HHB', url: 'https://www.rcsb.org/structure/4HHB' }, MBOC], also: ['round-the-circulation', 'potassium-gate'] },
  { id: 'potassium-gate', lab: 'protein', title: 'The gate that lets only potassium through', level: 3, line: 'How a hole can pass the bigger ion and refuse the smaller one.', set: { id: '1bl8', style: 'ribbon', color: 'chain', water: false, spin: false },
    shots: [
      { title: 'A tent upside down', say: 'A channel from the membrane of a bacterium. {ch} identical chains lean together like the poles of a tent turned upside down. Your nerves use channels built on the same plan.', cam: { az: 20, el: 6, dist: 1, turn: 5 }, show: ['ch', 'aa', 'res'], holds: r => r.ch === 4 },
      { title: 'Down the hole', say: 'Look along the axis. There is a narrow way through the middle, and potassium ions are sitting in it. The X-rays caught them in the act.', cam: { az: 20, el: 86, dist: 0.75, turn: 4 }, tags: [['Potassium', 'K']] },
      { title: 'Stripped of water', say: 'In water, an ion is wrapped in water molecules. The narrow part is too tight for that coat. It must come off, and that costs a lot of energy.', cam: { at: 'K', az: 50, el: 8, dist: 1.4, turn: 5 } },
      { title: 'A perfect replacement', say: 'The wall of the narrow part is lined with oxygen atoms. They stand exactly as far from potassium as the water did. So potassium loses nothing when it steps in.', set: { style: 'ball', color: 'element' }, cam: { at: 'K', az: 80, el: 4, dist: 0.95, turn: 4 }, tags: [['Potassium', 'K']] },
      { title: 'Too small to pass', say: 'Sodium is smaller. The oxygens are too far away to replace its water, so for sodium it is cheaper to stay outside. About one sodium passes for every ten thousand potassium.', set: { style: 'surface', color: 'chain' }, cam: { az: 10, el: 40, dist: 0.95, turn: 5 } },
    ],
    yours: { text: 'Hunt for the narrow part yourself. Sticks coloured by element show the ring of red oxygens best.', keys: ['style', 'color'], set: { style: 'stick', color: 'element' } },
    deep: `Potassium ions have a radius of about 1.33 ångström, sodium ions about 0.95. A plain hole could keep out the larger one but never the smaller one. For decades this was a puzzle, because cells clearly do the opposite. In 1998 Roderick MacKinnon's group solved the structure shown here and the answer could be seen.

The narrow part, called the selectivity filter, is only 12 ångström long. It is lined by a sequence of five building blocks, threonine, valine, glycine, tyrosine and glycine, that is almost the same in every potassium channel from bacteria to people. Their oxygen atoms point inwards and form a stack of cages.

What counts is a balance of energies:

$$\\Delta G=\\Delta G_{\\text{lose the water}}+\\Delta G_{\\text{gain the cage}}$$

For potassium the two nearly cancel. For sodium the cage cannot shrink enough, so the sum is uphill.

Speed is the other marvel. Up to a hundred million ions pass each second, close to the limit at which they can arrive by drifting. Several ions stand in the filter in a row and push each other along, so holding tightly and passing quickly do not contradict each other.

The structure has a resolution of 3.2 ångström. At that level atoms are placed by fitting known building blocks into a blurred map. Later structures at 2.0 ångström confirmed the cages and showed the water in the cavity.`,
    ask: { q: 'Why is the small sodium ion kept out?', a: ['It is pushed away because it has a different charge', 'It gets stuck, because the hole is smaller than sodium', 'The cage of oxygens cannot get close enough to make up for its lost water', 'The channel closes when it senses sodium'], right: 2, why: 'Both ions carry one positive charge and both would fit. The difference is the price of leaving the water, and only potassium is paid back in full.' },
    src: [{ text: 'Doyle et al. 1998, The structure of the potassium channel: molecular basis of K⁺ conduction and selectivity, Science 280, 69', url: 'https://doi.org/10.1126/science.280.5360.69' }, { text: 'RCSB Protein Data Bank, entry 1BL8', url: 'https://www.rcsb.org/structure/1BL8' }], also: ['cell-battery', 'nerve-fires'] },
  { id: 'two-metres-of-dna', lab: 'protein', title: 'Two metres of DNA in every cell', level: 1, line: 'The thread of life is wound on spools, thirty million of them.', set: { id: '1aoi', style: 'ribbon', color: 'chain', water: false, spin: false },
    shots: [
      { title: 'A packing problem', say: 'Almost every cell of yours that has a nucleus packs about two metres of DNA into it, in a space a few thousandths of a millimetre wide. This is the first step of packing it.', cam: { az: 0, el: 10, dist: 1, turn: 5 }, show: ['what', 'res'] },
      { title: 'The spool', say: 'In the middle sit eight proteins called histones. They form a flat drum about six and a half nanometres across, eleven with the DNA around it. Similar drums are found in yeast, in plants and in you.', cam: { az: 40, el: 20, dist: 0.5, turn: 5 }, show: ['ch', 'aa'] },
      { title: 'Less than two turns', say: 'The DNA runs round the drum about one and two thirds times: {nt} building blocks, which is 146 pairs. A thread this stiff would never bend so sharply by itself.', cam: { az: 90, el: 4, dist: 0.95, turn: 4 }, show: ['nt'], holds: r => r.nt === 292 },
      { title: 'Held by charge', say: 'DNA is negative. The drum is covered with positive building blocks, and loose tails reach out between the turns. Attraction holds the thread, without tying it to any particular text.', set: { style: 'surface' }, cam: { az: 20, el: 35, dist: 0.9, turn: 5 } },
      { title: 'Open or shut', say: 'A cell reads a gene by loosening the spools around it. Small chemical marks on the tails say which stay tight. That is one reason why a skin cell and a nerve cell differ, with the same DNA.', set: { style: 'ribbon' }, cam: { az: -40, el: 25, dist: 1.05, turn: 6 } },
    ],
    yours: { text: 'Colour by mobility. The loose tails and the ends of the DNA move most.', keys: ['style', 'color'], set: { color: 'bfactor' } },
    deep: `The numbers are easy to check. A human cell carries two copies of about 3.1 billion pairs. Each pair adds 0.34 nanometres:

$$2\\times3.1\\times10^{9}\\times0.34\\ \\text{nm}\\approx2.1\\ \\text{m}$$

One spool with the free piece between it and the next takes up roughly 200 pairs. So one cell needs about 30 million spools. Together they shorten the thread about sevenfold. Loops, held by ring-shaped proteins, and the way whole regions clump together do the rest. Older textbooks show a neat 30-nanometre fibre as the next step. In living cells that fibre has been hard to find, and packing seems far less regular.

The structure shown was solved in 1997 at 2.8 ångström. It contains two copies each of four histones, H2A, H2B, H3 and H4. Between species these proteins hardly change. The H4 of a pea and of a cow differ in only two of 102 places, which says that almost every change must have been harmful.

The tails that stick out carry the marks. Adding an acetyl group removes a positive charge and loosens the grip. Other marks are signals for proteins that pack more tightly. The study of these marks is a large part of epigenetics.`,
    ask: { q: 'Why do histones work on every stretch of DNA, whatever the genes say?', a: ['They read the letters and choose suitable ones', 'They hold the backbone, which is the same all along the thread', 'They are glued on by a special enzyme for each gene', 'They only touch the ends'], right: 1, why: 'The charged backbone looks the same everywhere. Some sequences bend a little more easily and are preferred, but any sequence can be wound.' },
    src: [{ text: 'Luger et al. 1997, Crystal structure of the nucleosome core particle at 2.8 Å resolution, Nature 389, 251', url: 'https://doi.org/10.1038/38444' }, { text: 'RCSB Protein Data Bank, entry 1AOI', url: 'https://www.rcsb.org/structure/1AOI' }, MBOC], also: ['gene-to-protein', 'cell-tour'] },
  { id: 'fire-needs-spark', lab: 'kinetics', title: 'Why fire needs a spark', level: 1, line: 'Wood and air can lie together for years. Then one match is enough.', set: { T: 260, Ea: 30, Q: 20, cat: false, n: 700, frac: 0.5 },
    shots: [
      { title: 'Nothing happens', say: 'Two gases, blue and orange. They would release energy if they reacted. They collide all the time, and yet almost nothing happens.', cam: { az: 20, el: 18, dist: 1, turn: 3 }, show: ['A', 'C'], skip: 2, holds: r => r.C < 25 },
      { title: 'The hill in between', say: 'To react, the partners must first loosen their old bonds. That takes energy, like a hill in front of a valley. At this temperature only {arr:2} percent of hits bring enough.', cam: { az: 45, el: 10, dist: 0.5, turn: 4 }, show: ['arr', 'ok'], eq: 'e^{-E_a/RT}', holds: r => r.arr < 0.001 && r.C === 0 },
      { title: 'Turn up the heat', say: 'Now it gets hotter. Molecules move somewhat faster, but the share that clears the hill grows enormously. Violet and yellow products appear everywhere.', ramp: { T: [260, 1100] }, cam: { az: 10, el: 25, dist: 0.95, turn: 3 }, show: ['C', 'arr'], chart: 'c', secs: 14, holds: r => r.C > 60 },
      { title: 'Not faster. Many more', say: 'From 260 to 1100 kelvin the average speed only doubles. The chance per collision rises to {arr:2} percent. Chemistry lives in the rare, fast few.', cam: { az: -20, el: 14, dist: 0.8, turn: 3 }, show: ['arr', 'ok'], chart: 'arr', holds: r => r.arr > 2 },
      { title: 'What a spark does', say: 'A spark heats a tiny spot. There the reaction runs and releases energy, which heats the next spot. When each spot can light its neighbour, you have a fire.', cam: { az: 60, el: 30, dist: 1.05, turn: 4 }, show: ['C', 'D'], chart: 'c' },
    ],
    yours: { text: 'Keep it cold and lower the hill instead. How low must it be before the gases react by themselves?', keys: ['T', 'Ea'], set: { T: 300, Ea: 30 } },
    deep: `The share of collisions with energy of at least $E_a$ is close to

$$e^{-E_a/RT}$$

This factor, named after Arrhenius, is one of the most useful rules in chemistry. For many reactions near room temperature it means that ten degrees more roughly doubles the speed. It is why a refrigerator keeps milk fresh and why a pressure cooker saves time.

In the box, molecules are plain hard balls, not real substances. Two of them react when the energy along the line between their centres exceeds the hill. The laboratory counts how many hits succeed and compares the share with the formula.

One thing is different from a real fire. The walls here hold the temperature fixed, so the energy set free is carried away. In a real flame it stays, and the temperature climbs by itself. This feedback is why fires start suddenly. If heat is produced faster than it escapes, there is no middle state, only cold or burning.

Many real flames also involve fragments called radicals. Each one that reacts creates more of them, which adds a second kind of runaway to the thermal one. Hydrogen and oxygen explode for that reason.`,
    ask: { q: 'A stack of paper lies in air for ten years without burning. Why?', a: ['Paper and oxygen have less energy than ash and carbon dioxide', 'Hardly any collision at room temperature has enough energy to start the reaction', 'Oxygen cannot reach the paper', 'Paper has first to absorb water'], right: 1, why: 'Burning is downhill in the end, but the hill in between is high. At room temperature the share of hits that clear it is almost zero, though never exactly zero: old paper turns yellow.' },
    src: [ATKINS, { text: 'IUPAC Gold Book, Arrhenius equation', url: 'https://doi.org/10.1351/goldbook.A00446' }], also: ['catalyst', 'what-is-pressure'] },
  { id: 'catalyst', lab: 'kinetics', title: 'What a catalyst does', level: 1, line: 'It does not push. It shows a lower pass through the mountains.', set: { T: 260, Ea: 30, Q: 10, cat: false, n: 700, frac: 0.5 },
    shots: [
      { title: 'Stuck in the cold', say: 'The same two gases at 260 kelvin. The hill between them and their products is 30 kilojoules per mole high, and nearly every collision fails.', cam: { az: 15, el: 18, dist: 1, turn: 3 }, skip: 2, show: ['C', 'arr'], holds: r => r.C < 25 },
      { title: 'Add a catalyst', say: 'Same temperature, same gases, but now with a catalyst. It offers another way to react, over a lower hill. Products appear much sooner.', set: { cat: true }, reset: true, cam: { az: 40, el: 20, dist: 0.9, turn: 3 }, show: ['C', 'arr'], chart: 'c', secs: 12, skip: 9, holds: r => r.C > 15 },
      { title: 'How much it changes', say: 'The share of hits with enough energy is now {arr:3} percent. No molecule moves faster than before. More of them are simply fast enough.', cam: { az: 70, el: 12, dist: 0.5, turn: 4 }, show: ['arr', 'ok'], holds: r => r.arr > 0.3 && r.C > 5 },
      { title: 'What it cannot do', say: 'The valley behind the hill has not moved. The balance the gases head for is the same with or without a catalyst. It gets there sooner, that is all.', cam: { az: 20, el: 30, dist: 1, turn: 3 }, show: ['K', 'Ke'], chart: 'c', holds: r => r.Ke > 1 },
      { title: 'In a car and in you', say: 'A few grams of platinum metals in a car cleans the exhaust for years, because it comes out of each round unchanged. In your body, thousands of enzymes do the same job.', cam: { az: -20, el: 22, dist: 1.05, turn: 4 }, show: ['C', 'D'] },
    ],
    yours: { text: 'Switch the catalyst off again. How hot must you go to reach the same share of successful hits?', keys: ['cat', 'T'], set: { cat: false } },
    deep: `Reactions go faster when the hill gets lower:

$$k=A\\,e^{-E_a/RT}$$

Because the height stands in the exponent, a modest change has a huge effect. Lowering a hill from 75 to 45 kilojoules per mole at room temperature speeds a reaction up about 180 000 times.

A catalyst never changes where the balance lies. It lowers the hill for the way back by just as much. If it could shift the balance, you could move it in and out of a box and gain energy for free.

Solid catalysts such as platinum hold molecules on their surface, stretch or break a bond, and let the pieces find each other. Enzymes fold around the partners and hold them in the position halfway through the reaction. Some are close to perfect. Catalase, which destroys hydrogen peroxide in your cells, handles millions of molecules each second.

The most important industrial catalyst may be iron. It makes ammonia from the nitrogen of the air, and fertiliser made this way helps to feed close to half of the people alive.

In this model the catalyst is only a lower hill. A real one offers a route with several steps, needs a surface, and can be poisoned. Lead in petrol ruined catalysts in cars, which is one reason why it was banned.`,
    ask: { q: 'A reaction has reached balance with 30 percent product. You add a perfect catalyst. What happens to the share of product?', a: ['It climbs to 100 percent', 'It stays at 30 percent', 'It falls, because the way back is faster', 'It doubles'], right: 1, why: 'Both directions speed up by the same factor. A catalyst changes how soon balance is reached and never where it lies.' },
    src: [ATKINS, { text: 'IUPAC Gold Book, catalyst', url: 'https://doi.org/10.1351/goldbook.C00876' }, { text: 'Erisman et al. 2008, How a century of ammonia synthesis changed the world, Nature Geoscience 1, 636', url: 'https://doi.org/10.1038/ngeo325' }], also: ['fire-needs-spark'] },
  { id: 'cell-tour', lab: 'cell', title: 'A tour of a human cell', level: 1, line: 'A city with a library, power stations, factories and roads.', set: { view: 'cell', focus: 'all', cut: true, skeleton: true, names: true, size: 20 },
    shots: [
      { title: 'The whole city', say: 'A typical human cell, cut open. In life it is about a fiftieth of a millimetre wide. You are made of some thirty trillion of them.', cam: { az: 35, el: 28, dist: 1.05, turn: 4 }, show: ['vol'] },
      { title: 'The library', say: 'The nucleus keeps the DNA. Its wall has gates that let messages out but keep the originals safe. The dark ball inside makes parts for the protein factories.', set: { focus: 'nucleus' }, cam: { at: 'Nucleus', az: 25, el: 20, dist: 0.5, turn: 4 } },
      { title: 'The factories', say: 'Folded sheets wrap around the nucleus. The dots on them are ribosomes, which read messages and build proteins, a few building blocks each second.', set: { focus: 'rer' }, cam: { at: 'Rough endoplasmic reticulum', az: 55, el: 22, dist: 0.42, turn: 4 } },
      { title: 'The post office', say: 'New proteins travel to the Golgi apparatus, a stack of flat bags. Here they are finished, sorted and sent off in small bubbles.', set: { focus: 'golgi' }, cam: { at: 'Golgi apparatus', az: 10, el: 25, dist: 0.36, turn: 4 } },
      { title: 'The power stations', say: 'Mitochondria burn food with oxygen and make ATP, the fuel of the cell. You turn over roughly your own weight in ATP every day.', set: { focus: 'mitochondria' }, cam: { at: 'Mitochondria', az: 70, el: 20, dist: 0.36, turn: 5 } },
      { title: 'The roads', say: 'Fine tubes grow from one centre in all directions. Motor proteins walk along them and haul cargo. In a dividing cell the same tubes pull the chromosomes apart.', set: { focus: 'centrosome' }, cam: { at: 'Centrosome', az: 30, el: 30, dist: 0.6, turn: 5 } },
    ],
    yours: { text: 'Choose a part and find it. Then close the cell and see how little shows from outside.', keys: ['focus', 'cut', 'skeleton'], set: { focus: 'all' } },
    deep: `The sizes in this model are roughly to scale, but it is a drawing with far too few parts. A real cell can have a thousand mitochondria. It is also far more crowded: proteins fill about a quarter of the space, and nothing is empty between them. No cell looks exactly like this one, because a nerve cell, a red blood cell and a muscle cell differ in almost everything.

Some numbers give a sense of scale. The nucleus is 5 to 10 micrometres wide. A mitochondrion is about half a micrometre thick, the size of a bacterium. That is no accident. Mitochondria descend from bacteria that moved into a larger cell more than a billion years ago. They still have their own small ring of DNA with 37 genes.

A ribosome joins about 5 amino acids each second in human cells, so an average protein takes a minute or two. A cell may hold several million ribosomes.

Motor proteins called kinesins walk along the tubes in steps of 8 nanometres, about a hundred steps each second. In the long nerve cells of your legs they carry supplies over a metre, which takes days.

The estimate of the number of cells in the body, about 30 trillion for a person of 70 kilograms, includes mostly red blood cells.`,
    ask: { q: 'A cell makes and exports large amounts of protein, like those in the pancreas that make digestive juice. Which part would you expect to be unusually large?', a: ['The folded sheets with ribosomes', 'The cell membrane', 'The DNA', 'The centrosome'], right: 0, why: 'Proteins for export are built on the ribosome-covered sheets. Under the microscope such cells are packed with them.' },
    src: [MBOC, BNID, { text: 'Sender, Fuchs and Milo 2016, Revised estimates for the number of human and bacteria cells in the body, PLOS Biology 14, e1002533', url: 'https://doi.org/10.1371/journal.pbio.1002533' }], also: ['why-cells-are-small', 'cell-battery'] },
  { id: 'why-cells-are-small', lab: 'cell', title: 'Why cells are small', level: 2, line: 'Double the size and everything inside takes four times as long to arrive.', set: { view: 'cell', focus: 'all', cut: true, skeleton: false, names: false, size: 20 },
    shots: [
      { title: 'An ordinary cell', say: 'This cell is {p.size} micrometres wide. Oxygen that enters at the wall reaches the middle in {to2}. Nothing carries it. It gets there by being jostled at random.', cam: { az: 35, el: 26, dist: 1, turn: 3 }, show: ['to2', 'sv'], holds: r => r.to2raw < 0.02 },
      { title: 'Ten times wider', say: 'Stretch it to 200 micrometres. The way is ten times as long, but the time is a hundred times as long: {to2}. Random steps are quick over short ways and hopeless over long ones.', set: { size: 200 }, cam: { az: 60, el: 20, dist: 0.7, turn: 3 }, show: ['to2', 'sv'], chart: 'diff', eq: 't\\approx\\frac{r^2}{6D}', holds: r => r.to2raw > 0.5 },
      { title: 'More mouths than doors', say: 'There is a second problem. Volume grows faster than surface. Each cubic micrometre now has only {sv:2} square micrometres of wall to feed it, a tenth of before.', cam: { az: 20, el: 35, dist: 1.1, turn: 3 }, show: ['vol', 'area', 'sv'], holds: r => r.sv < 0.04 },
      { title: 'A millimetre', say: 'At one millimetre oxygen needs {to2} to reach the middle. A protein needs {tpr} to drift from side to side. A cell that burns fuel would suffocate in the middle.', set: { size: 1000 }, cam: { az: 70, el: 18, dist: 0.8, turn: 3 }, show: ['to2', 'tpr', 'tmo'], chart: 'diff', holds: r => r.to2raw > 15 },
      { title: 'Ways to cheat', say: 'Some cells are huge all the same. An egg is mostly stored food. A nerve cell is long but thin, and motors haul its cargo. Large animals solved it with blood, so that no cell is far from oxygen.', set: { size: 20, skeleton: true }, cam: { az: 40, el: 28, dist: 1, turn: 4 }, show: ['tmo', 'tpr'] },
    ],
    yours: { text: 'Find the size at which a walking motor beats random drifting for a protein.', keys: ['size'], set: { size: 20 } },
    deep: `A molecule in water is hit from all sides trillions of times each second. Its path is a random walk. The distance it gets from the start grows only with the square root of time:

$$\\langle r^2\\rangle=6Dt$$

So the time to cover a distance grows with its square. For oxygen in a cell $D$ is about 2000 square micrometres per second, for a protein about 10.

A motor protein walks at a steady speed, about 0.8 micrometres per second. Its time grows in step with distance, not with its square. For small ways drifting wins, for long ways walking wins. The two curves cross where $r^2/6D=r/v$.

The surface problem is pure geometry. For a ball, surface divided by volume is $6/d$. A cell of 20 micrometres has 0.3 square micrometres for each cubic micrometre. At 200 it has a tenth of that. The same rule helps to explain why a mouse eats about an eighth of its weight a day and an elephant only one or two hundredths, and why your lungs and gut are folded into so many small spaces.

Bacteria, only one micrometre wide, live without motors or bloodstream because drifting serves them within milliseconds. A few giants exist. Thiomargarita magnifica, described in 2022 from the Caribbean, is about a centimetre long. It is a thin living layer around an enormous store.`,
    ask: { q: 'Oxygen drifts to the middle of a cell in 10 milliseconds. How long would it need in a cell three times as wide?', a: ['10 milliseconds', '30 milliseconds', '90 milliseconds', '270 milliseconds'], right: 2, why: 'Time grows with the square of the distance: three times as far takes nine times as long.' },
    src: [BNID, MBOC, { text: 'Volland et al. 2022, A centimeter-long bacterium with DNA contained in metabolically active, membrane-bound organelles, Science 376, 1453', url: 'https://doi.org/10.1126/science.abb3634' }], also: ['cell-tour', 'blind-cell-finds-food'] },
  { id: 'cell-battery', lab: 'cell', title: 'The battery in every cell', level: 2, line: 'A few ions leak out, and the wall of the cell is charged like a battery.', set: { view: 'membrane', cin: 140, cout: 5, temp: 37, open: 60 },
    shots: [
      { title: 'A wall of fat', say: 'The skin of a cell from very close. Two layers of fatty molecules, tails inwards, about five nanometres thick. Salt cannot cross it, and water only seeps through.', cam: { az: 25, el: 14, dist: 0.95, turn: 3 }, show: ['th'], tags: [['Outside the cell', 'Outside the cell'], ['Inside the cell', 'Inside the cell']] },
      { title: 'Crowded inside', say: 'Pumps have packed the inside with potassium. There is {ratio:2} times as much as outside. Given a way out, more ions will leave than return, by chance alone.', cam: { az: 50, el: -8, dist: 0.7, turn: 3 }, show: ['ratio'], holds: r => Math.abs(r.ratio - 28) < 0.5 },
      { title: 'One kind of door', say: 'Here is a channel that lets only potassium through. Each ion that slips out carries a positive charge with it. The inside is left a little negative.', cam: { at: 'Potassium channel', az: 30, el: 12, dist: 0.45, turn: 4 }, show: ['net'] },
      { title: 'It stops itself', say: 'The negative inside pulls the ions back. Very soon as many return as leave. The voltage at which that happens is {nernst:2} millivolts.', cam: { at: 'Potassium channel', az: 80, el: 6, dist: 0.6, turn: 3 }, show: ['nernst', 'net'], eq: 'E=\\frac{RT}{F}\\ln\\frac{[K]_{out}}{[K]_{in}}', holds: r => r.nernst < -85 && r.nernst > -93 },
      { title: 'Salt from outside', say: 'Add potassium outside, up to forty units, and the voltage shrinks to {nernst:2} millivolts. This is why doctors watch potassium in the blood so closely: every heartbeat depends on this balance.', ramp: { cout: [5, 40] }, cam: { az: 20, el: 20, dist: 0.95, turn: 2 }, show: ['nernst', 'ratio'], chart: 'nernst', secs: 13, holds: r => r.nernst > -40 },
    ],
    yours: { text: 'Make both sides equal. What voltage do you expect? Then try more outside than inside.', keys: ['cin', 'cout', 'temp'], set: { cin: 140, cout: 5 } },
    deep: `Two pulls act on each ion: crowding pushes it out, voltage pulls it back. They cancel at the voltage found by Walther Nernst in 1889:

$$E=\\frac{RT}{zF}\\ln\\frac{c_{\\text{out}}}{c_{\\text{in}}}$$

At body temperature this is about 61 millivolts for each factor of ten in concentration. With 140 inside and 5 outside it gives about −89.

Real nerve cells rest near −65 to −70 millivolts, because a little sodium leaks in as well. The Goldman equation counts all ions at once, each weighted by how easily it passes.

Remarkably few ions have to move. The wall stores charge like a capacitor of about one microfarad for each square centimetre. To charge a cell 20 micrometres wide to −89 millivolts, some 7 million potassium ions must leave. It holds about 350 billion. So the concentrations hardly change, and the battery is charged almost for free.

Seventy millivolts sounds small. Across a wall five nanometres thick it is an electric field of 14 million volts per metre, several times the field that makes lightning jump through air.

The pumps that keep the difference going exchange three sodium for two potassium, and pay for it with one ATP. At rest, they use a fifth or more of all the energy you spend.`,
    ask: { q: 'You swap the potassium channel for one that lets only sodium pass. Sodium is plentiful outside and scarce inside. What happens to the inside?', a: ['It becomes negative, as before', 'It becomes positive', 'Nothing, since both ions carry the same charge', 'It loses all its potassium'], right: 1, why: 'Sodium now drifts inwards and brings positive charge. That is exactly what happens for a thousandth of a second when a nerve fires.' },
    src: [MBOC, BNID, { text: 'Hille, Ion Channels of Excitable Membranes, 3rd edition, Sinauer' }], also: ['nerve-fires', 'potassium-gate'] },
  { id: 'gene-to-protein', lab: 'dna', title: 'How a gene becomes a protein', level: 1, line: 'Three letters at a time, a message turns into a machine.', set: { twist: 1, T: 37, read: true, letters: true, back: true },
    shots: [
      { title: 'A real gene', say: 'These are the first {n} letters of the message for human insulin, written as DNA. Two strands wind around each other. The steps between them are pairs of letters.', cam: { az: 10, el: 12, dist: 1, turn: 2 }, show: ['n', 'nm'], holds: r => r.n === 162 },
      { title: 'A fits T, G fits C', say: 'A always faces T, and G always faces C, because only these pairs have the right width and matching hydrogen bonds. So one strand is enough to rebuild the other.', cam: { az: 30, el: 6, dist: 0.36, turn: 2 }, show: ['gc'] },
      { title: 'A copy that travels', say: 'The gene stays in the nucleus. A machine opens the ladder and writes a copy in RNA, a similar molecule in which U stands for T. The copy leaves for the factories.', cam: { az: -20, el: 16, dist: 0.5, turn: 2 }, show: ['rna'] },
      { title: 'Three letters, one word', say: 'The picture still shows the copying. Later a ribosome reads the copy, three letters at a time. Each word names one of twenty building blocks. The word being read now stands for {last}.', cam: { az: 0, el: 22, dist: 0.6, turn: 2 }, show: ['last', 'aa'], play: true },
      { title: 'A chain that folds', say: 'The first word, ATG, means start. The chain grows and folds into a shape as it leaves the machine. This beginning, 24 blocks long, is only an address label. It is cut off. After one more cut, insulin remains.', cam: { az: 25, el: 18, dist: 1.05, turn: 2 }, show: ['aa'], holds: r => String(r.aa).startsWith('MALW') },
    ],
    yours: { text: 'Change one letter in the gene and watch the protein. Some changes do nothing, some change one block, and some end the chain early.', keys: ['seq', 'read'] },
    deep: `Four letters in groups of three give $4^3=64$ words. Twenty amino acids and a stop signal need only 21, so most amino acids have several words. This slack protects us: many single-letter mistakes, mostly in the third place, change nothing.

The code is nearly the same in every living thing. That is why bacteria and yeast can make human insulin, which bacteria have done since 1982 and yeast soon after. Before that, it came from the pancreas of pigs and cattle.

Insulin has a longer story than most proteins. The full chain has 110 blocks. The first 24 guide it into the export route and are cut off. Then the rest folds, three bridges of sulphur lock it, and a middle piece is cut out. Two short chains of 21 and 30 blocks stay behind, held by the bridges. That is the hormone in your blood.

A human gene is also usually interrupted by stretches that carry no protein message. They are cut out of the RNA before it leaves the nucleus. The text shown here is the finished message, written as DNA.

The copying is astonishingly careful. After proofreading and repair, about one letter in a billion is wrong each time a cell divides. Ribosomes are less careful, with about one wrong block in ten thousand, because a bad protein is thrown away while a bad gene is kept.`,
    ask: { q: 'One letter in the middle of a gene is lost altogether. Why is that usually worse than one letter being wrong?', a: ['Because the strand breaks', 'Because every three-letter word after it is read out of step', 'Because the cell runs out of letters', 'Because the gene can no longer be copied'], right: 1, why: 'There are no spaces between the words. Removing one letter shifts all that follow, and the rest of the protein turns into nonsense.' },
    src: [MBOC, { text: 'NCBI Gene, INS insulin, Homo sapiens', url: 'https://www.ncbi.nlm.nih.gov/gene/3630' }, { text: 'Watson and Crick 1953, Molecular structure of nucleic acids, Nature 171, 737', url: 'https://doi.org/10.1038/171737a0' }], also: ['two-metres-of-dna', 'dna-falls-apart'] },
  { id: 'dna-falls-apart', lab: 'dna', title: 'Why hot DNA falls apart', level: 2, line: 'Heat unzips the ladder, and a famous test depends on it.', set: { seq: 'ATATTAATGCGCGGCCGCGCATTATATA', twist: 1, T: 37, read: false, letters: true, back: true },
    shots: [
      { title: 'At body temperature', say: 'A short piece of DNA at 37 degrees. Each pair is held by weak hydrogen bonds, and each step also sticks to the next. Together that is enough.', cam: { az: 15, el: 12, dist: 1, turn: 3 }, show: ['op', 'gc'], holds: r => r.op < 25 },
      { title: 'Warming', say: 'Now the water gets hotter. Watch the two ends first. They are rich in A and T, which hold each other with two bonds instead of three.', ramp: { T: [37, 66] }, cam: { az: 30, el: 8, dist: 0.8, turn: 2 }, show: ['op'], chart: 'melt', secs: 13, holds: r => r.op > 15 },
      { title: 'The strong middle', say: 'The middle is made of G and C only. It holds on longer. The difference is not only the third bond: neighbouring G and C pairs also stack more tightly.', cam: { az: 0, el: 10, dist: 0.45, turn: 3 }, show: ['op', 'gc'] },
      { title: 'All apart', say: 'At 95 degrees the strands have let go completely. Nothing is broken: each strand is whole, and all its letters are still in order.', ramp: { T: [66, 95] }, cam: { az: 20, el: 18, dist: 1, turn: 3 }, show: ['op'], chart: 'melt', holds: r => r.op > 95 },
      { title: 'And back again', say: 'Cool it, and the partners find each other. Laboratories use this to copy DNA. They heat, cool, let an enzyme build the missing half, and double the amount. Thirty rounds make a billion copies.', ramp: { T: [95, 45] }, cam: { az: 40, el: 14, dist: 1, turn: 3 }, show: ['op'], chart: 'melt', secs: 14, holds: r => r.op < 40 },
    ],
    yours: { text: 'Write a sequence that stays closed at 80 degrees, with no more than 28 letters.', keys: ['seq', 'T'], set: { T: 60 } },
    deep: `Whether a strand stays paired is a contest between energy and disorder:

$$\\Delta G=\\Delta H-T\\,\\Delta S$$

Pairing releases heat, which favours the ladder. Two free strands can take many more shapes, which favours falling apart. The disorder term grows with temperature, so above some point it wins. The change is sharp because each step holds its neighbours: once a few open, the next go more easily.

Marmur and Doty found in 1962 that the melting temperature rises in a straight line with the share of G and C. For long DNA in salt water, each percent adds about 0.4 degrees. Later work measured every possible pair of neighbouring steps. Such tables predict melting temperatures of short strands to within a couple of degrees.

The laboratory uses a simpler rule: every pair has its own chance of being open, which depends on the letters around it and on temperature. It shows the order of events well, but it does not replace the tables for planning an experiment. Salt matters too. With less salt the negative backbones push each other apart and DNA melts sooner.

The copying method is called PCR. It was invented in 1983 by Kary Mullis, and became practical with an enzyme from bacteria in hot springs, which survives the heating. The tests for the coronavirus were its largest use so far.`,
    ask: { q: 'A bacterium lives in a spring at 85 degrees. Its ribosomal RNA must keep its paired regions closed. What would you expect in them?', a: ['Very many A–T or A–U pairs', 'Very many G–C pairs', 'No pairs at all', 'Shorter paired regions than in cooler species'], right: 1, why: 'G–C pairs stay closed at higher temperature. In species that live in heat, the paired parts of such RNA really are rich in G and C.' },
    src: [{ text: 'Marmur and Doty 1962, Determination of the base composition of DNA from its thermal denaturation temperature, J. Mol. Biol. 5, 109', url: 'https://doi.org/10.1016/S0022-2836(62)80066-7' }, { text: 'SantaLucia 1998, A unified view of polymer, dumbbell, and oligonucleotide DNA nearest-neighbor thermodynamics, PNAS 95, 1460', url: 'https://doi.org/10.1073/pnas.95.4.1460' }], also: ['gene-to-protein'] },
  { id: 'blind-cell-finds-food', lab: 'microbe', title: 'How a blind cell finds food', level: 2, line: 'It cannot see, steer or feel a direction. It has a memory of three seconds.', set: { n: 400, v: 20, run: 0.86, sense: 0, food: 'side', trails: true, big: 4 },
    shots: [
      { title: 'Run and tumble', say: 'Bacteria swimming in water. Each one runs straight for about a second, stops, tumbles, and sets off in a new direction it cannot choose. It cannot choose where to go.', cam: { az: 20, el: 24, dist: 0.6, turn: 4 }, show: ['run', 'len'], skip: 2 },
      { title: 'No sense of taste', say: 'There is more food on the right. These cells cannot taste it. They wander for a long time and get nowhere in particular.', cam: { az: 10, el: 22, dist: 1, turn: 2 }, show: ['near', 'dr'], chart: 'm', skip: 15, holds: r => Math.abs(r.dr) < 3.5 },
      { title: 'One simple rule', say: 'Now they can taste. A cell does not compare its two ends. It compares now with a few seconds ago. If life is getting better, it tumbles later. That is the whole rule.', set: { sense: 1.5 }, reset: true, cam: { az: 40, el: 18, dist: 0.5, turn: 4 }, show: ['run', 'dr'], skip: 4 },
      { title: 'It works', say: 'Nobody steers, and yet the crowd moves to the right. Good runs last a little longer than bad ones. The share in the rich third is now {near:2} percent.', cam: { az: 0, el: 30, dist: 1.05, turn: 1.5 }, show: ['near', 'dr'], chart: 'm', skip: 40, holds: r => r.near > 42 },
      { title: 'Syrup, not water', say: 'For something this small, water feels like thick honey. When the motor stops, the cell stops within less than the width of an atom. There is no gliding at this size.', cam: { az: 60, el: 12, dist: 0.35, turn: 5 }, show: ['bl'] },
    ],
    yours: { text: 'Put a crumb of sugar in the middle. How strong must the sense be before a cloud forms around it?', keys: ['food', 'sense', 'v'], set: { food: 'spot', sense: 1 } },
    deep: `Escherichia coli is about two micrometres long and swims with a bundle of rotating threads. When all motors turn one way, the threads form a bundle and push. When one turns the other way, the bundle flies apart and the cell tumbles. Howard Berg built a microscope that followed single cells in three dimensions and measured runs of about 0.86 seconds and tumbles of about 0.14 seconds.

The sense works by comparison in time. Receptors measure the food over the last second and compare it with the three seconds before. If the present is better, tumbling is put off. A walk whose steps are slightly longer in one direction drifts that way:

$$v_{\\text{drift}}\\approx\\text{a tenth or two of the swimming speed}$$

Why not measure front against back? For a fast, tumbling swimmer the difference is tiny and noisy. Some bacteria that crawl on surfaces do manage it.

The strange physics of small sizes is captured by the Reynolds number, the ratio of inertia to stickiness. For a swimming person it is about a million. For a bacterium it is about 0.00001. In his talk "Life at low Reynolds number", Edward Purcell worked out that a coasting bacterium comes to rest in a tenth of an ångström.

The model treats the cells as independent. Real ones also eat the food, which creates new slopes, and whole bands can then travel outward together.`,
    ask: { q: 'You suddenly stir the water so that food is spread evenly at a high level. What does a tasting bacterium do after a while?', a: ['It never tumbles again', 'It tumbles as often as in water without food', 'It tumbles all the time', 'It swims towards where the food was'], right: 1, why: 'The cell reacts to change, not to the level. When nothing gets better or worse, it goes back to its normal rhythm. This is called adaptation.' },
    src: [{ text: 'Berg and Brown 1972, Chemotaxis in Escherichia coli analysed by three-dimensional tracking, Nature 239, 500', url: 'https://doi.org/10.1038/239500a0' }, { text: 'Purcell 1977, Life at low Reynolds number, American Journal of Physics 45, 3', url: 'https://doi.org/10.1119/1.10903' }], also: ['why-cells-are-small'] },
  { id: 'spots-draw-themselves', lab: 'turing', title: 'How spots can draw themselves', level: 2, line: 'Two substances that spread and react can paint a leopard without a plan.', set: { F: 0.0367, k: 0.0649, ratio: 2, ramp: 'ice', relief: 0.5 },
    shots: [
      { title: 'A few drops', say: 'A sheet covered with a food substance. Scattered over it, a few drops of a second one that eats it and makes more of itself. Both spread out.', reset: true, cam: { az: 6, el: 46, dist: 0.8, turn: 2 }, show: ['c'], play: true },
      { title: 'Spots that divide', say: 'The food spreads twice as fast as the eater. So the eater starves where it is crowded and survives in separate spots. Each spot grows, stretches and splits, like a living cell.', cam: { az: 20, el: 34, dist: 0.5, turn: 3 }, skip: 25, show: ['c'], chart: 'c' },
      { title: 'A full coat', say: 'In time the whole sheet is covered. Nobody told any spot where to sit. They keep their distance because each one uses up the food around it.', cam: { az: -10, el: 58, dist: 1, turn: 2 }, skip: 90, show: ['c'], holds: r => r.c > 12 },
      { title: 'Change one number', say: 'Remove the eater a little more slowly, and the same rule draws a maze. Zebra or leopard may be a matter of one number.', set: { F: 0.0367, k: 0.06 }, reset: true, cam: { az: 10, el: 50, dist: 0.9, turn: 2 }, skip: 110, show: ['F', 'k'], holds: r => r.c > 15 },
      { title: 'From the ground', say: 'Alan Turing, better known for his computers, proposed this in 1952. He asked how a round, even egg can become a body with parts. Spreading usually erases patterns. Here it creates them.', cam: { az: 40, el: 16, dist: 0.5, turn: 3 }, show: ['c'] },
    ],
    yours: { text: 'Walk through the two numbers and look for worms, holes and waves. Most of the map is empty, so change them in small steps.', keys: ['F', 'k'], set: { F: 0.058, k: 0.065 } },
    deep: `The two amounts $u$ (food) and $v$ (eater) obey

$$\\dot u=D_u\\nabla^2u-uv^2+F(1-u),\\qquad \\dot v=D_v\\nabla^2v+uv^2-(F+k)v$$

$F$ is how fast food is supplied and $k$ how fast the eater is removed. The term $uv^2$ says that two eaters and one food make three eaters. This is the Gray–Scott model. John Pearson mapped its patterns in 1993 and named a dozen kinds.

The essence of Turing's idea is short-range help and long-range harm. The eater helps itself nearby and spoils things farther away, because the food that reaches it is missing around it. This only works if the harmful influence spreads faster than the helpful one. With equal spreading the pattern dies out.

Is this how animals do it? In some cases there is good evidence. The stripes of the marine angelfish move and split with age just as the equations predict. The ridges on the roof of a mouse's mouth and the spacing of its hair follow pairs of signals of this kind. The stripes of zebrafish form in a similar way, though there the players are pigment cells that chase each other, not drifting substances. For zebras and leopards the idea fits, but the molecules are not fully known.

The colours here are chosen for beauty. They show how much eater there is.`,
    ask: { q: 'What would happen if food and eater spread at exactly the same speed?', a: ['The spots would be larger', 'The spots would become stripes', 'Fixed patterns of this kind could not form', 'The pattern would form twice as fast'], right: 2, why: 'The harm must reach farther than the help. With equal spreading, no patch can protect the space around it, and evenness wins.' },
    src: [{ text: 'Turing 1952, The chemical basis of morphogenesis, Phil. Trans. R. Soc. B 237, 37', url: 'https://doi.org/10.1098/rstb.1952.0012' }, { text: 'Pearson 1993, Complex patterns in a simple system, Science 261, 189', url: 'https://doi.org/10.1126/science.261.5118.189' }, { text: 'Kondo and Asai 1995, A reaction-diffusion wave on the skin of the marine angelfish Pomacanthus, Nature 376, 765', url: 'https://doi.org/10.1038/376765a0' }], also: ['selection-climbs', 'heart-loses-rhythm'] },
  { id: 'frame-that-carries-you', lab: 'anatomy', title: 'The frame that carries you', level: 1, line: 'A walk through the human skeleton, from the skull to the heel.', set: { ...NONE, skeletal: true },
    shots: [
      { title: 'Two hundred and six', say: 'An adult has 206 bones, give or take a few. A newborn has nearly 300 pieces, and many grow together. What you see comes from a scan of one real person.', cam: { az: 12, el: 4, dist: 1, turn: 5 }, show: ['skeletal'] },
      { title: 'A helmet', say: 'The top of the skull is made of plates locked together by zigzag seams. The face hangs below. Of all of these, only the jaw moves.', cam: { at: 'frontal bone', az: 35, el: 6, dist: 2.1, turn: 5 }, tags: [['Lower jaw', 'mandible']] },
      { title: 'A flexible mast', say: 'The spine carries the weight, bends, and guards the nerve cord. Cushions sit between the bones. They lose water during the day, so you are a little shorter in the evening.', cam: { at: 'eighth thoracic vertebra', az: 145, el: 4, dist: 5.5, turn: 5 }, tags: [['Vertebra', 'eighth thoracic vertebra']] },
      { title: 'Half of them are here', say: 'More than half of all bones are in the hands and feet. A hand has 27. Eight small ones in the wrist slide against each other and let it turn almost any way.', cam: { at: 'left capitate', az: 10, el: 10, dist: 5, turn: 5 } },
      { title: 'The longest', say: 'The thigh bone is the longest and strongest, about a quarter of your height. It is a hollow tube, because material near the outside resists bending best. Engineers build bridges the same way.', cam: { at: 'left femur', az: 30, el: 3, dist: 1.2, turn: 5 }, tags: [['Femur', 'left femur']] },
      { title: 'Apart', say: 'Pull the pieces apart and you see how much of you is joints. Bone is alive. It repairs itself, and over about ten years most of the skeleton is replaced.', ramp: { explode: [0, 0.8] }, cam: { az: -10, el: 4, dist: 1.5, turn: 4 }, secs: 12 },
    ],
    yours: { text: 'Click any bone for its name and size. Then open the laboratory and let it quiz you.', keys: ['explode', 'muscular', 'slice'], set: { explode: 0 } },
    deep: `Bone is a composite, like fibreglass. Fibres of collagen give toughness, crystals of a calcium phosphate give stiffness. Weight for weight it rivals steel in compression, though it is weaker in tension and much weaker when twisted.

It is also a living tissue. Cells called osteoclasts dissolve old bone and osteoblasts build new. They respond to load. The racket arm of a professional tennis player can have bone a third thicker than the other. In space, astronauts lose one to two percent of the mineral in their hips each month unless they exercise hard.

A tube resists bending far better than a rod of the same weight, because stiffness depends on how far the material is from the middle:

$$I=\\frac{\\pi}{4}\\left(R^4-r^4\\right)$$

That is why limb bones are hollow. The space is not wasted: it holds marrow. In a child this marrow makes blood. In an adult most of it stores fat, and the blood is made in the hips, spine, ribs and breastbone, around two million red cells every second.

The model comes from BodyParts3D, built from the scan of one adult man in Japan and divided into parts by anatomists. Real skeletons vary. Some people have an extra rib or an extra vertebra. The number of parts shown here is larger than 206 because teeth, cartilage and discs are counted separately. This page is for learning and not for medical decisions.`,
    ask: { q: 'Two rods are made from the same amount of bone, equally long. One is solid, the other a wider hollow tube. Which is harder to bend?', a: ['The solid one', 'The hollow one', 'Both are the same', 'It depends on the marrow'], right: 1, why: 'When a rod bends, the outside is stretched and squeezed most. Material far from the middle does most of the work.' },
    src: [BP3D, GRAY, { text: 'NASA, The human body in space', url: 'https://www.nasa.gov/humans-in-space/the-human-body-in-space/' }], also: ['round-the-circulation', 'bridges-of-triangles'] },
  { id: 'round-the-circulation', lab: 'anatomy', title: 'Once round the circulation', level: 1, line: 'Follow one drop of blood through the heart, the lungs and the body.', set: { ...NONE, cardiovascular: true },
    shots: [
      { title: 'Two loops, one pump', say: 'The heart and the large vessels. Red carries blood rich in oxygen, blue carries blood that has given it up. The whole trip takes about a minute at rest.', cam: { at: 'descending aorta', az: 15, el: 4, dist: 2.4, turn: 5 }, show: ['cardiovascular'] },
      { title: 'Coming home', say: 'Used blood returns from below and above through the two great veins. It enters the right side of the heart, which has thin walls, because the lungs offer little resistance.', cam: { at: 'superior vena cava', az: -30, el: 14, dist: 2.2, turn: 4 }, tags: [['Vein from above', 'superior vena cava'], ['Vein from below', 'inferior vena cava']] },
      { title: 'Out to the lungs', say: 'The right side pushes it to the lungs. There it spreads into vessels so fine that red cells pass in single file, and trades carbon dioxide for oxygen in under a second.', set: { respiratory: true }, cam: { at: 'pulmonary artery', az: 10, el: 10, dist: 2.3, turn: 4 }, tags: [['To the lungs', 'pulmonary artery']] },
      { title: 'The strong side', say: 'Bright red, it comes back to the left side. This wall is about three times as thick. It throws the blood into the aorta, up over the arch and down to the whole body.', set: { respiratory: false }, cam: { at: 'arch of aorta', az: 40, el: 16, dist: 3, turn: 4 }, tags: [['Aorta', 'arch of aorta']] },
      { title: 'The heart feeds itself', say: 'The first branches of the aorta are for the heart itself. The coronary arteries lie on its surface. If one is blocked, the muscle behind it starts to die within the hour. That is a heart attack.', cam: { at: 'trunk of right coronary artery', az: -10, el: 8, dist: 2, turn: 5 }, tags: [['Right coronary artery', 'trunk of right coronary artery']] },
      { title: 'Down the long pipe', say: 'The aorta runs down along the spine and splits for the legs. The heart sends out about five litres every minute, as much as all your blood, and more than half comes down this way. In a sprint it can be four times as much.', cam: { at: 'descending aorta', az: 20, el: 0, dist: 2, turn: 5 } },
    ],
    yours: { text: 'Add the lungs or the skeleton to see how the heart sits, a little to the left and turned.', keys: ['respiratory', 'skeletal', 'slice'], set: { respiratory: true } },
    deep: `The heart is two pumps side by side. Each beat at rest moves about 70 millilitres on each side. With 70 beats a minute this gives

$$70\\ \\text{ml}\\times70\\ \\text{per minute}\\approx5\\ \\text{litres per minute}$$

In a lifetime of 80 years it beats around three billion times.

The two loops have the same flow but very different pressure. The lungs offer little resistance, so the right side works at about a fifth of the pressure of the left. High pressure in the lungs would press fluid into the air spaces.

Flow through a thin tube depends on the fourth power of its radius. If a vessel narrows to half its width, the flow falls to a sixteenth at the same pressure. The body uses this to direct blood: small muscles around the finest arteries open and close them. It also explains why narrowed arteries cause trouble so suddenly.

William Harvey worked out in 1628 that blood goes round. He reckoned that the heart pumps in half an hour more blood than the body contains, so the same blood must return. The finest vessels, which close the circle, were seen only in 1661, when Marcello Malpighi put the lung of a frog under a microscope.

Colours are a convention. Blood without much oxygen is dark red, not blue. The atlas shows only the larger vessels. This page is for learning and not for medical decisions.`,
    ask: { q: 'Why is the left wall of the heart so much thicker than the right one?', a: ['It pumps more blood each minute', 'It pumps the same amount against a much higher pressure', 'It holds the oxygen', 'It beats more often'], right: 1, why: 'Both sides move the same amount, or blood would pile up. The left side has to push it through the whole body.' },
    src: [BP3D, GRAY], also: ['blood-carries-oxygen', 'heart-loses-rhythm'] },
  { id: 'brain-taken-apart', lab: 'anatomy', title: 'The brain, taken apart', level: 1, line: 'What sits where, and how people found out.', set: { ...NONE, nervous: true },
    shots: [
      { title: 'One and a half kilos', say: 'A brain and the stem it sits on. It is about a fiftieth of your weight and uses about a fifth of your energy, some twenty watts.', cam: { at: 'corpus callosum', az: 60, el: 10, dist: 2, turn: 6 }, show: ['nervous'] },
      { title: 'Folded', say: 'The surface is wrinkled so that more of it fits into the skull. Laid flat, this outer layer would cover a large napkin, and it is only two to four millimetres thick.', cam: { at: 'left superior frontal gyrus', az: 30, el: 40, dist: 1.6, turn: 6 } },
      { title: 'The strip that moves you', say: 'This strip sends commands to the muscles, and the one behind it feels touch. The left strip runs the right side of the body. Hands and lips get far more space than the back.', cam: { at: 'left precentral gyrus', az: 70, el: 25, dist: 2, turn: 4 }, tags: [['Movement', 'left precentral gyrus'], ['Touch', 'left postcentral gyrus']] },
      { title: 'Open it', say: 'Now it comes apart. Deep inside lie parts that never show from outside. Nearly every sense passes through the thalamus on its way to the surface.', ramp: { explode: [0, 0.75] }, cam: { at: 'left thalamus', az: 45, el: 14, dist: 5, turn: 5 }, tags: [['Thalamus', 'left thalamus']], secs: 11 },
      { title: 'Where memories begin', say: 'This curved piece is the hippocampus. In 1953 surgeons removed large parts of both from a patient known as H.M. He kept his early memories and his wit, but could form almost no new ones.', cam: { at: 'left hippocampus', az: 80, el: 10, dist: 1.6, turn: 5 }, tags: [['Hippocampus', 'left hippocampus']] },
      { title: 'The little brain', say: 'At the back sits the cerebellum. It makes movements smooth and well timed. It takes up a tenth of the volume but holds about four fifths of all nerve cells.', set: { explode: 0 }, cam: { at: 'cerebellum', az: 140, el: 0, dist: 1.8, turn: 5 }, tags: [['Cerebellum', 'cerebellum']] },
    ],
    yours: { text: 'Pull it apart as far as you like and click the pieces. Look for the pair of nerves from the eyes and the place where they cross.', keys: ['explode', 'skeletal'], set: { explode: 0.9 } },
    deep: `The brain has about 86 billion nerve cells and roughly as many other cells. For a long time books said a hundred billion nerve cells and ten times as many helpers. In 2009 Suzana Herculano-Houzel and colleagues dissolved whole brains into an even soup and counted the nuclei, which gave the numbers used today.

What we know about places comes from three sources. The oldest is injury. In 1861 Paul Broca described a patient who understood everything but could say only one syllable, with damage at the left front. The second is stimulation. In the 1930s Wilder Penfield touched the brains of awake patients during operations, who felt nothing on the brain itself but reported tingling in a finger or saw flashes. The third is imaging of blood flow since the 1990s.

It is tempting to give each part one job. That is mostly wrong. Reading one word involves many regions, and most regions take part in many tasks. The labels in this film name what a part is needed for, not the only thing it does.

The popular claim that we use only ten percent of the brain is false. Over a day all of it is active, and damage almost anywhere has effects.

The model is one person's brain from BodyParts3D, simplified. Real folds differ from person to person like fingerprints. This page is for learning and not for medical decisions.`,
    ask: { q: 'After a stroke, a person cannot move the right hand, but feels touch on it normally. Where is the damage most likely?', a: ['In the strip for movement on the left side', 'In the strip for movement on the right side', 'In the strip for touch on the left side', 'In the cerebellum'], right: 0, why: 'Each side of the brain runs the opposite side of the body, and movement and touch have separate neighbouring strips.' },
    src: [BP3D, { text: 'Azevedo et al. 2009, Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain, J. Comparative Neurology 513, 532', url: 'https://doi.org/10.1002/cne.21974' }, { text: 'Scoville and Milner 1957, Loss of recent memory after bilateral hippocampal lesions, J. Neurology, Neurosurgery and Psychiatry 20, 11', url: 'https://doi.org/10.1136/jnnp.20.1.11' }], also: ['nerve-fires', 'network-learns'] },
  { id: 'nerve-fires', lab: 'nerve', title: 'How a nerve fires', level: 2, line: 'A thousandth of a second in which the inside of a nerve turns positive.', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 100, every: 14 },
    shots: [
      { title: 'Waiting', say: 'A nerve fibre from a squid, half a millimetre thick. Its inside is 65 millivolts more negative than the water around it. It is loaded, like a mousetrap.', reset: true, cam: { az: 14, el: 16, dist: 1, turn: 2 }, show: ['V1', 'state'], play: false },
      { title: 'The gates fly open', say: 'A small push on the left opens gates for sodium. Sodium rushes in and makes the inside less negative, which opens still more gates. The process feeds itself.', cam: { az: -34, el: 16, dist: 0.72, turn: 2 }, show: ['state', 'peak'], play: true, speed: 0.25 },
      { title: 'A spike', say: 'Within a fraction of a millisecond the inside turns positive, up to {peak:2} millivolts. Then the sodium gates jam shut and potassium flows out. The voltage falls below where it began.', reset: true, cam: { az: -14, el: 12, dist: 0.66, turn: 2 }, show: ['V1', 'peak'], chart: 'v', skip: 1.2, speed: 0.22, holds: r => r.peak > 20 },
      { title: 'It lights the next piece', say: 'Each piece that fires opens the gates of the next, like a row of falling dominoes. The spike travels at about 19 metres per second, and it arrives as tall as it started.', reset: true, cam: { az: 0, el: 20, dist: 0.85, turn: 1.5 }, show: ['v'], chart: 'x', skip: 0.4, speed: 0.36, secs: 13, holds: r => r.v > 17 && r.v < 21 },
      { title: 'All or nothing', say: 'Push too gently and nothing travels at all. There is no half spike. A stronger touch does not make taller spikes. It makes more of them each second.', set: { push: 6 }, reset: true, cam: { az: -20, el: 18, dist: 0.8, turn: 2 }, show: ['peak', 'state'], skip: 0.3, speed: 0.5, holds: r => r.peak < 0 },
    ],
    yours: { text: 'Find the weakest push that still makes a spike. Then block some sodium gates, as a dentist’s injection does, and try again.', keys: ['push', 'na', 'every'], set: { push: 30 } },
    deep: `In 1952 Alan Hodgkin and Andrew Huxley described the squid's giant fibre with four equations. The current through the wall is

$$C\\dot V=-\\bar g_{Na}m^3h\\,(V-E_{Na})-\\bar g_Kn^4(V-E_K)-g_L(V-E_L)+\\text{push}$$

Here $m$, $h$ and $n$ are the shares of gates that are open, and each has its own speed. The fast $m$ opens sodium gates, the slower $h$ closes them, and $n$ opens those for potassium. Nobody had seen a gate. The numbers were fitted to measurements, and the equations then predicted the speed of the travelling spike: 18.8 metres per second, against 21.2 measured. This laboratory solves the same equations along the fibre.

After a spike the sodium gates need a millisecond or more before they can open again. This resting time has two effects. It sets a limit of a few hundred spikes per second, and it stops the spike from running backwards.

Drugs that numb, such as lidocaine, block sodium gates. The poison of the pufferfish does the same, much more firmly. A few blocked gates only slow the spike. Beyond a certain share it stops altogether.

Very few ions cross in one spike, about one in a million of the potassium in a thick fibre. The pumps clean up later, in peace.`,
    ask: { q: 'A spike runs along a fibre towards the right. Why does it not also run back to the left?', a: ['The fibre is slightly thicker on the right', 'The piece behind it has just fired, and its sodium gates cannot open yet', 'Electric current flows only one way', 'The potassium pushes it forwards'], right: 1, why: 'The piece behind is in its resting time. If you start a spike in the middle of a fibre, it does run both ways.' },
    src: [{ text: 'Hodgkin and Huxley 1952, A quantitative description of membrane current and its application to conduction and excitation in nerve, J. Physiology 117, 500', url: 'https://doi.org/10.1113/jphysiol.1952.sp004764' }], also: ['fast-nerves', 'cell-battery'] },
  { id: 'fast-nerves', lab: 'nerve', title: 'Why fast nerves are thick or wrapped', level: 2, line: 'A squid grew giant fibres. You grew insulation.', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 100, every: 14 },
    shots: [
      { title: 'The giant', say: 'A squid flees with a jet of water, and every millisecond counts. The fibre that gives the order is half a millimetre thick, hundreds of times thicker than most of yours.', reset: true, cam: { az: 20, el: 14, dist: 0.7, turn: 2 }, show: ['v'], skip: 14 },
      { title: 'Thin means slow', say: 'Here is the same fibre at 40 micrometres. Its core is a narrow pipe with much resistance, so the current ahead of the spike is weak. The speed falls to {v}.', set: { d: 40 }, reset: true, cam: { az: 0, el: 18, dist: 1, turn: 2 }, show: ['v'], chart: 'x', skip: 16, holds: r => parseFloat(r.v) < 8 },
      { title: 'A better idea', say: 'Now a fibre like yours, only 10 micrometres thick, wrapped in layers of fat with small bare gaps. Under the wrapping no ions leak out.', set: { fibre: 'wrapped', dw: 10, T: 20, every: 6 }, reset: true, cam: { az: 20, el: 14, dist: 0.6, turn: 3 }, skip: 0.5 },
      { title: 'Jumping', say: 'The current runs under the wrapping almost at once. Only the gaps need to fire. The spike leaps from gap to gap at {v}, faster than the giant and in a fraction of the space.', cam: { az: 0, el: 16, dist: 1, turn: 1.5 }, show: ['v'], chart: 'x', skip: 3, holds: r => parseFloat(r.v) > 20 },
      { title: 'Why it matters', say: 'With bare fibres of the squid’s kind, the nerve to your eye would be wider than your eye. In multiple sclerosis the wrapping is damaged, and messages come late or not at all.', cam: { az: 40, el: 22, dist: 0.85, turn: 3 }, show: ['v'] },
    ],
    yours: { text: 'How thick must a bare fibre be to match a wrapped one of 10 micrometres?', keys: ['fibre', 'd', 'dw'], set: { fibre: 'bare', d: 700, T: 18.5, every: 14 } },
    deep: `Speed depends on how far the current runs ahead inside the fibre before it leaks out, and on how much charge is needed to change the voltage of the wall. For a bare fibre theory gives

$$v\\propto\\sqrt{d}$$

Four times the thickness only doubles the speed. For a wrapped fibre the speed grows in step with the thickness, about 5 to 6 metres per second for each micrometre at body temperature. The two rules cross at roughly one micrometre, and really thin fibres in our bodies are bare.

The wrapping, called myelin, is made by other cells that wind around the fibre up to a hundred times. It makes the wall thicker, so it stores less charge and leaks less. The gaps are about one micrometre long and come every millimetre or so. Nearly all sodium gates sit there.

Your fastest fibres reach about 120 metres per second and serve muscles and the sense of where your limbs are. The slowest, bare ones carry dull pain and temperature at about one metre per second. That is why a stubbed toe first feels like a bump and hurts a moment later.

The wrapped fibre in this laboratory uses squid gates at the gaps with a higher density, not the exact gates of mammals, and it runs at 20 degrees. It shows the effect faithfully, but the exact speeds of your own nerves differ.`,
    ask: { q: 'Two wrapped fibres have the same thickness. In one, the wrapping has been lost over a long stretch, and there are few sodium gates beneath. What happens to a spike that arrives there?', a: ['It speeds up', 'It leaks away and may stop', 'It turns round', 'Nothing changes'], right: 1, why: 'Without wrapping the current leaks out before it can charge the next gap. This is why the loss of myelin can block messages.' },
    src: [{ text: 'Rushton 1951, A theory of the effects of fibre size in medullated nerve, J. Physiology 115, 101', url: 'https://doi.org/10.1113/jphysiol.1951.sp004655' }, { text: 'Hodgkin and Huxley 1952, J. Physiology 117, 500', url: 'https://doi.org/10.1113/jphysiol.1952.sp004764' }, { text: 'Waxman 1980, Determinants of conduction velocity in myelinated nerve fibers, Muscle & Nerve 3, 141', url: 'https://doi.org/10.1002/mus.880030207' }], also: ['nerve-fires'] },
  { id: 'heart-loses-rhythm', lab: 'heartwave', title: 'When the heart loses its rhythm', level: 3, line: 'A broken wave curls into a spiral and takes over the beat.', set: { start: 'beat', rate: 75, a: 0.15, height: 0.35, cores: true },
    shots: [
      { title: 'A healthy beat', say: 'A sheet of heart muscle. Each beat starts at the pacemaker and sweeps across as one wave. Muscle that has just fired must rest, so waves never turn back.', cam: { az: 19, el: 44, dist: 1, turn: 2 }, skip: 6, show: ['bpm', 'tips'], chart: 'ecg', holds: r => r.tips === 0 },
      { title: 'A broken wave', say: 'Suppose a wave is cut, by a scar or a badly timed extra beat. Its loose end moves more slowly than the rest, and the wave begins to curl.', set: { start: 'spiral' }, reset: true, cam: { az: 0, el: 60, dist: 0.8, turn: 2 }, skip: 0.6, show: ['tips'], holds: r => r.tips >= 1 },
      { title: 'It feeds itself', say: 'Now it is a spiral. Its arm keeps meeting muscle that has just recovered. It needs no pacemaker and turns much faster than one: {bpm:3} beats per minute at the sensor.', cam: { at: 'Centre of a spiral', az: 30, el: 40, dist: 0.6, turn: 4 }, skip: 6, show: ['bpm', 'tips'], chart: 'ecg', holds: r => r.bpm > 130 },
      { title: 'Into pieces', say: 'If waves break again and again, many small spirals fight for space. The muscle trembles instead of pumping. This is fibrillation. In the main chambers it kills within minutes.', set: { start: 'chaos', a: 0.1 }, reset: true, cam: { az: 10, el: 52, dist: 0.95, turn: 2 }, skip: 8, show: ['tips', 'active'], chart: 'ecg', holds: r => r.tips >= 2 },
      { title: 'Why a shock helps', say: 'A strong shock fires all the muscle at the same moment. Every wave runs into muscle that must rest, and all of them die. Then the pacemaker can start again. Try it yourself in a moment.', cam: { az: 25, el: 36, dist: 1.05, turn: 3 }, show: ['tips', 'active'] },
    ],
    yours: { text: 'Open the laboratory and press the shock button. If one shock leaves a spiral alive, give another.', keys: ['start', 'a'], set: { start: 'chaos' } },
    deep: `Heart muscle is an excitable medium, like a forest that burns and grows back. A wave needs three things: muscle at rest in front of it, a push from its neighbour, and time to recover afterwards.

The model here, by Aliev and Panfilov, keeps only two quantities for each spot, the voltage $u$ and the recovery $v$:

$$\\dot u=D\\nabla^2u-ku(u-a)(u-1)-uv$$

It ignores the dozens of channels in a real cell but gets the shape and the resting time of the pulse about right. The number $a$ is the threshold. A low threshold makes muscle easier to fire and waves easier to break.

Where the wave ends, its front must curve so sharply that it can hardly push the muscle ahead. The tip slows down and starts to circle around a small core. Such spirals were first seen in a chemical mixture, the Belousov–Zhabotinsky reaction, and later on the surface of real hearts with dyes that glow with voltage.

In real life the picture is three-dimensional. The heart wall is thick, fibres run in different directions, and the core of a spiral becomes a thread. That gives waves many more ways to break. Still, the sheet explains why a scar can hold a stubborn racing beat, and why doctors sometimes burn a tiny line in the muscle to stop it.

This is a teaching model. It cannot judge any person's heart. If someone collapses and does not breathe normally, call for help, start chest compressions and use a defibrillator.`,
    ask: { q: 'Why does a spiral usually push the normal pacemaker aside?', a: ['It is stronger in voltage', 'It turns faster, so its waves reach every spot before the pacemaker’s do', 'It blocks the blood supply', 'It destroys the pacemaker cells'], right: 1, why: 'In an excitable medium the fastest source wins. Each spot fires when the first wave arrives and is then at rest when the slower one comes.' },
    src: [{ text: 'Aliev and Panfilov 1996, A simple two-variable model of cardiac excitation, Chaos, Solitons and Fractals 7, 293', url: 'https://doi.org/10.1016/0960-0779(95)00089-5' }, { text: 'Davidenko et al. 1992, Stationary and drifting spiral waves of excitation in isolated cardiac muscle, Nature 355, 349', url: 'https://doi.org/10.1038/355349a0' }], also: ['round-the-circulation', 'nerve-fires', 'spots-draw-themselves'] },
  { id: 'why-salt-is-square', lab: 'crystal', title: 'Why salt is square', level: 1, line: 'Look at a grain of salt: its corners show how atoms are stacked.', set: { c: 'salt', n: 3, size: 0.35, cell: true, plane: 'none', beam: false },
    shots: [
      { title: 'Inside a grain', say: 'A corner of a grain of table salt, enlarged about a hundred million times. Two kinds of atom take turns in every direction: sodium and chlorine.', cam: { az: 32, el: 20, dist: 1, turn: 4 }, tags: [['Sodium', 'Sodium'], ['Chlorine', 'Chlorine']] },
      { title: 'Opposites attract', say: 'Each sodium has given one electron to a chlorine. Now one is positive and the other negative. Every atom surrounds itself with {n} of the opposite kind: left, right, front, back, above and below.', cam: { az: 50, el: 12, dist: 0.45, turn: 5 }, show: ['n', 'd'], holds: r => r.n === 6 },
      { title: 'One brick', say: 'The outlined cube repeats without end. Its edge is {cell} ångström, half a millionth of a millimetre. A grain of salt has a million of these along each side.', cam: { az: 20, el: 28, dist: 0.75, turn: 4 }, show: ['cell'], holds: r => Math.abs(parseFloat(r.cell) - 5.64) < 0.02 },
      { title: 'Atoms that touch', say: 'Drawn at full size, the atoms fill most of the space. From one brick you can calculate how heavy salt should be: {rho:3} grams per cubic centimetre. Weigh it, and that is what you find.', set: { size: 1 }, cam: { az: 32, el: 24, dist: 0.95, turn: 4 }, show: ['rho'], holds: r => Math.abs(r.rho - 2.165) < 0.02 },
      { title: 'Where it splits', say: 'Salt breaks along flat faces like this one. Shift a layer by one atom, and equal charges face each other and push apart. So a crushed cube gives smaller cubes.', set: { size: 0.35, plane: '1 0 0' }, cam: { az: 70, el: 14, dist: 0.95, turn: 3 }, show: ['d'] },
    ],
    yours: { text: 'Compare with fluorite, copper and iron. How many neighbours does an atom have in each?', keys: ['c', 'n', 'size'], set: { c: 'copper', plane: 'none' } },
    deep: `The energy that holds salt together comes from adding up attraction and repulsion over the whole crystal. For one pair it is

$$E=-M\\,\\frac{e^2}{4\\pi\\varepsilon_0 d}\\left(1-\\frac1n\\right),\\qquad M=1.7476$$

The number $M$, named after Erwin Madelung, contains only geometry. A single pair of ions would give 1, so sitting in a crystal binds each ion three quarters more strongly. The factor with $n$ (about 8) allows for the push of the electron clouds when atoms touch.

The density needs only counting. The cube with edge $a$ holds four sodium and four chlorine, so

$$\\rho=\\frac{4\\,(22.99+35.45)\\ \\text{u}}{a^3}$$

with $a=5.640$ ångström gives 2.16 grams per cubic centimetre. Read the other way round, the same sum counts atoms. Around 1930, once X-ray waves could be measured independently, it became one of the best ways to do so.

William and Lawrence Bragg solved the structure of salt with X-rays in 1913, one of the very first to be found. Chemists were not all pleased. There is no molecule of salt anywhere in it, no sodium that belongs to one particular chlorine, only an endless pattern.

Snow is six-sided for the same kind of reason. Water molecules in ice join in rings of six, and the flake keeps that symmetry as it grows.`,
    ask: { q: 'Why does a grain of salt shatter into small cubes when you hit it, while a piece of copper only bends?', a: ['Salt atoms are harder', 'In salt, a small shift puts equal charges next to each other', 'Copper is a liquid at the surface', 'Salt contains water'], right: 1, why: 'In a metal all ions are alike and share their electrons, so layers can slide and stick again. In salt a shifted layer repels the one below.' },
    src: [{ text: 'Bragg 1913, The structure of some crystals as indicated by their diffraction of X-rays, Proc. R. Soc. A 89, 248', url: 'https://doi.org/10.1098/rspa.1913.0083' }, { text: 'Kittel, Introduction to Solid State Physics, Wiley' }], also: ['atoms-with-x-rays', 'diamond-and-graphite'] },
  { id: 'diamond-and-graphite', lab: 'crystal', title: 'Diamond and pencil lead', level: 1, line: 'The same atoms, stacked in two ways, give the hardest and one of the softest.', set: { c: 'diamond', n: 3, size: 0.4, cell: true, plane: 'none', beam: false },
    shots: [
      { title: 'Pure carbon', say: 'This is diamond. Every ball is a carbon atom, and there is nothing else. A one-carat stone contains about ten thousand billion billion of them.', cam: { az: 30, el: 18, dist: 1, turn: 4 }, show: ['rho'] },
      { title: 'Four strong arms', say: 'Each atom holds {n} neighbours, pointing to the corners of a pyramid. These bonds are short, {d} ångström, and very strong. They run through the crystal in every direction.', cam: { az: 60, el: 10, dist: 0.4, turn: 5 }, show: ['n', 'd'], holds: r => r.n === 4 },
      { title: 'The other carbon', say: 'This is graphite, the stuff in a pencil. Carbon again, but now each atom holds only {n} neighbours, all in one flat sheet of hexagons.', set: { c: 'graphite', n: 4 }, cam: { az: 20, el: 60, dist: 0.95, turn: 4 }, show: ['n', 'd'], holds: r => r.n === 3 },
      { title: 'Sheets that slide', say: 'From the side you see the trick. Inside a sheet the bonds are even stronger than in diamond. Between the sheets there is a wide gap and only a weak pull. When you write, sheets come off.', cam: { az: 80, el: 3, dist: 0.8, turn: 2.5 }, show: ['rho', 'd'] },
      { title: 'Which is the real one?', say: 'At the surface of the Earth, graphite has slightly less energy. By energy alone your diamond ring should turn into pencil lead, but the hill between them is so high that nobody will ever see it.', cam: { az: 45, el: 25, dist: 1, turn: 4 }, show: ['rho'], holds: r => r.rho < 2.4 },
    ],
    yours: { text: 'Switch between the two and look at the densities. Which one would high pressure favour?', keys: ['c', 'n', 'size'], set: { c: 'diamond' } },
    deep: `A carbon atom has four electrons to share. In diamond they form four equal bonds at 109.5 degrees. In graphite three of them form flat bonds at 120 degrees, and the fourth roams over the whole sheet. That is why graphite is black and conducts electricity, while diamond is clear and does not: its electrons are all fixed, and visible light has too little energy to free them.

Bond lengths tell the same story. In diamond neighbours are 1.54 ångström apart, in a graphite sheet 1.42. Between sheets the distance is 3.35. Diamond has a density of 3.51, graphite of 2.26 grams per cubic centimetre.

Since diamond is denser, pressure favours it. At room temperature the two are in balance near 1.5 gigapascals, fifteen thousand times the pressure of the air. Natural diamonds formed 150 kilometres down or deeper and came up in fast volcanic eruptions, quickly enough not to turn back. At normal pressure the difference is only about 3 kilojoules for each mole in favour of graphite.

A single sheet of graphite is called graphene. Andre Geim and Konstantin Novoselov isolated it in 2004 with ordinary sticky tape. Rolled up it gives nanotubes, closed into a ball with 60 atoms it gives a molecule shaped like a football.

Graphite's slipperiness is less simple than it looks. In a vacuum it is a poor lubricant. A little water vapour between the sheets is needed, which engineers learned from parts that wore out in high-flying aircraft.`,
    ask: { q: 'Diamond conducts heat extremely well but not electricity. What carries the heat?', a: ['Roaming electrons', 'Vibrations that run through the stiff bonds', 'Light', 'Atoms that change places'], right: 1, why: 'There are no free electrons in diamond. Its light atoms and stiff bonds pass vibrations on quickly, about five times better than copper conducts heat.' },
    src: [{ text: 'Bundy et al. 1996, The pressure-temperature phase and transformation diagram for carbon, Carbon 34, 141', url: 'https://doi.org/10.1016/0008-6223(96)00170-4' }, { text: 'Novoselov et al. 2004, Electric field effect in atomically thin carbon films, Science 306, 666', url: 'https://doi.org/10.1126/science.1102896' }], also: ['why-salt-is-square', 'catalyst'] },
  { id: 'atoms-with-x-rays', lab: 'crystal', title: 'Seeing atoms with X-rays', level: 3, line: 'Light is too coarse to show an atom in a crystal. You can listen to its echo.', set: { c: 'copper', n: 3, size: 0.3, cell: true, plane: 'none', beam: false, theta: 12 },
    shots: [
      { title: 'Too small for light', say: 'Copper. The atoms are {d} ångström apart, some two thousand times less than a wave of light. Light washes over them as an ocean wave passes over pebbles.', cam: { az: 32, el: 18, dist: 1, turn: 4 }, show: ['d', 'cell'], holds: r => Math.abs(r.d - 2.556) < 0.01 },
      { title: 'Layers', say: 'X-rays have waves about as short as the gaps between atoms. Think of the crystal as stacks of layers. Here is one family of them. Each layer reflects a tiny part of the beam.', set: { plane: '1 1 1' }, cam: { az: 60, el: 14, dist: 0.9, turn: 3 }, holds: r => r.n === 12 },
      { title: 'Mostly nothing', say: 'At this angle, waves from deeper layers come back out of step. Crest meets trough, and they cancel. The detector sees nothing.', set: { beam: true, theta: 12 }, cam: { az: 10, el: 10, dist: 1, turn: 1.5 }, chart: 'xrd' },
      { title: 'All in step', say: 'Turn the crystal slowly. At 21.7 degrees each layer’s wave has travelled exactly one wavelength further than the one above. All crests line up, and a bright beam leaps out.', ramp: { theta: [12, 21.65] }, cam: { az: 0, el: 8, dist: 0.9, turn: 1 }, eq: '2d\\sin\\theta=n\\lambda', chart: 'xrd', secs: 13 },
      { title: 'A fingerprint', say: 'Every family of layers has its own angle. Together they make a pattern that belongs to copper alone. Work backwards from it, and you know where the atoms are.', cam: { az: 40, el: 22, dist: 1.05, turn: 3 }, chart: 'xrd' },
    ],
    yours: { text: 'Turn to another family of layers and find its bright angle. The pattern on the right tells you where to look, at twice the angle.', keys: ['plane', 'theta', 'c'], set: { plane: '2 0 0', beam: true } },
    deep: `Lawrence Bragg was 22 when he found the rule in 1912:

$$n\\lambda=2d\\sin\\theta$$

$d$ is the distance between layers and $\\theta$ the angle between the beam and the layer. With copper's edge of 3.615 ångström, the densest layers are $d=a/\\sqrt3=2.087$ ångström apart. For the usual X-rays of 1.5406 ångström this gives 21.7 degrees. Detectors are read at twice this angle, 43.3 degrees, and that is where the first peak of copper appears in every handbook.

The heights of the peaks carry the rest of the information. When a cell contains several atoms, their waves add or cancel. For copper all families with mixed even and odd numbers, such as 1 0 0, cancel completely. That is why some peaks are missing. This laboratory adds up those waves for every atom, with a simple rule: the more electrons, the stronger the wave.

There is a catch. A detector records how strong each wave is but not where its crests were. Without these phases the picture cannot simply be calculated back. Finding ways around this "phase problem" brought several Nobel prizes, including those for the first proteins and for the methods used on small molecules.

In 1952 Rosalind Franklin and Raymond Gosling took an X-ray picture of DNA fibres. The cross in the middle showed a helix, and the spacing gave its pitch of 34 ångström. More than 200 000 protein structures have been solved since, most of them with Bragg's rule.`,
    ask: { q: 'You heat a crystal and it expands slightly. What happens to its bright angles?', a: ['They move to larger angles', 'They move to smaller angles', 'They stay where they are', 'They vanish'], right: 1, why: 'Larger spacing d needs a smaller sine for the same wavelength. This is how thermal expansion is measured precisely.' },
    src: [{ text: 'Bragg and Bragg 1913, The reflection of X-rays by crystals, Proc. R. Soc. A 88, 428', url: 'https://doi.org/10.1098/rspa.1913.0040' }, { text: 'Franklin and Gosling 1953, Molecular configuration in sodium thymonucleate, Nature 171, 740', url: 'https://doi.org/10.1038/171740a0' }], also: ['why-salt-is-square', 'light-two-slits'] },
  { id: 'selection-climbs', lab: 'evolve', title: 'How selection climbs', level: 2, line: 'No individual gets better. The population does.', set: { land: 'one', n: 400, s: 3, mu: 0.02, x0: -0.7, y0: 0.7, kin: 'line' },
    shots: [
      { title: 'A population', say: 'Every dot is one individual with two inherited traits, say wing length and wing width. The height of the land shows how well that combination works.', reset: true, cam: { az: -25, el: 36, dist: 1, turn: 2 }, show: ['gen', 'h'], play: true, speed: 0.05 },
      { title: 'Copies with errors', say: 'Children resemble their parents, but not exactly. The colours mark family lines. Those who stand a little higher have, on average, a few more children. That is all there is.', cam: { at: 'Average individual', az: 10, el: 24, dist: 0.62, turn: 3 }, show: ['lines', 'spread'], speed: 0.1, holds: r => r.lines > 5 },
      { title: 'Uphill without wanting', say: 'Generation after generation the cloud drifts uphill. Nobody tries to climb. Those on the lower side leave fewer children, so the middle of the cloud moves.', cam: { az: -40, el: 28, dist: 0.8, turn: 2 }, speed: 0.75, show: ['gen', 'h'], chart: 'h', holds: r => r.h > 0.2 },
      { title: 'The top', say: 'At the top the climb ends. Every change now leads down, so selection keeps things as they are. The cloud never shrinks to a point, because new errors keep appearing.', cam: { at: 'Highest point', az: 20, el: 26, dist: 0.55, turn: 3 }, skip: 6, speed: 1, show: ['h', 'spread'], chart: 'h', holds: r => r.h > 0.8 },
      { title: 'Shared ancestors', say: 'Look at the colours. Of 400 family lines at the start, only one is left. Everyone alive now descends from a single founder. The other lines died out, one after another.', cam: { az: 0, el: 60, dist: 0.8, turn: 2 }, show: ['lines', 'gen'], holds: r => r.lines === 1 },
    ],
    yours: { text: 'Take selection away or make the population tiny. Does it still climb? How fast do family lines vanish?', keys: ['s', 'n', 'mu'], set: { n: 60, s: 1 } },
    deep: `Three conditions are enough for evolution by natural selection: individuals differ, differences are inherited, and some variants leave more offspring. George Price put this into one line in 1970. The change of an average trait $\\bar z$ in one generation is

$$\\Delta\\bar z=\\frac{\\operatorname{Cov}(w,z)}{\\bar w}+\\text{errors in copying}$$

where $w$ is the number of children. If the trait has nothing to do with the number of children, the covariance is zero and nothing is expected to change. The laboratory measures both sides and shows them among its readings.

The other force is chance. In a population of $N$, random luck shifts the average each generation, more strongly when $N$ is small. A new variant with a small advantage $s$ is not sure to win at all. In most cases it is lost while still rare, and its chance to spread through everyone is only about $2s$.

The picture of a landscape goes back to Sewall Wright in 1932. It is helpful and misleading at once. Real organisms have thousands of traits, not two, and the land itself moves when the climate, the parasites or the neighbours change.

Evolution of this kind has been watched. In Richard Lenski's experiment, twelve lines of bacteria have been growing since 1988 for more than 80 000 generations. They are still getting better at living in their flask, though more slowly now.`,
    ask: { q: 'A population stands at the very top of a hill in the landscape. What does selection do now?', a: ['Nothing, it has switched off', 'It removes variants on all sides and keeps the average where it is', 'It pushes the population on to the next hill', 'It makes every individual identical'], right: 1, why: 'Selection that keeps things unchanged is thought to be very common. It is why horseshoe crabs and ferns can look the same for hundreds of millions of years.' },
    src: [{ text: 'Price 1970, Selection and covariance, Nature 227, 520', url: 'https://doi.org/10.1038/227520a0' }, { text: 'Lenski 2017, Experimental evolution and the dynamics of adaptation and genome evolution in microbial populations, ISME Journal 11, 2181', url: 'https://doi.org/10.1038/ismej.2017.69' }], also: ['stuck-on-the-lower-hill', 'spots-draw-themselves'] },
  { id: 'stuck-on-the-lower-hill', lab: 'evolve', title: 'Stuck on the smaller hill', level: 2, line: 'Evolution cannot plan ahead, and it cannot go down to get up.', set: { land: 'two', n: 400, s: 4, mu: 0.012, x0: -0.8, y0: 0.8, kin: 'fit' },
    shots: [
      { title: 'Two hills', say: 'This landscape has two hills. The far one is higher. Our population starts at the foot of the near one, and it cannot see the land.', reset: true, cam: { az: -25, el: 32, dist: 1.02, turn: 2 }, show: ['h'], tags: [['Lower hill', 'Lower hill'], ['Higher hill', 'Highest point']], play: true, speed: 0.5 },
      { title: 'The nearest way up', say: 'It climbs what is in front of it. Each small step up is rewarded at once, and soon it sits on top of the lower hill.', cam: { at: 'Lower hill', az: 0, el: 26, dist: 0.55, turn: 3 }, skip: 150, show: ['h', 'gen'], chart: 'h', holds: r => r.h > 0.35 && r.h < 0.8 },
      { title: 'The valley', say: 'To reach the higher hill, children would have to be worse off for many generations. Those are the ones who leave fewest offspring. So the population stays.', cam: { az: 30, el: 18, dist: 0.7, turn: 2 }, skip: 250, show: ['h', 'gen'], chart: 'h', holds: r => r.h < 0.8 },
      { title: 'Chance can help', say: 'Now a tiny population of 25 with larger copying errors. Luck counts for more than merit here. It strays downhill, and sometimes it stumbles onto the slope of the higher hill.', set: { n: 25, s: 1, mu: 0.07 }, reset: true, cam: { az: -10, el: 38, dist: 0.95, turn: 2 }, skip: 400, show: ['h', 'gen'], chart: 'h', holds: r => r.h < 0.55 },
      { title: 'Marks of the past', say: 'Your body carries such leftovers. The light cells in your eye point backwards, and their wiring leaves a blind spot. An octopus, on another hill, has them the right way round.', cam: { az: -40, el: 26, dist: 1, turn: 3 } },
    ],
    yours: { text: 'What gets the population across most reliably: size, errors or weaker selection? Reset a few times, because luck is involved.', keys: ['n', 's', 'mu'], set: { n: 100, s: 2, mu: 0.05 } },
    deep: `Selection compares only what exists today. It has no memory of the past and no view of the future. A step that is worse now but would pay later is thrown out like any other bad step. Mathematicians know the same trouble when they search for the best solution of a problem by always moving uphill.

Several things help real populations across valleys. Small groups drift, as in the fourth scene. This was Sewall Wright's idea of 1932: many small groups explore, and one that finds a better slope grows and spreads. Changing environments help too, because yesterday's valley may be a hill today. Genes can be doubled, so that one copy keeps the old job while the other is free to change. And with thousands of traits, a path that looks like a valley in two directions may have a way round in a third.

How often each of these mattered in the history of life is still debated. Wright's picture with its two axes is a sketch, not a map of any real species.

The backward eye is a good example, with a caution. The layout of our retina costs us a blind spot. It is not useless in every other way: supporting cells guide light through the layers with little loss. A solution inherited from distant ancestors was improved step by step and never redesigned.`,
    ask: { q: 'Every small step from the lower hill leads down. How can a small population get away from it all the same?', a: ['It can sense the higher hill', 'Its copying errors always help', 'In a small group luck can outweigh merit, so worse types survive for a while', 'Its members decide to leave together'], right: 2, why: 'Strong selection with small copying errors holds a population on its hill. In a small group luck can outweigh merit, so it can wander through worse places. Very large populations have another way: among so many, a rare double change can turn up that skips the valley.' },
    src: [{ text: 'Wright 1932, The roles of mutation, inbreeding, crossbreeding and selection in evolution, Proc. 6th International Congress of Genetics 1, 356' }, { text: 'Weissman et al. 2009, The rate at which asexual populations cross fitness valleys, Theoretical Population Biology 75, 286', url: 'https://doi.org/10.1016/j.tpb.2009.02.006' }], also: ['selection-climbs', 'network-learns'] },
] satisfies Topic[]
