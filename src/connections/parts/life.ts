import * as K from '../constants'
import type { Connection } from '../types'
const bare = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
const globin = 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGG'
export default [
  {
    id: 'sunlight-in-your-breakfast', theme: 'life', title: 'Sunlight in your breakfast', level: 1,
    line: 'You run on starlight. It only takes a small detour through a leaf and a slice of bread.',
    thread: 'Energy is never used up. It is handed on, from the Sun to the leaf, to the bread, to you.',
    acts: [
      { lab: 'daylight', set: { view: 'sun', year: 2027, day: 172, hour: 12, flow: 'slow', lat: 52, lon: 0 }, here: 'Light that left the Sun eight minutes ago lands on a field.', shots: [
        { title: 'A field in June', say: 'Midsummer in the north, {long} of daylight. The Sun is {far} away, and its light has been on the way for about eight minutes. Now it lands on a field of wheat.', cam: { az: 114, el: 10, dist: 1, turn: 0.5 }, show: ['long', 'far'], holds: r => parseFloat(String(r.long)) > 16 && Math.abs(parseFloat(String(r.far)) - 152) < 1 },
        { title: 'The leaf takes little', say: 'The leaf lets most of it go. Of all the light that falls on a field, plants could store about 5 percent at best, and in reality it is far less. This small part feeds nearly everything that lives.', cam: { at: 'Your place', az: 120, el: 30, dist: 1.4 }, show: ['alt'], holds: r => parseFloat(String(r.long)) > 16 },
      ] },
      { lab: 'molecule', set: { smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O', style: 'ball', h: true, labels: false, spin: false }, here: 'Sugar is sunlight you can put in your pocket.', over: 'How do you store light? The plant builds something that would rather be something else.', shots: [
        { title: 'Stored light', say: 'Sugar, {formula}. The plant built it from water and air. With the energy of the light it split the water and joined its hydrogen to the carbon dioxide. What was left over from the water it gave away: the oxygen you are breathing.', cam: { az: 10, el: 25, dist: 1, turn: 6 }, show: ['formula', 'n'], holds: r => +r.n === 24 },
        { title: 'A chain for the winter', say: 'In the grain the plant hangs thousands of these rings together. That is starch, then flour, then bread. Until someone takes it apart again, the summer sits in there and waits.', set: { style: 'space' }, cam: { az: 50, el: 35, dist: 0.95, turn: 6 }, show: ['mw'], holds: r => Math.abs(parseFloat(String(r.mw)) - 180.2) < 0.2 },
      ] },
      { lab: 'cell', set: { view: 'cell', focus: 'all', cut: true, skeleton: true, names: true, size: 20 }, here: 'In here sugar turns back into water, air and movement.', over: 'You have eaten the bread. Now the way goes in the opposite direction, into each of your cells.', shots: [
        { title: 'The way back', say: 'The cell first splits the sugar. The pieces go into these power stations, and oxygen from the lungs. Out come water and carbon dioxide, just what the leaf had taken. The energy is not released as a flame, but in many small steps.', set: { focus: 'mitochondria' }, cam: { at: 'Mitochondria', az: 70, el: 20, dist: 0.4, turn: 5 }, holds: (r, p) => p.focus === 'mitochondria' },
        { title: 'Small coins', say: 'Each step fills a small carrier called ATP. It is used up again within a minute or so. In a day you turn over about your own weight of it. Every step and every thought is paid for with it.', set: { focus: 'all' }, cam: { az: 35, el: 28, dist: 1, turn: 4 }, show: ['vol'], holds: r => Math.round(+r.vol) === 4189 },
      ] },
    ],
    yours: { text: 'Look around the cell. Where does the sugar come in, and where are the power stations close together?', keys: ['focus', 'cut', 'skeleton'] },
    deep: `Building sugar and burning it are the same equation, read in two directions:

$$6\\,\\mathrm{CO_2} + 6\\,\\mathrm{H_2O} \\;\\rightleftharpoons\\; \\mathrm{C_6H_{12}O_6} + 6\\,\\mathrm{O_2}$$

From left to right it needs energy, from right to left it gives back the same amount, about 16 kilojoules for each gram.

A grown person needs roughly 100 watts at rest and in everyday life, as much as an old light bulb. Two slices of bread are enough for about two hours of living.

At the start stands a chlorophyll molecule from which light takes away an electron. The plant gets it back from water. This is an achievement that was invented perhaps only once, by bacteria, and it changed the whole Earth: about 2.4 billion years ago oxygen began to gather in the air.

Not all life hangs on the Sun. At hot springs in the deep sea bacteria live on hydrogen sulfide from the rock, and whole communities live on them. Yet even the animals there breathe oxygen that comes from plants and algae above.

And the end of the chain? All the energy leaves you as heat. The Earth sends it into space. Nothing is lost, but it can no longer do anything.`,
    ask: { q: 'Where does the oxygen come from that a plant gives off?', a: ['From the carbon dioxide', 'From the water', 'From the soil'], right: 1, why: 'The plant takes electrons from water, and oxygen is left over. This was shown with marked oxygen atoms.' },
    src: ['bio', 'numbers', 'zhu', 'goe', 'planets', 'fdc'],
    sums: [['about 5 percent', 'zhu'], ['thousands of these', 'bio'], ['about 16 kilojoules', 2870 / 180.16], ['roughly 100 watts', (8.7e6 / K.day)], ['about two hours', (2 * 35 * 11e3) / 100 / 3600], ['about 2.4 billion', 'goe'], ['eight minutes ago', (152e9 / K.c / 60)], ['about eight minutes', (152e9 / K.c) / 60]],
    also: ['cell-battery', 'planet-breathes', 'why-stars-shine'],
  },
  {
    id: 'smallest-motor', theme: 'life', title: 'The smallest motor', level: 2,
    line: 'In many bacteria motors are running, with a rotor and a bearing. They were there long before we invented the wheel.',
    thread: 'Down there everything is shaken all the time. A good machine does not fight that, it uses it.',
    acts: [
      { lab: 'microbe', set: { n: 400, v: 20, run: 0.86, sense: 1.5, food: 'side', trails: true, big: 4 }, here: 'Each of these bacteria is driven by turning screws.', shots: [
        { title: 'Turning screws', say: 'Bacteria on their way to food. Each has several long threads that turn like the screws of a ship. At the foot of each thread sits a motor, 45 millionths of a millimetre wide.', reset: true, skip: 4, cam: { az: 40, el: 18, dist: 0.5, turn: 4 }, show: ['bl', 'run'], holds: r => +r.bl > 5 },
        { title: 'Forward and tumble', say: 'It makes more than a hundred turns a second and can switch direction at once. If all turn one way, the bacterium swims straight. If one turns the other way, it tumbles and tries a new direction.', skip: 10, cam: { az: 10, el: 24, dist: 0.9, turn: 2 }, show: ['run', 'near'], holds: r => +r.run > 50 },
      ] },
      { lab: 'gas', set: { gas: 'ar', n: 500, T: 310, x: 1, iso: true, start: 'equil' }, here: 'At this size there is a constant storm.', over: 'It would be hard for an engineer. Down there nothing ever stands still.', shots: [
        { title: 'A constant storm', say: 'This is how it looks in the small: everything flies about and bumps into everything else, here at {v:3} metres per second. Water is even denser. A tiny machine is hit from all sides without a pause.', reset: true, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['v', 'T'], holds: r => +r.v > 380 && +r.v < 490 },
        { title: 'Use the storm', say: 'You cannot work against this storm. But you can use it. One idea: a catch lets through only hits from the right side. Then chance does the pushing, and energy is needed only to close the catch each time.', cam: { at: [3, 0, 0], az: 30, el: 8, dist: 0.6, turn: 3 }, show: ['c'], holds: r => +r.c > 100 },
      ] },
      { lab: 'cell', set: { view: 'membrane', cin: 140, cout: 5, temp: 37, open: 60 }, here: 'A difference between inside and outside drives the motor.', over: 'And where does the drive come from? From a thin skin with a crowd on one side.', shots: [
        { title: 'A dam of fat', say: 'The skin of a cell. On one side it is crowded, on the other almost empty: {ratio:2} to one. Here it is potassium. The motor uses hydrogen nuclei in the same way: they press like water behind a dam, and in their gate there sits a turbine.', cam: { az: 25, el: 14, dist: 0.95, turn: 3 }, show: ['ratio'], tags: [['Outside', 'Outside the cell'], ['Inside', 'Inside the cell']], holds: r => Math.abs(+r.ratio - 28) < 0.5 },
        { title: 'The turbine in you', say: 'You have such turbines, too. In your power stations hydrogen nuclei flow through a rotor ten millionths of a millimetre wide. With each turn it presses three carriers of energy together.', cam: { at: 'Potassium channel', az: 50, el: 8, dist: 0.55, turn: 4 }, show: ['net'], holds: r => Math.abs(+r.ratio - 28) < 0.5 },
      ] },
    ],
    yours: { text: 'Make inside and outside equal. What becomes of the pressure on the gates?', keys: ['cin', 'cout', 'temp', 'open'] },
    deep: `The turbine in our cells is called ATP synthase. In 1997 a group in Japan attached a glowing thread to a single one from a bacterium and filmed under the microscope how it turns. A year later they showed that it moves in steps of 120 degrees. Also in 1997 Paul Boyer and John Walker received the Nobel Prize for the explanation.

The energy that a particle with the charge $e$ brings with it when it goes through the skin is

$$\\Delta G = e\\,\\Delta V + k_B T \\ln\\frac{c_1}{c_2}$$

One part comes from the voltage, the other from the crowding. In the power stations of our cells it adds up to nearly 200 thousandths of a volt.

How strong is the storm? A single hit carries on average about 8 percent of the energy that a carrier of ATP delivers. So the machines work with only about 13 times the noise around them. That is why they sometimes also take a step backwards.

The motor of the bacteria with its propeller needs some two dozen kinds of parts. If one of them is missing, it usually no longer turns. This has been used as an argument that it cannot have come about step by step. But many of the parts also occur alone elsewhere, for example in a kind of syringe with which bacteria inject poison. Evolution takes what is there and uses it for something new.`,
    ask: { q: 'What drives the motor of a bacterium?', a: ['The flow of charged particles through its skin', 'Sugar that burns in the motor', 'The beat of the water'], right: 0, why: 'On one side of the skin it is more crowded than on the other. The flow back turns the rotor, as water turns a turbine.' },
    src: ['bergmotor', 'noji', 'yasuda', 'boyer', 'bio', 'numbers', 'pallen'],
    sums: [['some two dozen', 'pallen'], ['45 millionths', 'bergmotor'], ['more than a hundred turns', 'bergmotor'], ['ten millionths', 'bio'], ['three carriers', 'bio'], ['1997', 'noji'], ['120 degrees', 'yasuda'], ['nearly 200 thousandths', 'bio'], ['about 8 percent', ((1.5 * K.kB * 310) / (50e3 / K.NA)) * 100], ['about 13 times', 50e3 / K.NA / (1.5 * K.kB * 310)]],
    also: ['blind-cell-finds-food', 'cell-battery', 'what-is-pressure'],
  },
  {
    id: 'one-wrong-letter', theme: 'life', title: 'One wrong letter', level: 2,
    line: 'One letter in three billion is different. That is enough to bend blood cells, and sometimes to save a life.',
    thread: 'Whether a change is a mistake or a gift is not written in the letters. It depends on where you live.',
    acts: [
      { lab: 'dna', set: { seq: globin, twist: 1, T: 37, read: true, letters: true, back: true }, here: 'The first words of the plan for the red of your blood.', shots: [
        { title: 'The right text', say: 'The start of the plan for a part of haemoglobin, the red of your blood. The cell reads three letters at a time and hangs one building block on. The chain begins like this: MVHLTPEEK.', cam: { az: 10, el: 12, dist: 1, turn: 2 }, show: ['aa', 'n'], holds: r => String(r.aa).startsWith('MVHLTPEEK') },
        { title: 'One letter', say: 'Now a single letter is changed, an A becomes a T. Compare: MVHLTPVEK. Where there was an E there is now a V. All the rest is the same. People who got this from both parents have sickle cell disease.', set: { seq: globin.replace('CCTGAGGAG', 'CCTGTGGAG') }, cam: { az: 0, el: 20, dist: 0.6, turn: 2 }, show: ['aa'], holds: r => String(r.aa).startsWith('MVHLTPVEK') },
      ] },
      { lab: 'protein', set: { id: '4hhb', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'On the outside of this ball sits the changed place.', over: 'What can one block among so many do? See where it sits.', shots: [
        { title: 'On the outside', say: 'Haemoglobin, {aa} building blocks in four chains. The changed place lies on the outside, twice. E is happy in water, V avoids it. So a greasy spot is now on a ball that swims in water.', cam: { az: 10, el: 15, dist: 1, turn: 5 }, show: ['aa', 'ch'], holds: r => +r.ch === 4 },
        { title: 'They stick together', say: 'Where oxygen is short, a neighbour has a pocket that fits this spot. They stick together, one to the next, to long stiff threads. These bend the whole blood cell into a sickle, and it gets stuck in narrow vessels.', set: { style: 'surface' }, cam: { az: 60, el: 20, dist: 0.95, turn: 5 }, show: ['aa'], holds: r => +r.ch === 4 },
      ] },
      { lab: 'evolve', set: { land: 'two', n: 400, s: 3, mu: 0.015, x0: -0.8, y0: 0.8, kin: 'fit' }, here: 'What is good depends on the surroundings.', over: 'Something so bad should have died out long ago. Why is it still there?', shots: [
        { title: 'It helps, too', say: 'Whoever has the letter from only one parent is mostly healthy, and is much better protected against severe malaria. Where malaria is common, these people had more children who survived.', reset: true, skip: 40, cam: { az: -25, el: 32, dist: 1.02, turn: 2 }, show: ['gen', 'h'], holds: r => +r.gen > 100 },
        { title: 'No good, no bad', say: 'So the letter stayed where the mosquitoes are. Evolution looks neither ahead nor at justice. It keeps what works here and now, even at this price.', skip: 60, cam: { at: 'Lower hill', az: 0, el: 26, dist: 0.6, turn: 3 }, show: ['h', 'gen'], chart: 'h', holds: r => +r.h > 0.3 && +r.h < 0.85 },
      ] },
    ],
    yours: { text: 'Give the population a different start or more mutation. Does it find the higher hill?', keys: ['x0', 'y0', 'mu', 'n'] },
    deep: `Linus Pauling and his group showed in 1949 that the haemoglobin of these patients carries a different electric charge. For the first time an illness had been traced back to a single molecule. In 1956 and 1957 Vernon Ingram tracked it down to one exchanged building block. That a single copy protects against malaria was shown by Anthony Allison in 1954.

If a share $q$ of all genes in a population is changed, and people with two changed copies have a disadvantage $t$, those with two normal ones a disadvantage $s$ because of malaria, the share settles at

$$q = \\frac{s}{s + t}$$

With a disadvantage of 10 percent through malaria and a very severe illness this gives about 9 percent. In parts of Africa such numbers are really found.

Every person carries dozens of letters that neither parent had. Most of them do nothing at all, because they lie between the genes or do not change the block.

Since 2023 there has been an approved treatment that changes cells of the patient with gene scissors. It does not repair the wrong letter but switches on another haemoglobin that is normally used only before birth. It is hard on the body and very expensive. Most of the people affected live where it cannot be had.

This film explains how the disease comes about. It cannot replace advice from a doctor.`,
    ask: { q: 'Why has the sickle cell letter not disappeared?', a: ['It cannot be inherited', 'A single copy protects against severe malaria', 'It is too new'], right: 1, why: 'People with one copy more often survived malaria. This made up for the loss from those with two copies.' },
    src: ['pauling49', 'ingram', 'ingram57', 'allison', 'casgevy', 'numbers', 'fermi'],
    sums: [['three billion', 3.1e9], ['1949', 'pauling49'], ['1956', 'ingram'], ['1957', 'ingram57'], ['1954', 'allison'], ['10 percent', 10], ['about 9 percent', (0.1 / 1.1) * 100], ['dozens of letters', 'numbers'], ['2023', 'casgevy']],
    also: ['gene-to-protein', 'blood-carries-oxygen', 'stuck-on-the-lower-hill'],
  },
  {
    id: 'hand-gets-fingers', theme: 'life', title: 'How a hand gets its fingers', level: 2,
    line: 'No plan says where the fingers go. Two or three substances argue about it, as with the stripes of a zebrafish.',
    thread: 'A pattern does not need a painter. It is enough that something spreads and something else holds it back.',
    acts: [
      { lab: 'anatomy', set: { ...bare, skeletal: true }, here: 'Five rays, evenly spaced, in nearly every human being.', shots: [
        { title: 'Five rays', say: 'Your hand: twenty-seven bones, five rays, nearly always evenly spaced. Six weeks after conception it was a small paddle without any gaps. How did the paddle know where the fingers go?', cam: { at: 'left third metacarpal bone', az: 10, el: 4, dist: 2.2, turn: 5 }, show: ['skeletal'], holds: (r, p) => p.skeletal === true && +r.n > 100 },
        { title: 'No list', say: 'You will look in vain for a gene for the ring finger. And there are people and cats with six fingers, all of them complete. If each finger had its own plan, a sixth could hardly come out so well.', cam: { at: 'left third metacarpal bone', az: 60, el: 6, dist: 2.2, turn: 4 }, show: ['skeletal'], holds: (r, p) => p.skeletal === true && +r.n > 100 },
      ] },
      { lab: 'turing', set: { F: 0.0367, k: 0.06, ratio: 2, ramp: 'ice', relief: 0.5 }, here: 'Two substances, and stripes appear by themselves.', over: 'Alan Turing, who had thought up the computer, had an idea about this in 1952.', shots: [
        { title: 'Two substances', say: 'One substance makes more of itself, but uses up the other. Both spread, one faster than the other. At the start there are only a few drops. Nobody says where a stripe should go.', reset: true, speed: 0.4, cam: { az: 6, el: 46, dist: 0.8, turn: 2 }, show: ['c', 'steps'], holds: r => +r.steps > 0 },
        { title: 'Stripes by themselves', say: 'And yet stripes appear, all equally wide and at equal distances. In 2014 it was shown in mice that the fingers are laid down like this: where one substance wins, bone grows, in between a gap remains.', skip: 50, cam: { az: 10, el: 50, dist: 0.9, turn: 2 }, show: ['c'], holds: r => +r.c > 15 },
      ] },
      { lab: 'dna', set: { twist: 1, T: 37, read: true, letters: true, back: true }, here: 'The genes only turn the knobs.', over: 'Then what do the genes do? They do not draw. They turn the knobs.', shots: [
        { title: 'Turning the knobs', say: 'The genes set how fast the substances form and spread. In mice, researchers switched off some of them step by step. The paws got more and more fingers, thinner and closer together, up to fourteen.', cam: { az: 10, el: 12, dist: 1, turn: 2 }, show: ['n', 'last'], holds: r => +r.n === 162 },
        { title: 'A recipe, no drawing', say: 'So your genes are not a drawing of you, but a recipe. A baking recipe does not contain a picture of every bubble in the cake either. That is why so much can come out of so little text.', cam: { az: -20, el: 16, dist: 0.5, turn: 2 }, show: ['rna', 'aa'], holds: r => +r.n === 162 },
      ] },
    ],
    yours: { text: 'Turn both knobs a little. When do the stripes become spots?', keys: ['F', 'k', 'ratio'] },
    deep: `Turing’s equations have this form for two substances $u$ and $v$:

$$\\frac{\\partial u}{\\partial t} = D_u \\nabla^2 u + f(u,v), \\qquad \\frac{\\partial v}{\\partial t} = D_v \\nabla^2 v + g(u,v)$$

The surprise lies in the first terms. Spreading normally makes everything even. Together with a second substance that spreads at another speed it can create a pattern instead.

The simulation here uses a simple model from chemistry, not the one for the hand. In the hand at least three substances are involved, called Bmp, Sox9 and Wnt. The calculation with them gave the right number and position of the fingers in a paddle that grows.

What differs from finger to finger, such as length and shape, comes from a second mechanism: a substance is made on the side of the little finger and becomes thinner towards the thumb. Cells read from the amount where they are. For decades researchers argued which of the two ideas was right. In the hand it seems to be both.

The gaps come about in the end because the cells between the fingers die. In ducks they stay, that is why ducks can paddle.

Zebrafish, too, make their stripes by such an argument between cells. If you take away part of a stripe with a laser, the pattern heals in just the way the equations predict.`,
    ask: { q: 'What do you need for a pattern of stripes by Turing’s idea?', a: ['A plan with the place of each stripe', 'Two substances that spread at different speeds', 'A cell that gives orders'], right: 1, why: 'One strengthens itself near by, the other holds it back farther away. Out of this, even distances arise by themselves.' },
    src: ['turing52', 'raspopovic', 'sheth', 'body', 'pearson'],
    sums: [['twenty-seven', 'body'], ['Six weeks', 'body'], ['1952', 'turing52'], ['2014', 'raspopovic'], ['fourteen', 'sheth']],
    also: ['spots-draw-themselves', 'frame-that-carries-you', 'gene-to-protein'],
  },
  {
    id: 'bursts-bacteria', theme: 'life', title: 'The molecule that bursts bacteria', level: 1,
    line: 'Penicillin does not poison bacteria. It lets them burst from their own pressure.',
    thread: 'A good weapon hits something that only the other one has.',
    acts: [
      { lab: 'microbe', set: { n: 400, v: 20, run: 0.86, sense: 1, food: 'spot', trails: true, big: 4 }, here: 'Bacteria are under pressure and need a strong wall.', shots: [
        { title: 'Under pressure', say: 'Bacteria. Inside they are full of salts and sugars, so water pushes in from outside. The pressure in many of them is higher than in a car tyre. Only a strong wall keeps them from bursting.', reset: true, skip: 4, cam: { az: 20, el: 24, dist: 0.6, turn: 4 }, show: ['bl', 'len'], holds: r => +r.bl > 5 },
        { title: 'Always building', say: 'If a bacterium wants to grow, it has to open this wall and put in new pieces, every day, while the pressure pushes. It is as if you were to rebuild a dam while the lake is full. This is the weak point.', skip: 10, cam: { az: 50, el: 16, dist: 0.45, turn: 4 }, show: ['run'], holds: r => +r.run > 50 },
      ] },
      { lab: 'molecule', set: { smiles: 'CC1([C@@H](N2[C@H](S1)[C@@H](C2=O)NC(=O)Cc3ccccc3)C(=O)O)C', style: 'ball', h: true, labels: false, spin: false }, here: 'A small square under tension: that is the weapon.', over: 'In 1928 Alexander Fleming found a mould that knew this weak point.', shots: [
        { title: 'A tense square', say: 'Penicillin. Look for the small ring of four atoms. It is bent like a tight spring. The tool that ties the wall of the bacterium takes the molecule for a building piece and grabs it. Then the ring springs open.', cam: { az: 20, el: 30, dist: 0.75, turn: 6 }, show: ['formula', 'rings'], holds: r => +r.rings === 3 },
        { title: 'Stuck for good', say: 'And the tool never gets rid of it. New pieces are no longer tied in, the wall has holes, the pressure does the rest. Your own cells have no wall, and so no such tool.', set: { style: 'surface' }, cam: { az: -30, el: 25, dist: 0.9, turn: 6 }, show: ['mw'], holds: r => Math.abs(parseFloat(String(r.mw)) - 334.4) < 0.3 },
      ] },
      { lab: 'evolve', set: { land: 'moving', n: 400, s: 4, mu: 0.03, x0: 0.5, y0: 0, kin: 'line' }, here: 'If the hill moves, the crowd follows.', over: 'So is the war won? Many bacteria can double in less than an hour, and there are very many of them.', shots: [
        { title: 'They follow', say: 'Every new medicine moves the hill. Most are then left standing at the bottom. But a few happen to stand right, and from them comes the next crowd. No bacterium has learned anything. The others are simply gone. Bacteria can also hand such genes on to each other.', reset: true, cam: { az: -25, el: 36, dist: 1, turn: 2 }, show: ['gen', 'h'], holds: r => +r.gen > 20 },
        { title: 'An old race', say: 'Some bacteria can cut the square open before it does harm. They could do so long before there were medicines, because moulds have been making penicillin for ages. We have only stepped into a very old race.', skip: 10, cam: { az: 20, el: 28, dist: 0.9, turn: 2 }, show: ['h', 'lines'], chart: 'h', holds: r => +r.gen > 100 },
      ] },
    ],
    yours: { text: 'Let the bacteria change more or less from one generation to the next. When do they lose sight of the hill?', keys: ['mu', 'n', 's'] },
    deep: `The pressure follows from the difference in crowding:

$$\\Pi = c\\,R\\,T$$

If there are 0.1 moles more dissolved in each litre inside than outside, that makes about 2.5 times the pressure of the air. In some kinds of bacteria it is more than twenty times.

Fleming noticed in 1928 that no bacteria grew around a mould in a forgotten dish. But he could not isolate the substance. Howard Florey, Ernst Chain and Norman Heatley managed this in Oxford around 1940, in bathtubs, milk churns and bedpans. The first patient, a policeman, got better, but then the supply ran out and he died.

In his Nobel lecture in 1945 Fleming warned that whoever takes too little breeds resistant bacteria. Resistant bacteria did spread, above all because these medicines are used so much, in people and in animals. One study estimates that in 2019 about 1.3 million people died directly of infections with resistant bacteria.

Against viruses such as those of a cold or flu, penicillin does nothing. They have no wall. Whoever takes it anyway only helps resistant bacteria to spread.

About one person in ten believes they are allergic to penicillin. In tests most of them turn out not to be. That is for a doctor to clear up, not for a film.`,
    ask: { q: 'Why does penicillin not harm your own cells?', a: ['They are too large', 'They have no wall like that of bacteria', 'They are not reached by the blood'], right: 1, why: 'Penicillin blocks the tool that ties together the wall of bacteria. Where there is no wall, there is nothing to block.' },
    src: ['fleming', 'tipper', 'resistance', 'turgor', 'bio', 'dcosta', 'pcnallergy'],
    sums: [['1928 Alexander', 'fleming'], ['ring of four', 4], ['0.1 moles', 0.1], ['about 2.5 times', (0.1e3 * K.R * 310) / 101325], ['more than twenty times', 'turgor'], ['1928 that', 'fleming'], ['1940', 'fleming'], ['1945', 'fleming'], ['2019', 'resistance'], ['about 1.3 million', 'resistance'], ['one person in ten', 'pcnallergy']],
    also: ['selection-climbs', 'blind-cell-finds-food', 'caffeine-shape'],
  },
  {
    id: 'why-37-degrees', theme: 'life', title: 'Why you are 37 degrees', level: 1,
    line: 'You heat yourself day and night at great expense. Why just so warm and not cooler or hotter?',
    thread: 'Warm means fast. Too warm means broken. Our kind of life has settled close below the edge.',
    acts: [
      { lab: 'kinetics', set: { T: 400, Ea: 30, Q: 10, cat: false, n: 700, frac: 0.5 }, here: 'Warm means: more hits that count.', shots: [
        { title: 'Warm is fast', say: 'A reaction, here greatly speeded up. Two molecules only react if they hit each other hard enough. When it gets warmer, there are not many more hits, but many more hard ones.', ramp: { T: [400, 700] }, reset: true, cam: { az: 20, el: 18, dist: 1, turn: 3 }, show: ['arr', 'C'], chart: 'c', secs: 13, holds: r => +r.arr > 0.3 },
        { title: 'A lizard at dawn', say: 'In the body ten degrees more often mean twice the speed. A lizard lies stiff on its stone in the morning until the Sun has warmed it. You are ready even at night in the snow. That is what the heating is for.', cam: { az: 60, el: 14, dist: 0.8, turn: 3 }, show: ['arr'], holds: r => +r.arr > 0.3 },
      ] },
      { lab: 'dna', set: { seq: 'ATATTAATGCGCGGCCGCGCATTATATA', twist: 1, T: 37, read: false, letters: true, back: true }, here: 'What holds life together is held by weak bonds.', over: 'Then why not hotter still? Because of what you are made of.', shots: [
        { title: 'Weakly held', say: 'What keeps your molecules in shape are weak bonds, thousands of them. They have to be weak so that the cell can open and close things. Here at 37 degrees this piece of DNA is still almost closed.', cam: { az: -15, el: 12, dist: 1, turn: 3 }, show: ['op'], holds: r => +r.op < 25 },
        { title: 'Too warm', say: 'Heat it, and it comes apart. Some of your proteins are more delicate still. They begin to lose their shape at about 42 degrees. That is why it is dangerous when the body overheats: only a few degrees are left up to the edge.', ramp: { T: [37, 80] }, cam: { az: 0, el: 8, dist: 0.8, turn: 2 }, show: ['op'], chart: 'melt', secs: 13, holds: r => +r.op > 40 },
      ] },
      { lab: 'glow', set: { view: 'body', T: 310, old: false }, here: 'You lose heat all the time and have to make up for it.', over: 'And why not cooler? That would save a lot of food.', shots: [
        { title: 'An expensive heating', say: 'At 310 kelvin you glow, in infrared, day and night. A mouse eats up to a fifth of its weight every day, mostly to stay warm. A crocodile of your weight gets by on far less food than you.', cam: { dist: 1.05, turn: 0.6 }, show: ['T', 'peak', 'P'], holds: r => +r.peak > 9e3 && +r.vis < 0.01 },
        { title: 'Too warm for moulds', say: 'One idea: most kinds of moulds do not like more than 30 to 35 degrees. For each degree more, about one in sixteen drops out. If you add up food and protection, the best comes out just under 37. Chance, or not?', cam: { at: 'Curve', dist: 1.5 }, show: ['T'], holds: (r, p) => +p.T === 310 },
      ] },
    ],
    yours: { text: 'At what temperature does half of the DNA come apart? Try a piece with more G and C.', keys: ['T', 'seq'] },
    deep: `The share of hits with enough energy grows with the temperature as

$$e^{-E_a/RT}$$

With a typical height of the pass of 50 kilojoules per mole, ten degrees more make a reaction almost twice as fast.

The “37 degrees” go back to Carl Wunderlich, who evaluated over a million measurements in the nineteenth century. Today the average is lower. In the USA it has fallen by about 0.03 degrees in each decade since then. Presumably we have fewer lasting infections. In the course of a day it also varies by about half a degree, lowest in the early morning.

The calculation with the moulds is from 2010. It fits remarkably well, but is no proof. Birds are warmer, around 40 degrees and more, duck-billed platypuses cooler, about 32. A value that is best for everybody does not exist.

Fever is not an accident. The body sets its target higher, and you freeze until it is reached. Many germs grow more slowly in this heat, and parts of the defence work faster.

An animal twice as heavy does not need twice as much food, but only about 1.6 times. Large bodies lose less heat for each kilogram. That is why a mouse has to eat all the time and an elephant has trouble getting rid of its heat.`,
    ask: { q: 'Why is a body temperature above about 42 degrees dangerous?', a: ['The blood begins to boil', 'Proteins begin to lose their shape', 'The heart becomes too cold'], right: 1, why: 'Proteins are held by many weak bonds. A few degrees above the normal value the first of them give way.' },
    src: ['bergman', 'protsiv', 'kleiber', 'body', 'numbers', 'monotreme'],
    sums: [['37 degrees', 'body'], ['ten degrees more often', 10], ['thousands of them', 'numbers'], ['at 37', 37], ['about 42', 'body'], ['310 kelvin', 273.15 + 37], ['a fifth', 'numbers'], ['30 to', 'bergman'], ['35 degrees', 'bergman'], ['one in sixteen', 'bergman'], ['under 37', 'bergman'], ['50 kilojoules', 50], ['over a million', 'protsiv'], ['nineteenth', 'protsiv'], ['about 0.03', 'protsiv'], ['half a degree', 'body'], ['2010', 'bergman'], ['around 40', 'monotreme'], ['about 32', 'monotreme'], ['about 1.6 times', 2 ** (2 / 3)]],
    also: ['fire-needs-spark', 'dna-falls-apart', 'colour-of-heat'],
  },
  {
    id: 'how-late-is-now', theme: 'life', title: 'How late is now?', level: 2,
    line: 'What you are seeing right now is already over. Your brain hides this from you, and rather well.',
    thread: 'There is no ready-made “now”. In the head it is put together, and in space everyone has their own.',
    acts: [
      { lab: 'nerve', set: { fibre: 'wrapped', d: 476, dw: 10, T: 20, na: 100, k: 100, push: 100, every: 6 }, here: 'A message from the toe is on its way for a while.', shots: [
        { title: 'On the way', say: 'You stub your toe. The message runs along a nerve and leaps from gap to gap, here at {v}. That is as fast as a car on a motorway. And yet it takes about a twentieth of a second to reach your head.', reset: true, skip: 3, cam: { az: 0, el: 16, dist: 1, turn: 1.5 }, show: ['v'], chart: 'x', holds: r => parseFloat(String(r.v)) > 20 },
        { title: 'The slow post', say: 'The pain comes later. It travels in thin fibres without a wrapping, at about one metre per second. The bare fibre here is thicker and manages {v}. That is why you first feel the bump and think “oh no”, and only then does it hurt.', set: { fibre: 'bare', d: 40, T: 18.5, every: 14 }, reset: true, skip: 16, cam: { az: 0, el: 18, dist: 1, turn: 2 }, show: ['v'], chart: 'x', holds: r => parseFloat(String(r.v)) < 8 },
      ] },
      { lab: 'anatomy', set: { ...bare, nervous: true }, here: 'The brain waits for the slowest and then says: now.', over: 'In the head, messages from toe and nose, eye and ear come in at different times.', shots: [
        { title: 'It waits', say: 'Touch your nose and your toe at the same time. The nose is much closer, but you feel both at practically the same time. One idea: the brain waits a moment for the slower message before it tells you what happened.', cam: { at: 'corpus callosum', az: 60, el: 10, dist: 2.2, turn: 5 }, show: ['nervous'], holds: (r, p) => p.nervous === true && +r.n > 20 },
        { title: 'It guesses', say: 'From the eye to seeing it takes about a tenth of a second. A tennis ball flies several metres in that time. You hit it all the same, because your brain has learned to calculate ahead.', cam: { at: 'cerebellum', az: 140, el: 0, dist: 2, turn: 5 }, tags: [['Cerebellum', 'cerebellum']], holds: (r, p) => p.nervous === true && +r.n > 20 },
      ] },
      { lab: 'clocks', set: { view: 'light', b: 0 }, here: 'For whoever moves, “at the same time” means something else.', over: 'So there is a true now, and only you are late? Einstein looked into this in 1905.', shots: [
        { title: 'Two clocks agree', say: 'Two clocks made of light. The flash goes up and down, tick and tock. As long as both stand side by side, they agree about everything, also about what happens at the same moment.', reset: true, cam: { turn: 0.8 }, show: ['n1', 'n2'], holds: r => Math.abs(+r.g - 1) < 1e-9 },
        { title: 'No common now', say: 'Now one flies past at 60 percent of the speed of light. It ticks more slowly, by a factor of {g:3}. And both disagree about what is “at the same time”. A now that holds for the whole universe does not exist.', set: { b: 0.6 }, reset: true, cam: { az: 8, el: 14, dist: 1.05 }, show: ['g'], holds: r => Math.abs(+r.g - 1.25) < 1e-6 },
      ] },
    ],
    yours: { text: 'How fast must the clock fly so that its seconds last twice as long?', keys: ['b'] },
    deep: `Hermann von Helmholtz measured the speed of a nerve impulse for the first time in 1850, on a frog. Many had believed until then that thought was as quick as light. It was about 30 metres per second.

The delays add up. In sprinting, whoever leaves the block less than a tenth of a second after the shot is therefore disqualified. The rule assumes that nobody can react that quickly. Measurements show that some people can.

If a light is switched on and off beside a moving dot, the dot seems to be a little ahead of it. This illusion shows that the brain does not simply pass on what comes in. Whether it really looks ahead or corrects the picture afterwards is still being argued about.

Einstein’s thought is of another kind. Here nothing has to do with delays in the head or on the way, these have already been taken off. Two observers who move past each other at speed $v$ find a difference of

$$\\Delta t = \\frac{v\\,x}{c^2}$$

for events at the distance $x$. If two people on the street walk past each other, it makes no difference on Earth. But for the Andromeda galaxy, 2.5 million light-years away, their “now” differs by several days.

For everything that can influence each other, all agree about the order. Cause and effect never get mixed up.`,
    ask: { q: 'You touch your nose and your toe together. What is one idea why you feel both at the same time?', a: ['Both nerves are equally long', 'The brain waits for the slower message', 'The nerve from the toe is faster'], right: 1, why: 'The message from the toe arrives several hundredths of a second later. The brain seems to put together a common moment. How exactly it does so is still being studied.' },
    src: ['sr', 'helmholtz', 'nijhawan', 'thorpe', 'sprint', 'body'],
    sums: [['about one metre per second', 'body'], ['about a tenth of', 'thorpe'], ['1905', 'sr'], ['60 percent', 60], ['1850', 'helmholtz'], ['about 30 metres', 'helmholtz'], ['less than a tenth', 'sprint'], ['2.5 million', 2.5e6], ['several hundredths', 1.6 / 33.7]],
    also: ['fast-nerves', 'brain-taken-apart', 'clock-of-light'],
  },
  {
    id: 'medicine-finds-place', theme: 'life', title: 'How a medicine finds its place', level: 2,
    line: 'A tablet does not know where it hurts. It gets there by pure chance and stays because it fits.',
    thread: 'Nobody steers it. Bump into everything, stick to one thing: that is all.',
    acts: [
      { lab: 'molecule', set: { smiles: 'CC(=O)Oc1ccccc1C(=O)O', style: 'ball', h: true, labels: false, spin: false }, here: 'So small is what is supposed to help you.', shots: [
        { title: 'Twenty-one atoms', say: 'Aspirin, {n} atoms. It has no eyes, no motor and no goal. One tablet holds far more of these molecules than seconds have passed since the Big Bang. You swallow them, and the blood carries them everywhere, also to where nothing hurts.', cam: { az: 10, el: 25, dist: 1, turn: 6 }, show: ['formula', 'n'], holds: r => +r.n === 21 },
        { title: 'What others see', say: 'This is what another molecule notices of it: its outline, and where it is charged a little. No name, no effect. Only shape and charge. A medicine is a shape.', set: { style: 'surface' }, cam: { az: 60, el: 20, dist: 0.95, turn: 6 }, show: ['tpsa', 'mw'], holds: r => Math.abs(parseFloat(String(r.mw)) - 180.2) < 0.2 },
      ] },
      { lab: 'gas', set: { gas: 'ar', n: 700, T: 310, x: 0.8, iso: true, start: 'equil' }, here: 'Trying everything, billions of times a second.', over: 'How does a shape without a goal find the right place?', shots: [
        { title: 'Trying everything', say: 'Like this. At body temperature everything is in constant motion. {c} collisions so far, in this tiny box alone. In water it is denser still. The molecule bumps into everything there is, in every position.', reset: true, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['c', 'T'], holds: r => +r.c > 100 },
        { title: 'Most is for nothing', say: 'Nearly always it bounces off or slips away again. But chance has a lot of time. A small molecule crosses a whole cell in less than a second. And there are a great many of them.', cam: { az: 50, el: 12, dist: 0.7, turn: 3 }, show: ['v', 'c'], holds: r => +r.c > 500 },
      ] },
      { lab: 'protein', set: { id: '6lu7', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'In this groove sits a molecule that fits.', over: 'And then it meets the one place into which it fits.', shots: [
        { title: 'It fits', say: 'A pair of scissors that the coronavirus needs to make copies of itself. In its groove sits a substance made to measure. Here it does not slip away. Many weak forces hold it, and one firm bond.', cam: { at: 'PJE', az: 20, el: 12, dist: 2.2, turn: 5 }, show: ['what', 'aa'], tags: [['The substance', 'PJE']], holds: r => String(r.id).toLowerCase() === '6lu7' && +r.aa > 280 },
        { title: 'The scissors are jammed', say: 'With the groove occupied, the scissors can no longer cut. A few weeks after the virus was known, this structure was there for all to see. In less than two years a tablet had come out of such knowledge.', set: { style: 'surface' }, cam: { at: 'PJE', az: -30, el: 20, dist: 3, turn: 5 }, show: ['res'], holds: r => String(r.id).toLowerCase() === '6lu7' },
      ] },
    ],
    yours: { text: 'Turn the scissors and look into the groove. What would a molecule have to look like to fill it better?', keys: ['style', 'color'] },
    deep: `How well something fits is measured by the concentration at which half of the places are taken. If it is called $K$, then at the concentration $c$ the share of occupied places is

$$\\theta = \\frac{c}{c + K}$$

Good medicines manage with a few billionths of a mole per litre. The better it fits, the less you need, and the less gets lost in wrong places. Side effects often come from the fact that a similar groove exists elsewhere, too.

In 1894 Emil Fischer compared this with lock and key. Today we know that both give way a little, more like a hand and a glove.

The number of small molecules that could serve as medicines is estimated at $10^{60}$. No one can try them all. That is why they are first tested in the computer, then in the test tube, then in animals and finally in people. Of ten candidates that reach people, about nine fail.

Aspirin does not only sit down. It gives away a piece of itself and in this way blocks its target for good. A blood platelet has no means to replace the blocked part, so the effect lasts for its whole life of about ten days.

This film shows how binding works. That something fits in a picture says nothing about whether it is safe or helps.`,
    ask: { q: 'How does a medicine get from the blood to its target?', a: ['It is attracted from afar', 'By chance, through countless collisions', 'The nerves guide it'], right: 1, why: 'The forces between molecules reach only as far as a molecule is long. Until then only chance movement is at work.' },
    src: ['jin', 'owen', 'fischer', 'bohacek', 'wong', 'vane', 'numbers'],
    sums: [['Twenty-one', 21], ['billions of times a', 'numbers'], ['less than a second', 'numbers'], ['less than two years', 'owen'], ['a few billionths', 'owen'], ['1894', 'fischer'], ['10⁶⁰', 'bohacek'], ['Of ten', 'wong'], ['about nine', 'wong'], ['about ten days', 'vane']],
    also: ['caffeine-shape', 'what-is-pressure', 'potassium-gate'],
  },
  {
    id: 'chance-and-the-few', theme: 'life', title: 'What chance does to the few', level: 2,
    line: 'In a large crowd chance evens out. In a small one it makes history.',
    thread: 'The smaller the number, the more the single case counts. That holds for atoms, for genes and for families.',
    acts: [
      { lab: 'gas', set: { gas: 'he', n: 50, T: 300, x: 1, iso: true, start: 'equil' }, here: 'With fifty atoms the pressure jumps, with trillions it is steady.', shots: [
        { title: 'Fifty atoms', say: 'Fifty atoms in a box. Now three hit the wall at once, now none for a while. The pressure jumps about wildly. If the air in your ear were made of so few, you would hear a constant crackling.', reset: true, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['P', 'Pi'], chart: 'p', holds: (r, p) => +p.n === 50 },
        { title: 'Many atoms', say: 'With more than a thousand it is already much calmer. In a thimble of air there are unimaginably many. Then the pressure is as steady as if chance did not exist. It is still there, but nobody notices.', set: { n: 1200 }, reset: true, skip: 1, cam: { az: 30, el: 12, dist: 0.95, turn: 3 }, show: ['P', 'Pi'], chart: 'p', holds: (r, p) => +p.n === 1200 },
      ] },
      { lab: 'evolve', set: { land: 'flat', n: 40, s: 0, mu: 0.01, x0: 0, y0: 0, kin: 'line' }, here: 'Nobody is better, and still only one family is left in the end.', over: 'In living things, too, the number counts. Here are forty, each with a family colour of its own.', shots: [
        { title: 'Nobody is better', say: 'Nobody here has an advantage. Some have three children by chance, others none. {lines} families are still left. With every generation some disappear, and none of them ever comes back.', reset: true, speed: 0.12, cam: { at: 'Average individual', az: -25, el: 40, dist: 0.7, turn: 2 }, show: ['lines', 'gen'], holds: r => +r.lines >= 1 && +r.lines < 40 },
        { title: 'One is left', say: 'In the end all descend from a single one. It was not the best, it was just lucky. With forty this takes about 80 generations on average, with four thousand it would take thousands.', skip: 25, cam: { at: 'Average individual', az: 20, el: 34, dist: 0.7, turn: 2 }, show: ['lines', 'gen'], holds: r => +r.lines === 1 },
      ] },
      { lab: 'dna', set: { twist: 1, T: 37, read: false, letters: true, back: true }, here: 'Most changes in your whole genetic text are neither good nor bad.', over: 'This really happened. In about 1775 a typhoon struck the Pacific atoll of Pingelap.', shots: [
        { title: 'Twenty survivors', say: 'About twenty people survived. One of them, it is told, carried a rare gene without knowing it: whoever has it twice sees no colours at all. Today about one in fifteen people there does, elsewhere one in thirty thousand.', cam: { az: 10, el: 12, dist: 1, turn: 2 }, show: ['n'], holds: r => +r.n === 162 },
        { title: 'A clock out of chance', say: 'Most changes in your whole genetic text are neither good nor bad. They pile up, evenly over long times. So you can tell from the differences how long ago two kinds of animals went separate ways. Chance has become a clock.', cam: { az: 0, el: 8, dist: 0.5, turn: 3 }, show: ['gc'], holds: r => +r.n === 162 },
      ] },
    ],
    yours: { text: 'Change the number of individuals. How many generations does it take until only one family is left?', keys: ['n', 's', 'mu'] },
    deep: `With $N$ independent events the typical deviation is $\\sqrt N$, and compared with the whole

$$\\frac{\\sqrt N}{N} = \\frac{1}{\\sqrt N}$$

With 100 this is 10 percent, with a million one thousandth.

The mathematics of family lines goes back to Sewall Wright and Ronald Fisher, around 1930. In a population of constant size $N$, in which each has one parent, it takes on average about $2N$ generations until all go back to one ancestor.

This holds for people as well. Follow only the mothers back, mother, grandmother, great-grandmother, and you reach a woman from whom all living people descend in this line. She lived in Africa, probably between 100,000 and 200,000 years ago. She was not the only woman of her time and not the first. The others also have descendants today, only not in an unbroken line of daughters.

Motoo Kimura claimed in 1968 that most changes in the genes are spread by chance and not by selection. That was much disputed. Today it is the starting point: only when something deviates from chance does one look for selection.

For animals of which few are left this is a practical danger. Cheetahs are so similar to each other that they usually accept skin transplanted from another. Even if they become more numerous again, the lost variety does not come back quickly.`,
    ask: { q: 'In which population does chance change more?', a: ['In a small one', 'In a large one', 'In both alike'], right: 0, why: 'In a small group a single birth or death counts for much. In a large one these accidents even out.' },
    src: ['sundin', 'kimura', 'poznik', 'cheetah', 'numbers', 'wright'],
    sums: [['fifty atoms', 50], ['trillions', 'numbers'], ['Fifty atoms in', 50], ['Fifty atoms', 50], ['three hit', 3], ['more than a thousand', 1200], ['forty, each', 40], ['three children', 3], ['forty this', 40], ['about 80', 2 * 40], ['four thousand', 4000], ['take thousands', 2 * 4000], ['1775', 'sundin'], ['Twenty survivors', 'sundin'], ['About twenty', 'sundin'], ['one in fifteen', 'sundin'], ['one in thirty thousand', 'sundin'], ['With 100', 100], ['10 percent', 10], ['a million one', 1e6], ['one thousandth', 1e-3], ['1930', 'wright'], ['100,000', 'poznik'], ['200,000', 'poznik'], ['1968', 'kimura']],
    also: ['selection-climbs', 'what-is-pressure', 'gene-to-protein'],
  },
  {
    id: 'voltage-of-life', theme: 'life', title: 'The voltage of life', level: 2,
    line: 'Every one of your cells is a battery. Across its skin the field is stronger than in a thunderstorm.',
    thread: 'Life means keeping up a difference. When it evens out, it is over.',
    acts: [
      { lab: 'charges', set: { set: 'plates', q: 1, lines: 14, surf: true, flow: true, test: false, damp: 0.4 }, here: 'Keep charges apart, and you have a store of energy.', shots: [
        { title: 'Keeping apart', say: 'On one side plus, on the other minus. They want to get to each other but cannot. Between them there is a field, and in it energy. The closer together the two sides are, the stronger the field for the same voltage.', reset: true, cam: { az: 14, el: 34, dist: 0.95, turn: 2 }, show: ['E', 'net'], chart: 'v', holds: r => Math.abs(+r.net) < 1e-9 && +r.E > 0 },
        { title: 'Until it sparks', say: 'Air holds about 3 million volts on a metre. Beyond that a spark jumps, as in a thunderstorm. Remember this number. It is quite small compared with what your cells put up with.', cam: { az: 50, el: 20, dist: 0.8, turn: 3 }, show: ['E'], holds: r => +r.E > 0 },
      ] },
      { lab: 'cell', set: { view: 'membrane', cin: 140, cout: 5, temp: 37, open: 60 }, here: 'Seventy thousandths of a volt, across almost nothing.', over: 'Now make the distance as small as you can. Five millionths of a millimetre.', shots: [
        { title: 'A skin of fat', say: 'The skin of one of your cells. Inside there is much potassium, outside little. Some leaks out and takes its plus charge along. Then the inside is negative and pulls it back. At {nernst:2} millivolts both are equal.', cam: { az: 25, el: 14, dist: 0.95, turn: 3 }, show: ['nernst', 'ratio'], tags: [['Outside', 'Outside the cell'], ['Inside', 'Inside the cell']], holds: r => +r.nernst < -85 && +r.nernst > -93 },
        { title: 'More than lightning', say: 'About 70 thousandths of a volt is not much. But the skin is so thin that this makes 14 million volts on a metre, several times as much as in a thunderstorm. In your nerve cells, at this moment.', cam: { at: 'Potassium channel', az: 80, el: 6, dist: 0.6, turn: 3 }, show: ['nernst', 'net'], holds: r => +r.nernst < -85 && +r.nernst > -93 },
      ] },
      { lab: 'nerve', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 100, every: 14 }, here: 'A nerve lets the voltage collapse, on purpose.', over: 'And what is all this for? Whoever has a voltage can also let it collapse.', shots: [
        { title: 'Letting it collapse', say: 'A nerve opens gates for sodium. In less than a thousandth of a second the voltage tips over from minus to plus, up to {peak}. Then other gates bring it back. That is all a thought consists of, very many times.', reset: true, skip: 1.2, speed: 0.22, cam: { az: -14, el: 12, dist: 0.66, turn: 2 }, show: ['V1', 'peak'], chart: 'v', holds: r => parseFloat(String(r.peak)) > 20 },
        { title: 'Recharging', say: 'Afterwards pumps carry the salt back. They never stop, and in the brain they use about half of all the energy. So you eat a good part of your breakfast only to keep your batteries charged.', reset: true, skip: 0.4, speed: 0.36, cam: { az: 0, el: 20, dist: 0.85, turn: 1.5 }, show: ['v', 'V1'], chart: 'x', holds: r => parseFloat(String(r.v)) > 17 && parseFloat(String(r.v)) < 21 },
      ] },
    ],
    yours: { text: 'Take away the sodium outside. What becomes of the impulse?', keys: ['na', 'k', 'push'] },
    deep: `The voltage at which the outflow and the pull back are equal was given by Walther Nernst in 1889:

$$V = \\frac{k_B T}{e} \\ln\\frac{c_{\\text{outside}}}{c_{\\text{inside}}}$$

With 5 outside and 140 inside at 37 degrees this gives about −89 thousandths of a volt. A real nerve cell is at about −70, because a little sodium also leaks in.

How many charges does it take? Very few. For a cell 20 thousandths of a millimetre across some five million ions are enough. That is only a tiny part of its potassium, 0.0016 percent. So the voltage can change quickly without the cell being emptied.

Luigi Galvani saw in the 1780s that the leg of a dead frog twitched when he touched it with two metals. He believed in animal electricity. Alessandro Volta contradicted him, the electricity came from the metals, and to prove it he built the first battery in 1800. Both were right in part.

The electric eel, which is not a real eel but closer to the catfish, stacks thousands of flat cells one behind the other like batteries in a torch. A species described in 2019 reaches 860 volts.

When a cell dies, the pumps stop, the differences even out and the voltage goes to zero. One could almost say: to be alive is not to be in balance.`,
    ask: { q: 'Why is the field in the skin of a cell so strong, although the voltage is small?', a: ['Because the skin is so thin', 'Because the cell is so large', 'Because blood conducts well'], right: 0, why: 'The field is the voltage divided by the distance. Over five millionths of a millimetre even a small voltage makes a huge field.' },
    src: ['bio', 'hh', 'nernst', 'eel', 'attwell', 'galvani', 'phys2'],
    sums: [['about 3 million', 'phys2'], ['Seventy thousandths', 0.07], ['Five millionths', 5e-6], ['About 70 thousandths', 0.07], ['14 million', 0.07 / 5e-9], ['less than a thousandth', 'hh'], ['about half of all', 'attwell'], ['1889', 'nernst'], ['140 inside', 140], ['37 degrees', 37], ['89 thousandths', -((K.kB * 310.15) / K.e) * Math.log(5 / 140)], ['about −70', 'bio'], ['20 thousandths', 0.02], ['some five million', (4 * Math.PI * (10e-6) ** 2 * 0.01 * 0.07) / K.e], ['0.0016 percent', (100 * (4 * Math.PI * (10e-6) ** 2 * 0.01 * 0.07)) / K.e / (4.19e-15 * 1e3 * 0.14 * K.NA)], ['1780s', 'galvani'], ['1800', 'galvani'], ['thousands of flat', 'eel'], ['2019', 'eel'], ['860', 'eel'], ['five millionths', 5e-6]],
    also: ['cell-battery', 'nerve-fires', 'read-electric-field'],
  },
] satisfies Connection[] as Connection[]
