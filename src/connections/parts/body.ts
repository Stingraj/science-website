import * as K from '../constants'
import type { Connection } from '../types'
const bare = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
export default [
  {
    id: 'where-a-breath-goes', theme: 'body', title: 'Where a breath goes', level: 1,
    line: 'Follow the air from the room into a single cell. Most of the way it is carried. Only the last bit it wanders by itself.',
    thread: 'Gas spreads from where there is much of it to where there is little. Your whole body is built around this.',
    acts: [
      { lab: 'gas', set: { gas: 'ar', n: 500, T: 300, x: 1, iso: false, start: 'corner' }, here: 'Atoms spread out by themselves, without being pulled.', shots: [
        { title: 'Let go', say: 'A gas is let out of one half of a box. Nothing pulls the atoms, they only fly on and bump into each other. Wait a moment, and they fill the whole box.', reset: true, speed: 0.25, cam: { az: 14, el: 20, dist: 1, turn: 2 }, show: ['v', 'c'], holds: r => +r.v > 300 && +r.c < 3000 },
        { title: 'Evenly spread', say: 'When a gas spreads like this among other molecules, it is called diffusion. It costs no strength and never gets tired. Over tiny distances it is very fast, over long ones hopelessly slow. Your body has to live with both.', skip: 6, cam: { az: 40, el: 16, dist: 0.95, turn: 2 }, show: ['c'], holds: r => +r.c > 300 },
      ] },
      { lab: 'anatomy', set: { ...bare, respiratory: true, cardiovascular: true }, here: 'Lungs and heart shorten the long way.', over: 'Through the water in your body, wandering over a metre would take years. So you have a pump and pipes.', shots: [
        { title: 'Half a litre', say: 'You draw in about half a litre of air. It runs down the windpipe and through some twenty branchings into hundreds of millions of tiny bubbles. Only the last bit, a thousandth of a millimetre, is left to diffusion.', cam: { at: 'trachea', az: 15, el: 6, dist: 3, turn: 5 }, tags: [['Windpipe', 'trachea']], holds: (r, p) => p.respiratory === true && +r.n > 60 },
        { title: 'Once around', say: 'The heart takes over. The blood comes from the lungs, runs through this great arch and reaches every corner of the body. One round takes about a minute when you rest.', cam: { at: 'arch of aorta', az: 40, el: 16, dist: 3, turn: 4 }, tags: [['Arch of the great artery', 'arch of aorta']], holds: r => +r.cardiovascular === 60 },
      ] },
      { lab: 'protein', set: { id: '4hhb', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'Haemoglobin loads oxygen where there is much and lets it go where there is little.', over: 'Blood is mostly water, and water holds little oxygen. It needs a carrier.', shots: [
        { title: 'The carrier', say: 'Haemoglobin, {ch} chains folded together. Each holds one iron atom in a flat ring, and each iron atom can carry one oxygen molecule. In the lungs there is plenty, so all places fill up.', cam: { at: 'HEM', az: 20, el: 10, dist: 2.2, turn: 5 }, show: ['ch', 'aa'], tags: [['Iron in its ring', 'HEM']], holds: r => +r.ch === 4 },
      ] },
      { lab: 'cell', set: { view: 'cell', focus: 'mitochondria', cut: true, skeleton: false, names: true, size: 20 }, here: 'The last stretch is diffusion again, and very quick.', over: 'In your muscles oxygen is scarce. There the carrier lets go, and the wandering begins again.', shots: [
        { title: 'Arrived', say: 'The oxygen slips through the skin of the cell and reaches the centre in {to2}. In these small bodies it takes up electrons from your food and becomes water. That is what you breathe for.', cam: { at: 'Mitochondria', az: 70, el: 20, dist: 0.5, turn: 5 }, show: ['to2'], holds: r => +r.to2raw < 0.02 },
      ] },
    ],
    yours: { text: 'Make the cell larger. From what size does oxygen need more than a second to reach the centre?', keys: ['size'] },
    deep: `The time that diffusion takes grows with the square of the way. For a molecule like oxygen in water it is roughly

$$t \\approx \\frac{x^2}{6D}$$

with $D$ about 2 thousandths of a square millimetre per second. For the radius of a cell this gives about 8 thousandths of a second. For a metre it gives years. This is the reason why small animals can live without blood, and why nothing the size of a hand can.

So the body is built in turns. Where the way is long, something flows: air in the windpipe, blood in the vessels. Where the way is short, everything is left to chance. Hardly any cell of your body is much more than a tenth of a millimetre away from the next fine blood vessel.

Haemoglobin is cleverer than a simple bag. If one of its four places is taken, the other three hold oxygen more firmly, and if one lets go, the others let go more easily. So it loads almost completely in the lungs and still gives off a good part in the muscles.

In our gas laboratory you see argon, a simple noble gas. Oxygen moves in much the same way, only slightly faster.`,
    ask: { q: 'Why does a large animal need a heart?', a: ['Because diffusion is far too slow over long distances', 'Because blood is heavier than air', 'Because oxygen has to be warmed'], right: 0, why: 'The time grows with the square of the distance. What takes less than a hundredth of a second inside a cell would take years over a metre.' },
    src: ['body', 'numbers', 'fermi', 'bio'],
    sums: [['about half a litre', 'body'], ['some twenty branchings', 'body'], ['hundreds of millions', 'body'], ['a thousandth of a millimetre', 'body'], ['about a minute', 'body'], ['about 2 thousandths', 'numbers'], ['about 8 thousandths of a second', 0.01 ** 2 / (6 * 2e-3)], ['a tenth of a millimetre', 'numbers'], ['less than a hundredth of a second', 0.01 ** 2 / (6 * 2e-3)]],
    also: ['past-looks-different', 'round-the-circulation', 'blood-carries-oxygen'],
  },
  {
    id: 'sound-to-signal', theme: 'body', title: 'How a sound becomes a signal', level: 1,
    line: 'Air trembles, a skin swings, a nerve fires. On the way to your head a sound changes its form several times.',
    thread: 'The ear takes a sound apart into its tones, and nerves can only say yes or no.',
    acts: [
      { lab: 'drum', set: { kind: 'string', how: 'hit', at: 0.2, m: 0, n: 1, f0: 110, sand: false, slow: 100, fade: false }, here: 'One sound is many swings at once.', shots: [
        { title: 'A plucked string', say: 'A string is plucked. It swings to and fro {f:3} times each second and pushes the air. What you hear as one note is really {num} swings on top of each other.', reset: true, cam: { az: 10, el: 12, dist: 0.95, turn: 1.5 }, show: ['f', 'num'], holds: r => Math.abs(+r.f - 110) < 0.5 && +r.num > 5 },
        { title: 'A skin in your head', say: 'The air meets your eardrum, a thin skin of almost one centimetre. It swings along like this one, only far less: at the faintest sounds you can hear, by less than the width of an atom.', set: { kind: 'drum', how: 'one' }, reset: true, cam: { az: 24, el: 24, dist: 1, turn: 2 }, holds: (r, p) => p.kind === 'drum' && +r.ratio === 1 },
      ] },
      { lab: 'anatomy', set: { ...bare, skeletal: true }, here: 'The hardest bone protects the finest sense.', over: 'Behind this skin lies the smallest bones of your body, well packed in bone.', shots: [
        { title: 'Inside the hardest bone', say: 'It sits deep inside the temporal bone. Three tiny bones there pass the trembling on to a tube filled with liquid, rolled up like a snail.', cam: { at: 'left temporal bone', az: 75, el: 6, dist: 2.6, turn: 5 }, tags: [['Temporal bone', 'left temporal bone']], holds: r => +r.skeletal === 279 },
        { title: 'A keyboard of hairs', say: 'In the snail every place answers to its own pitch: high notes at the entrance, low ones at the end. Some fifteen thousand cells with fine hairs feel which place is shaking.', cam: { at: 'left temporal bone', az: 110, el: 20, dist: 1.5, turn: 5 }, holds: r => +r.skeletal === 279 },
      ] },
      { lab: 'nerve', set: { fibre: 'wrapped', d: 476, dw: 10, T: 20, na: 100, k: 100, push: 100, every: 6 }, here: 'Loudness and pitch turn into pulses of one size.', over: 'If the hairs bend, a gate opens. From here on there is no sound any more, only electricity.', shots: [
        { title: 'Yes or no', say: 'A nerve fibre. Its impulses are all the same height. So a loud sound is not a bigger pulse. It is more pulses, in more fibres.', reset: true, skip: 1, cam: { az: 20, el: 14, dist: 0.6, turn: 3 }, show: ['peak'], holds: r => +r.peak > 0 },
        { title: 'Which wire, how often', say: 'The brain knows the pitch mainly from which fibre is calling. It never hears anything. It receives a pattern of taps in the dark, and makes music from it.', skip: 3, cam: { az: 0, el: 16, dist: 1, turn: 1.5 }, show: ['v'], chart: 'x', holds: r => parseFloat(String(r.v)) > 20 },
      ] },
    ],
    yours: { text: 'Push the nerve more weakly. From what strength on does it stop answering, and is there anything in between?', keys: ['push', 'every'] },
    deep: `Any sound can be written as a sum of pure tones. Joseph Fourier had this idea for curves of every kind, and the ear does it with a strip of tissue in the snail, the basilar membrane. It is stiff and narrow at one end, soft and wide at the other. Each place swings best at one frequency, like the strings of a harp. Georg von Békésy saw this under the microscope and received the Nobel Prize in 1961.

The range is astonishing. A healthy young ear hears from about 20 to 20,000 swings per second. Between the faintest sound and one that hurts, the energy differs by a factor of a million million.

The three little bones solve a problem of physics. Sound in air would be thrown back almost completely at the surface of a liquid. The bones collect the force of the large eardrum on a small window, and so about twenty times more pressure reaches the liquid.

Hair cells do not grow back in humans. Those which are destroyed by loud noise are lost for ever. The animated nerve here follows equations measured on squid, with the wrapping that human nerves have. The nerve fibres of the ear are thinner.`,
    ask: { q: 'How does a nerve tell the brain that a sound is louder?', a: ['With higher impulses', 'With more impulses, in more fibres', 'With faster impulses along the fibre'], right: 1, why: 'All impulses have the same height. What changes is how many arrive and from how many fibres.' },
    src: ['body', 'bio', 'hh', 'phys1', 'bekesy'],
    sums: [['almost one centimetre', 'body'], ['fifteen thousand', 'body'], ['1961', 'bekesy'], ['about 20 to 20,000', 'body'], ['20,000 swings', 'body'], ['a million million', 'phys1'], ['about twenty times', 'body']],
    also: ['string-sounds', 'nerve-fires', 'fast-nerves'],
  },
  {
    id: 'light-to-sight', theme: 'body', title: 'How light becomes sight', level: 1,
    line: 'Seeing begins when a single molecule changes its shape. It is one of the fastest things that ever happens in you.',
    thread: 'Light can do one thing to a molecule: give it a kick. From that kick everything you see is built.',
    acts: [
      { lab: 'emwave', set: { view: 'wave', lam: 5.5e-7, pol: 0, mag: true }, here: 'Visible light carries just the right portions of energy.', shots: [
        { title: 'Green light', say: 'Light with a wavelength of {len}. It comes in portions, and each carries {eV:3} electronvolts. That is just enough to rearrange a molecule and not enough to tear it apart.', cam: { turn: 1.5 }, show: ['band', 'len', 'eV'], holds: r => +r.eV > 2.2 && +r.eV < 2.3 },
      ] },
      { lab: 'molecule', set: { smiles: 'CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C\\C(=C\\C=O)\\C)/C', style: 'ball', h: false, labels: false, spin: false }, here: 'One kick of light straightens a bent molecule.', over: 'In your eye such a portion meets a molecule that has been waiting for it, bent like a spring.', shots: [
        { title: 'Bent and waiting', say: 'This is retinal, made from vitamin A. It sits in the cells of your eye, inside a protein. Look at the bend in its chain. In the dark it stays like this for centuries.', cam: { az: 0, el: 25, dist: 0.7, turn: 4 }, show: ['formula', 'mw'], holds: r => r.formula === 'C₂₀H₂₈O' },
        { title: 'Straight', say: 'One portion of light, and the chain snaps straight. It is so quick that light itself only gets as far as the width of a hair. The atoms are the same, only the shape has changed. This is the moment of seeing.', set: { smiles: 'CC1=C(C(CCC1)(C)C)/C=C/C(=C/C=C/C(=C/C=O)/C)/C' }, cam: { az: 10, el: 25, dist: 0.75, turn: 4 }, show: ['formula', 'mw'], holds: r => r.formula === 'C₂₀H₂₈O' },
      ] },
      { lab: 'anatomy', set: { ...bare, nervous: true }, here: 'The picture forms at the back of the head.', over: 'The protein around it changes shape too, gates close, a nerve cell notices. Then the way leads right through your head.', shots: [
        { title: 'The long way back', say: 'From each eye a million fibres run along the optic nerve. Here they meet and half of them change sides. So the left half of your brain sees the right half of the world.', cam: { at: 'optic chiasm', az: 15, el: -50, dist: 2.6, turn: 5 }, tags: [['Optic nerve', 'left optic nerve'], ['Crossing', 'optic chiasm']], holds: r => +r.nervous === 97 },
        { title: 'Seen', say: 'They end at a relay in the middle of the brain, and new fibres lead to the very back of the head. Here dots of light become edges and movement. Areas further forward make a face of them.', cam: { at: 'left occipital lobe', az: 130, el: 12, dist: 2.4, turn: 5 }, tags: [['Here you see', 'left occipital lobe']], holds: r => +r.nervous === 97 },
      ] },
    ],
    yours: { text: 'Look at the brain from all sides and pull it apart. Can you follow the way from the optic nerve to the back?', keys: ['explode', 'slice'] },
    deep: `A molecule can only take up light whose portions of energy fit one of its steps. Retinal alone absorbs ultraviolet and violet light. Bound inside the protein its steps move, and the maximum lies in the blue-green, at about 500 nanometres. For colours you have three kinds of cones, all with the same retinal, in slightly different proteins.

The bent form is called 11-cis, the straight one all-trans. In 1991 a group in Berkeley measured with extremely short flashes that the change is over after 200 femtoseconds.

Then an avalanche begins. One straightened molecule sets free hundreds of helpers, and each of them switches many more. In the end more than a million charged particles fewer flow into the cell. That is how a rod cell can respond to a single portion of light. In tests people noticed flashes of which only a handful of portions were actually absorbed in the eye.

Curiously, the cells of the eye are switched on in the dark and off in the light. What they report to the brain is a silence.

Our model of the molecule shows the free molecule in its relaxed form. Inside the protein it is slightly twisted.`,
    ask: { q: 'What does light change in retinal?', a: ['Its atoms', 'Its weight', 'Its shape'], right: 2, why: 'Both forms consist of exactly the same atoms. One bond turns, and the bent chain becomes straight.' },
    src: ['body', 'bio', 'schoenlein', 'hecht', 'baylor', 'chem'],
    sums: [['centuries', 'baylor'], ['a million fibres', 'body'], ['about 500 nanometres', 'bio'], ['1991', 'schoenlein'], ['200 femtoseconds', 'schoenlein'], ['hundreds of helpers', 'bio'], ['more than a million', 'bio']],
    also: ['light-two-fields', 'carrots-orange', 'brain-taken-apart'],
  },
  {
    id: 'heartbeat', theme: 'body', title: 'What makes your heart beat', level: 1,
    line: 'No nerve has to tell your heart to beat. The cells do it by themselves, with salt and tiny doors.',
    thread: 'Uneven salt makes a voltage, a voltage opens doors, and open doors pass the voltage on.',
    acts: [
      { lab: 'cell', set: { view: 'membrane', cin: 140, cout: 5, temp: 37, open: 60 }, here: 'A skin of fat with doors for salt becomes a battery.', shots: [
        { title: 'Salt inside and out', say: 'The skin of a cell. Inside there is {ratio:2} times more potassium than outside. A few doors are open, some of it leaks out, and charge is left behind.', cam: { az: 25, el: 14, dist: 0.95, turn: 3 }, show: ['ratio'], tags: [['Outside', 'Outside the cell'], ['Inside', 'Inside the cell']], holds: r => Math.abs(+r.ratio - 28) < 0.5 },
        { title: 'A battery', say: 'It comes to a stop at about {nernst:2} millivolts. That sounds little. But the skin is so thin that the field in it is several times stronger than the one that makes a spark jump through air.', cam: { at: 'Potassium channel', az: 80, el: 6, dist: 0.6, turn: 3 }, show: ['nernst'], chart: 'nernst', holds: r => +r.nernst < -85 && +r.nernst > -93 },
      ] },
      { lab: 'heartwave', set: { start: 'beat', rate: 75, a: 0.15, height: 0.35, cores: true }, here: 'One cell sets off its neighbours, and a wave runs through the muscle.', over: 'Some heart cells are leaky. Their voltage creeps up by itself until the doors fly open.', shots: [
        { title: 'A wave through muscle', say: 'A sheet of heart muscle. At the edge a cell fires, and each cell sets off the next. The wave runs across, and everything it touches pulls together. {bpm} times a minute.', reset: true, skip: 6, cam: { az: 19, el: 44, dist: 1, turn: 2 }, show: ['bpm', 'tips'], chart: 'ecg', holds: r => +r.tips === 0 && +r.bpm > 60 && +r.bpm < 90 },
        { title: 'Rest is part of it', say: 'Behind the wave the cells are deaf for a moment. So the wave cannot turn back. This short rest gives the heart time to fill, and it keeps the beat in order.', cam: { az: 0, el: 60, dist: 0.8, turn: 2 }, show: ['active'], chart: 'ecg', holds: r => +r.tips === 0 },
      ] },
      { lab: 'anatomy', set: { ...bare, cardiovascular: true }, here: 'The wave squeezes, and a fist of muscle moves litres.', over: 'Roll that sheet up into a hollow fist, and the wave becomes a pump.', shots: [
        { title: 'The pump', say: 'With each beat about seventy millilitres go out. That is five litres a minute, all the blood you have. Over a day it makes about a hundred thousand beats.', cam: { at: 'arch of aorta', az: 30, el: 12, dist: 3.4, turn: 5 }, tags: [['Arch of the great artery', 'arch of aorta']], holds: r => +r.cardiovascular === 60 },
        { title: 'It feeds itself first', say: 'The very first branches of the great artery lead back into the heart. It cannot use the blood inside it, only what flows here. If one of these gets blocked, that is a heart attack.', cam: { at: 'trunk of right coronary artery', az: -10, el: 8, dist: 2, turn: 5 }, tags: [['Vessel of the heart itself', 'trunk of right coronary artery']], holds: r => +r.cardiovascular === 60 },
      ] },
    ],
    yours: { text: 'Look at the vessels, then add the lungs. Where does the blood go that the right half of the heart sends out?', keys: ['respiratory', 'cardiovascular', 'explode'] },
    deep: `The voltage comes from two effects that pull in opposite directions. Potassium wants to spread and leaves the cell. The charge that stays behind pulls it back. Walther Nernst wrote down the balance:

$$V = \\frac{RT}{zF}\\,\\ln\\frac{c_\\text{outside}}{c_\\text{inside}}$$

For the concentrations in your body it gives about minus 89 millivolts. Pumps in the skin of the cell keep the difference going. They use up a good part of the energy you eat.

The beat starts in a small spot in the wall of the right atrium, the sinus node. Its cells have no stable resting voltage. Nerves can make them faster or slower, but they are not needed: a transplanted heart beats although its nerves have been cut.

The wave can go wrong. If it meets a scar or cells that are not ready, it may curl up into a spiral that keeps restarting itself. This is dangerous, and it is what an electric shock can stop, by making all cells fire at the same moment and then rest together.

The sheet here is a simplified model with two equations. It shows waves, rest and spirals correctly in kind, but it is not a model of any real patient’s heart.`,
    ask: { q: 'Why does the wave in the heart not run back at once?', a: ['Because blood pushes it forward', 'Because the cells behind it cannot fire again for a moment', 'Because the brain stops it'], right: 1, why: 'After firing a cell needs a short rest. During this time it cannot be set off again, so the wave can only go forward.' },
    src: ['body', 'bio', 'phys2', 'davidenko'],
    sums: [['about seventy millilitres', 'body'], ['about a hundred thousand', 72 * 1440], ['about minus 89', ((8.314462618 * 310) / 96485.33) * Math.log(140 / 5) * 1e3]],
    also: ['heart-loses-rhythm', 'cell-battery', 'round-the-circulation'],
  },
  {
    id: 'bridge-inside-you', theme: 'body', title: 'A bridge inside you', level: 1,
    line: 'Engineers build bridges from thin bars. Your thigh bone does it too, and it rebuilds itself while you walk.',
    thread: 'Put material only where force runs, and you get something light and strong.',
    acts: [
      { lab: 'bridge', set: { kind: 'pratt', span: 40, h: 6, panels: 8, mat: 'steel', A: 80, load: 40, pos: 0.5, ex: 60, break: true }, here: 'Bars in triangles are only pulled or pressed.', shots: [
        { title: 'Mostly air', say: 'A bridge for a lorry of forty tonnes. It weighs {mass:2} tonnes and is mostly air. The triangles make sure that every bar is only pulled or only pressed, never bent.', cam: { az: 27, el: 15, dist: 0.68, turn: 2 }, show: ['mass', 'sag'], holds: r => +r.broken === 0 && +r.mass > 20 && +r.mass < 45 },
        { title: 'Where the force runs', say: 'The colours show pull and push. There are lines along which the force travels to the ground. Steel anywhere else would be dead weight.', cam: { az: 10, el: 6, dist: 0.52, turn: 2 }, show: ['who', 'F'], holds: r => +r.broken === 0 },
      ] },
      { lab: 'anatomy', set: { ...bare, skeletal: true }, here: 'The thigh bone is a tube with a lattice at its ends.', over: 'In 1866 a bridge engineer and an anatomist noticed that a sawn thigh bone looks like the drawing of a crane.', shots: [
        { title: 'The strongest one', say: 'Your thigh bone. Its shaft is a hollow tube, because in bending only the outside carries. At the top the load comes in from the side, like on the arm of a crane.', cam: { at: 'left femur', az: 30, el: 3, dist: 1.2, turn: 5 }, tags: [['Thigh bone', 'left femur']], holds: r => +r.skeletal === 279 },
        { title: 'A lattice in the bone', say: 'Its round head sits in the hip. Inside there is a sponge of fine struts. They are not random: most of them run along the lines of pull and push. With each step they carry several times your weight.', cam: { at: 'left hip bone', az: 20, el: 4, dist: 1.3, turn: 5 }, holds: r => +r.skeletal === 279 },
      ] },
      { lab: 'cell', set: { view: 'cell', focus: 'rer', cut: true, skeleton: true, names: true, size: 20 }, here: 'Living cells take away what is idle and add where it bends.', over: 'But who drew the plan? Nobody. Bone is alive.', shots: [
        { title: 'Builders and removers', say: 'Some cells dissolve old bone, others lay down new protein and mineral. They respond to small bendings. Where bone is used it grows, where it is idle it goes. Each year some 5 to 10 percent is replaced.', cam: { at: 'Rough endoplasmic reticulum', az: 55, el: 22, dist: 0.5, turn: 4 }, show: ['vol'], holds: (r, p) => p.focus === 'rer' },
        { title: 'Why astronauts train', say: 'Without weight the signal is missing. In space people lose about one percent of the bone in their hips every month if they do not train hard. A bridge would not notice. You do.', set: { focus: 'all' }, cam: { az: 35, el: 28, dist: 1, turn: 4 }, holds: (r, p) => p.focus === 'all' },
      ] },
    ],
    yours: { text: 'Fly through the cell. Can you find where proteins are made and where they are packed?', keys: ['focus', 'cut', 'skeleton'] },
    deep: `A beam that is bent is pulled on one side and pressed on the other. In the middle there is a layer that feels nothing. A solid beam therefore wastes much of its material. Two ways out: move the material to the outside, as in a tube, or replace the inside with bars, as in a truss. Bones use both.

The two men did meet, in Zurich in 1866. Who saw the likeness first is told in different ways. Karl Culmann taught in Zurich how to draw the lines of force in a crane. In 1866 he saw preparations by the anatomist Hermann von Meyer, and the pattern in the top of the thigh bone looked just like his drawings. In 1892 the surgeon Julius Wolff wrote down the rule that bone adapts to its load.

Today we know the picture is a little too simple. The struts do not follow the lines exactly, and genes, hormones and age play a part as well. But the main idea holds: a tennis player’s racket arm has clearly thicker bones than the other one.

Bone is a clever mixture. The mineral alone would be as brittle as a plate, the protein alone as soft as a tendon. Together they are, for their weight, as strong as ordinary steel.`,
    ask: { q: 'Why is the shaft of a thigh bone hollow?', a: ['To save calcium in childhood', 'Because in bending the material near the middle carries hardly anything', 'So that it can float'], right: 1, why: 'When a rod bends, the outside is stretched and pressed. The middle is hardly loaded, so it can be left out almost without loss.' },
    src: ['body', 'skedros', 'phys1', 'iss'],
    sums: [['forty tonnes', 40], ['In 1866 a bridge', 'skedros'], ['several times', 'body'], ['5 to 10 percent', 'body'], ['10 percent', 'body'], ['about one percent', 'iss'], ['Zurich in 1866', 'skedros'], ['In 1866 he', 'skedros'], ['1892', 'skedros']],
    also: ['bridges-of-triangles', 'frame-that-carries-you'],
  },
  {
    id: 'arm-gives-up-strength', theme: 'body', title: 'The arm that gives up strength', level: 1,
    line: 'To hold one kilogram, the muscle in your arm has to pull with the force of almost nine. This is no mistake.',
    thread: 'You can swap strength for speed, or speed for strength. You never get both for free.',
    acts: [
      { lab: 'gears', set: { z1: 16, z2: 32, m: 3, pa: 20, w: 20, bore: 12, rpm: 12, tq: 10, lines: false }, here: 'Half the speed gives twice the strength.', shots: [
        { title: 'Half as fast', say: 'A small wheel turns a large one. With {i} times as many teeth it turns only half as fast. In return it is twice as strong: {t2:3} instead of {p.tq} newton metres.', reset: true, cam: { az: 19, el: 15, dist: 1, turn: 1.5 }, show: ['i', 'n2', 't2'], holds: r => +r.i === 2 && Math.abs(+r.t2 - 20) < 0.01 },
        { title: 'The other way round', say: 'Swap the wheels, and you get speed and lose strength. Nothing is given away. Strength times speed is power, and that stays the same, apart from friction.', set: { z1: 32, z2: 16 }, reset: true, cam: { az: 40, el: 20, dist: 0.8, turn: 2 }, show: ['i', 'n2', 't2'], holds: r => +r.i === 0.5 && Math.abs(+r.t2 - 5) < 0.01 },
      ] },
      { lab: 'anatomy', set: { ...bare, skeletal: true, muscular: true }, here: 'The biceps pulls close to the elbow, so the hand moves fast.', over: 'Your arm has made this swap too. Which side did it choose?', shots: [
        { title: 'A bad place to pull', say: 'The biceps pulls on the forearm about four centimetres from the elbow. The hand is some thirty-five away. So it has to pull almost nine times as hard as the thing in your hand weighs.', cam: { at: 'long head of left biceps brachii', az: 20, el: 6, dist: 1.6, turn: 5 }, tags: [['Biceps', 'long head of left biceps brachii']], holds: r => +r.muscular === 444 },
        { title: 'What you gain', say: 'But if the muscle shortens by one centimetre, the hand moves by almost nine. That is why you can throw. Muscles are strong but can only shorten a little, and slowly. Bones turn it into speed.', set: { muscular: false }, cam: { at: 'left radius', az: 30, el: 6, dist: 1.6, turn: 5 }, tags: [['Pulls here', 'left radius']], holds: r => +r.skeletal === 279 },
      ] },
      { lab: 'robot', set: { mode: 'wave', speed: 0.4, l1: 1.1, l2: 0.95, load: 80, damp: 0.08 }, here: 'A robot chooses strength and pays with speed.', over: 'A robot arm has the same problem. Its builders decided differently.', shots: [
        { title: 'Motors and gears', say: 'An electric motor turns fast but weakly. So in every joint of this arm there is a gear that makes it slower and stronger. The shoulder holds {tq:2} newton metres to carry {p.load} kilograms.', reset: true, skip: 1, cam: { az: 80, el: 14, dist: 0.9, turn: 2 }, show: ['tq'], chart: 'tq', holds: r => +r.tq > 700 },
        { title: 'Two answers', say: 'It holds 80 kilograms at arm’s length all day long, and never throws a ball. Your arm is weaker, but it can hammer, wave and play the piano. Neither is better. It depends on what you need.', cam: { az: 37, el: 19, dist: 1, turn: 2 }, show: ['x'], holds: (r, p) => +p.load === 80 },
      ] },
    ],
    yours: { text: 'Make the arm of the robot longer and watch the torque at the shoulder. What happens with twice the load?', keys: ['l1', 'l2', 'load'] },
    deep: `A lever is balanced when force times distance from the pivot is the same on both sides:

$$F_1 r_1 = F_2 r_2$$

For your forearm the elbow is the pivot. The muscle pulls at $r_1 \\approx 4$ centimetres, the weight at $r_2 \\approx 35$ centimetres. So the muscle needs about 8.8 times the force. And because the elbow has to push back, the joint carries almost as much.

The energy stays fair. The muscle pulls nearly nine times as hard, but over a way that is nearly nine times shorter. Work is force times way, and both sides come out the same.

Most muscles in animals are built like this. Muscle fibres can shorten only by about a third of their length, and they are strongest when they shorten slowly. Tendons that attach close to the joint are the way to get a fast hand or foot. Diggers like moles have their muscles attached further out. They need strength.

In gears the ratio of the teeth does the same as the ratio of the lever arms. In this sense every gear is a lever that never comes to an end.`,
    ask: { q: 'A gear makes a shaft turn three times slower. What happens to its strength, without friction?', a: ['It becomes three times larger', 'It stays the same', 'It becomes three times smaller'], right: 0, why: 'Power is strength times speed and stays the same. A third of the speed gives three times the strength.' },
    src: ['phys1', 'body'],
    sums: [['35 centimetres', 'phys1'], ['4 centimetres', 'phys1'], ['80 kilograms', 80], ['the force of almost nine', 35 / 4], ['four centimetres', 'phys1'], ['some thirty-five', 'phys1'], ['almost nine times as hard as', 35 / 4], ['almost nine. That', 35 / 4], ['about 8.8 times', 35 / 4], ['nearly nine times as hard', 35 / 4], ['nearly nine times shorter', 35 / 4], ['about a third', 'body']],
    also: ['speed-for-strength', 'robot-finds-elbow'],
  },
  {
    id: 'you-are-glowing', theme: 'body', title: 'You are glowing now', level: 1,
    line: 'Everything warm shines, you too. Your eyes just cannot see the colour in which you do it.',
    thread: 'The hotter something is, the shorter the waves it sends out. Between iron and you there is only a difference of degree.',
    acts: [
      { lab: 'glow', set: { view: 'body', T: 1200, old: false }, here: 'Everything shines, and heat decides the colour.', shots: [
        { title: 'Red-hot iron', say: 'Iron at {T:4} kelvin, that is over 900 degrees Celsius. It glows red. But only {vis:1} percent of its light can be seen at all. The rest is heat radiation with longer waves.', cam: { turn: 0.6 }, show: ['T', 'peak', 'vis'], holds: r => +r.peak > 2e3 && +r.vis < 1 },
        { title: 'And now you', say: 'The same law at the temperature of your body. The curve has moved far to the right, out of the visible. It is not zero. You are shining at this moment, day and night.', ramp: { T: [1200, 310] }, cam: { dist: 1.1 }, show: ['T', 'peak'], secs: 12, holds: r => +r.peak > 9e3 && +r.peak < 9.6e3 },
      ] },
      { lab: 'emwave', set: { view: 'wave', lam: 9.35e-6, pol: 0, mag: true }, here: 'Your light has waves 17 times longer than green light.', over: 'What kind of light is this? Let us look at a single wave of it.', shots: [
        { title: 'Your own light', say: 'One wave of it is about a hundredth of a millimetre long, {len}. We call it {band}. It is the same thing as light, only stretched, and it moves just as fast.', cam: { turn: 1.5 }, show: ['band', 'len', 'eV'], holds: r => /infrared/i.test(String(r.band)) },
        { title: 'Too weak for an eye', say: 'Each portion carries only {eV:2} electronvolts, too little to switch a molecule in the eye. That is lucky: an eye at body temperature would see mostly its own glow.', cam: { az: 20, el: 20, dist: 0.95 }, show: ['eV'], holds: r => Math.abs(+r.eV - 0.1326) < 0.002 },
      ] },
      { lab: 'anatomy', set: { ...bare, skin: true }, here: 'Your skin gives off more than an old light bulb.', over: 'A camera for this light can see you in complete darkness.', shots: [
        { title: 'About nine hundred watts', say: 'Your skin sends out about 900 watts. Do not worry: the walls around you shine back almost as much. In a room at 20 degrees, about 140 watts remain if you wear nothing.', cam: { az: 20, el: 4, dist: 1, turn: 5 }, holds: (r, p) => p.skin === true },
        { title: 'Why clothes help', say: 'That is more than you win from food while you sit still. So you shiver, or put something on. And this is why you feel cold beside a cold window even if the air is warm.', set: { cardiovascular: true, ghost: true }, cam: { az: -20, el: 6, dist: 1, turn: 5 }, holds: (r, p) => p.skin === true && p.cardiovascular === true },
      ] },
    ],
    yours: { text: 'Look under the skin. Which vessels lie close to the surface and can give off heat?', keys: ['skin', 'ghost', 'cardiovascular'] },
    deep: `Two short laws are enough. The wavelength at which a body shines most depends only on its temperature, and the total power grows with the fourth power:

$$\\lambda_\\text{max} = \\frac{2.898\\ \\text{mm K}}{T}, \\qquad P = \\sigma A T^4$$

For a body at 310 kelvin the first gives 9.3 thousandths of a millimetre. For skin at about 33 degrees Celsius and 1.8 square metres, the second gives about 900 watts. Walls at 20 degrees send back about 750. The difference of about 140 watts is what you really lose.

Sitting quietly you turn food into about 100 watts of heat. So without clothes a normal room is a little too cold for you, just as it feels.

Skin of every colour shines the same in this range. At these long waves all human skin is almost perfectly black, no matter how it looks in daylight. Thermometers that are held in front of the forehead make use of this.

Some snakes can sense this light. Pits in their heads feel the warmth of a mouse, with a thin skin that is warmed by it a tiny bit.`,
    ask: { q: 'Why do you not see people glow in the dark?', a: ['Because people only shine when they move', 'Because their light has waves too long for the eye', 'Because the air swallows it'], right: 1, why: 'At body temperature the light is infrared, with waves of about a hundredth of a millimetre. The molecules in the eye do not respond to it.' },
    src: ['planck', 'phys2', 'phys3', 'body', 'pit'],
    sums: [['over 900 degrees', 1200 - 273.15], ['17 times longer', 9.35e-6 / 5.5e-7], ['about a hundredth of a millimetre long', K.wien / 310 * 1e3], ['About nine hundred watts', K.sigma * 1.8 * 306.15 ** 4], ['about 900 watts. Do', K.sigma * 1.8 * 306.15 ** 4], ['at 20 degrees, about', 'body'], ['about 140 watts remain', K.sigma * 1.8 * (306.15 ** 4 - 293.15 ** 4)], ['310 kelvin', 'body'], ['9.3 thousandths of a millimetre', (K.wien / 310) * 1e3], ['about 33 degrees', 'body'], ['1.8 square metres', 'body'], ['about 900 watts. Walls', K.sigma * 1.8 * 306.15 ** 4], ['at 20 degrees send', 'body'], ['about 750', K.sigma * 1.8 * 293.15 ** 4], ['about 140 watts is', K.sigma * 1.8 * (306.15 ** 4 - 293.15 ** 4)], ['about 100 watts', 'body'], ['about a hundredth of a millimetre. The', K.wien / 310 * 1e3]],
    also: ['colour-of-heat', 'light-two-fields'],
  },
  {
    id: 'slightly-radioactive', theme: 'body', title: 'You are slightly radioactive', level: 2,
    line: 'Thousands of atoms fall apart inside you every second. Most of them are older than the Earth, and it is quite normal.',
    thread: 'A single atom gives no warning. But many together keep time better than any clock maker would think.',
    acts: [
      { lab: 'anatomy', set: { ...bare, muscular: true }, here: 'Your muscles hold potassium, and a little of it is radioactive.', shots: [
        { title: 'Potassium', say: 'Your muscles need potassium, or they could not twitch. You carry about 140 grams of it, from bananas, potatoes and beans. And one in about 8,500 of its atoms is not stable.', cam: { az: 20, el: 6, dist: 1, turn: 5 }, holds: r => +r.muscular === 444 },
      ] },
      { lab: 'nuclei', set: { view: 'crowd', kind: 'k40', pace: 0.25 }, here: 'Nobody knows which atom is next, but the half-life is certain.', over: 'Let us look at the nuclei of these few atoms and wait.', shots: [
        { title: 'Which one is next?', say: 'Each dot is a nucleus of potassium-40. Now and then one falls apart. Nobody can say which one is next, not even in principle. An old one is not more tired than a young one.', reset: true, cam: { dist: 1, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: (r, p) => p.kind === 'k40' && +r.left > 0 },
        { title: 'Many are reliable', say: 'And yet the crowd follows a clean curve. After 1.25 billion years half of them are left. In your body this makes about 4,400 decays every second, and carbon adds some 3,000 more.', skip: 6, cam: { dist: 0.95, turn: 2 }, show: ['time', 'left', 'law'], chart: 'n', holds: r => +r.left > 0 && Math.abs(+r.left - +r.law) < 0.15 * Math.max(+r.law, 100) },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 20, f: 0.7, orb: false }, here: 'These atoms were made in heavy stars.', over: 'But who made these atoms? Nothing in nature on Earth can. They have been waiting since before there was an Earth.', shots: [
        { title: 'Made in a star', say: 'A star of {p.m} Suns, close to its end: {st}. In such stars and in their explosions potassium was made, together with most of the heavier atoms in you.', play: false, cam: { az: 30, el: 14, dist: 0.8, turn: 3 }, show: ['st'], holds: r => /supergiant/.test(String(r.st)) && +r.R > 50 },
        { title: 'A gift with a clock', say: 'It was thrown into space, and our Earth formed from such dust. Since then more than nine tenths of the potassium-40 has decayed. It still helps to keep the inside of the Earth warm.', set: { f: 0.79 }, play: false, cam: { az: 50, el: 16, dist: 1, turn: 4 }, show: ['st'], holds: r => /upernova/.test(String(r.st)) },
      ] },
    ],
    yours: { text: 'Take a star of another mass and let its life run. Which ones end with an explosion?', keys: ['m', 'f'] },
    deep: `The number of decays per second follows from the number of atoms and the half-life:

$$A = \\frac{\\ln 2}{T_{1/2}}\\,N$$

140 grams of potassium contain about 250 billion billion atoms of potassium-40. With a half-life of 1.25 billion years that makes about 4,400 decays each second. Carbon-14, which is made in the air by cosmic rays and eaten with every meal, adds roughly 3,000 to 4,000.

Is this dangerous? It gives you about 0.2 to 0.3 thousandths of a sievert a year, about a tenth of what people receive from natural sources altogether. Your cells repair much more damage every day that comes from ordinary chemistry. Life has always lived with it. When the first cells appeared, the potassium around them was several times more radioactive than today.

You cannot raise the amount by eating bananas. Your body keeps its potassium level constant and passes on what is too much.

Most potassium-40 becomes calcium. About one in ten becomes argon, a gas. When lava solidifies, it starts to collect this argon. That is how the age of rocks is measured, and the ages of some of the earliest human ancestors.`,
    ask: { q: 'A nucleus of potassium-40 has survived for four billion years. How likely is it to decay soon?', a: ['More likely than a fresh one', 'Exactly as likely as a fresh one', 'Less likely, because it is tough'], right: 1, why: 'Nuclei do not age. The chance per second is always the same, no matter how long a nucleus has existed.' },
    src: ['nubase', 'body', 'astro', 'unscear', 'hps'],
    sums: [['Thousands of atoms', (Math.LN2 / (1.248e9 * K.year)) * (140 / 39.098) * K.NA * 1.17e-4], ['older than the Earth', 'astro'], ['about 140 grams', 'hps'], ['about 8,500', 1 / 1.17e-4], ['1.25 billion years', 'nubase'], ['about 4,400 decays every', (Math.LN2 / (1.248e9 * K.year)) * (140 / 39.098) * K.NA * 1.17e-4], ['some 3,000 more', 'unscear'], ['more than nine tenths', 1 - 0.5 ** (4.567 / 1.248)], ['140 grams of', 'hps'], ['about 250 billion billion', (140 / 39.098) * K.NA * 1.17e-4], ['1.25 billion years that', 'nubase'], ['about 4,400 decays each', (Math.LN2 / (1.248e9 * K.year)) * (140 / 39.098) * K.NA * 1.17e-4], ['roughly 3,000 to 4,000', 'unscear'], ['4,000', 'unscear'], ['about 0.2 to 0.3 thousandths', 'unscear'], ['0.3 thousandths of a sievert', 'unscear'], ['about a tenth', 'unscear'], ['one in ten', 'nubase'], ['four billion years', 4e9]],
    also: ['uranium-to-lead', 'how-a-star-explodes'],
  },
  {
    id: 'sunlight-harms-dna', theme: 'body', title: 'How sunlight harms DNA', level: 2,
    line: 'Not the warmth of the Sun burns you, but single portions of light that hit too hard.',
    thread: 'First it counts how much energy each single portion has. Only then does it count how many arrive.',
    acts: [
      { lab: 'photo', set: { nm: 650, I: 100, metal: 'Zn', U: 0 }, here: 'Much weak light does nothing, a little hard light does.', shots: [
        { title: 'Bright, but harmless', say: 'Bright red light falls on zinc. {sent} portions so far, and not a single electron is knocked out. Each portion has {E:3} electronvolts. {W:2} would be needed, and they do not add up.', reset: true, skip: 4, cam: { turn: 1 }, show: ['E', 'W', 'freed'], holds: r => +r.freed === 0 && +r.sent > 10 },
        { title: 'Dim, but it works', say: 'Now much weaker light, but ultraviolet. At once electrons come flying. Each portion carries {E:3} electronvolts. Light as hard as this comes from lamps that kill germs. The air holds it back, but a slightly softer part of sunlight gets through.', set: { nm: 254, I: 20 }, reset: true, skip: 5, cam: { az: 20, el: 16, dist: 0.9 }, show: ['E', 'W', 'freed'], holds: r => +r.freed > 0 && +r.E > 4.8 },
      ] },
      { lab: 'dna', set: { seq: 'GCATTGCATTAGCATTGCCATTAGCTTACG', twist: 1, T: 37, read: false, letters: true, back: true }, here: 'Two neighbours of the letter T can be welded together.', over: 'Some ultraviolet light gets through the air. In your skin it meets this.', shots: [
        { title: 'Two T side by side', say: 'Your DNA, {n} pairs of it. Where two letters T stand side by side, a portion of ultraviolet light can weld them together. The ladder gets a kink, and there it can no longer be read properly.', cam: { az: 15, el: 12, dist: 0.7, turn: 3 }, show: ['n'], holds: r => /^30/.test(String(r.n)) },
        { title: 'Cut out and mended', say: 'Your cells know this. Proteins feel the kink, cut out the piece and copy the missing letters from the other strand. That is one advantage of having two. Usually it goes well.', cam: { az: 0, el: 8, dist: 0.4, turn: 3 }, show: ['gc'], holds: r => /^30/.test(String(r.n)) },
      ] },
      { lab: 'cell', set: { view: 'cell', focus: 'nucleus', cut: true, skeleton: false, names: true, size: 20 }, here: 'A cell can mend itself, give up, or go wrong.', over: 'And if too much is broken at once?', shots: [
        { title: 'Better dead than wrong', say: 'Then the cell stops, and if repair fails it ends its own life. Sunburn is partly just that: countless cells that give up so that no wrong one is left. The skin later peels.', cam: { at: 'Nucleus', az: 25, el: 20, dist: 0.6, turn: 4 }, tags: [['Here lies the DNA', 'Nucleus']], holds: (r, p) => p.focus === 'nucleus' },
        { title: 'What helps', say: 'Skin that gets brown puts a dark dye like an umbrella above the nucleus. Sun cream does the same from outside. Shade at midday is simpler still. A mistake that is not found can grow into cancer years later.', set: { focus: 'all' }, cam: { az: 45, el: 26, dist: 0.95, turn: 4 }, holds: (r, p) => p.focus === 'all' },
      ] },
    ],
    yours: { text: 'Look around in the cell. How large is the nucleus compared with the rest?', keys: ['focus', 'cut', 'size'] },
    deep: `The energy of one portion of light is $E = hc/\\lambda$. Red light at 650 nanometres has 1.9 electronvolts, ultraviolet at 300 nanometres 4.1. To set off a chemical reaction in one of the letters of DNA, a portion must be taken up by it, and the letters take up practically nothing above about 320 nanometres. So there is a threshold, just as for the metal.

The ozone in the air swallows almost everything below about 290 nanometres. The narrow strip in between is called UV-B. It makes up only a small part of the sunlight, but it causes most sunburns. The longer waves of UV-A go deeper. They weld letters together too, only far more rarely, and they make aggressive oxygen compounds.

People with a rare inherited illness, xeroderma pigmentosum, lack one of the tools that cut out welded letters. Without strict protection they get skin cancer already as children. It shows how much this repair does for everyone else day by day. The Nobel Prize in chemistry in 2015 went to three researchers who discovered such repair tools.

Your body also needs a little UV-B, to make vitamin D. For that, short times are enough. This film explains physics and biology and does not replace medical advice.`,
    ask: { q: 'Why does a hot stove not give you a sunburn?', a: ['Its portions of light carry too little energy each', 'It is too dark', 'Its light does not reach the skin'], right: 0, why: 'A stove shines mainly in the infrared. There can be a great deal of it, but no single portion is strong enough to change DNA.' },
    src: ['photo', 'bio', 'lindahl', 'body', 'uv'],
    sums: [['650 nanometres has 1.9', 'photo'], ['1.9 electronvolts', (K.h * K.c) / 650e-9 / K.e], ['300 nanometres 4.1', 'uv'], ['4.1. To', (K.h * K.c) / 300e-9 / K.e], ['about 320 nanometres', 'uv'], ['about 290 nanometres', 'uv'], ['2015', 'lindahl']],
    also: ['red-light-fails', 'dna-falls-apart'],
  },
  {
    id: 'numbing-shot', theme: 'body', title: 'How a numbing shot works', level: 1,
    line: 'A numbing shot heals nothing and kills nothing. It only keeps a message from being delivered.',
    thread: 'Pain is a report. If the doors in the wire stay shut, the report never leaves.',
    acts: [
      { lab: 'anatomy', set: { ...bare, skeletal: true }, here: 'The nerve of the lower teeth runs through the bone.', shots: [
        { title: 'A wire in the jaw', say: 'The lower jaw. Through a canal in this bone runs a nerve that has a branch for every tooth. When the drill touches something sensitive, it sends its report along here to the brain.', cam: { at: 'mandible', az: 45, el: 4, dist: 2, turn: 5 }, tags: [['Lower jaw', 'mandible']], holds: r => +r.skeletal === 279 },
      ] },
      { lab: 'nerve', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 100, every: 14 }, here: 'A nerve impulse needs its sodium doors.', over: 'How does such a wire work? Not like copper. It has thousands of doors that open one after another.', shots: [
        { title: 'The report', say: 'A push at the left end. Doors for sodium fly open, the voltage jumps to {peak:2} millivolts and opens the next doors. So the pulse runs along the fibre and stays equally strong.', reset: true, skip: 1.2, speed: 0.3, cam: { az: -14, el: 12, dist: 0.7, turn: 2 }, show: ['peak'], chart: 'v', holds: r => +r.peak > 20 },
        { title: 'Doors shut', say: 'Now the shot: only {p.na} percent of the sodium doors still work. The same push, and almost nothing happens. The bump dies out after a short way. The report never gets to the brain.', set: { na: 20 }, reset: true, skip: 3, speed: 0.3, cam: { az: -10, el: 14, dist: 0.8, turn: 2 }, show: ['peak', 'state'], chart: 'x', holds: r => +r.peak < 0 },
      ] },
      { lab: 'molecule', set: { smiles: 'CCN(CC)CC(=O)NC1=C(C=CC=C1C)C', style: 'ball', h: true, labels: false, spin: false }, here: 'Lidocaine likes fat on one side and water on the other.', over: 'And what keeps these doors shut? A small molecule that fits exactly.', shots: [
        { title: 'Lidocaine', say: 'Lidocaine, {n} atoms. The ring on one side likes fat, so it slips through the skin of the nerve. The nitrogen on the other side can take up a charge.', cam: { az: 0, el: 25, dist: 1, turn: 6 }, show: ['formula', 'n', 'mw'], holds: r => r.formula === 'C₁₄H₂₂N₂O' && +r.n === 39 },
        { title: 'A plug from inside', say: 'Once inside it goes into the open door and stays there, like a cork. After a while the blood has carried it away. The doors open again, and your lip starts to tingle.', set: { style: 'space' }, cam: { az: 30, el: 35, dist: 0.95, turn: 6 }, holds: r => r.formula === 'C₁₄H₂₂N₂O' },
      ] },
    ],
    yours: { text: 'Look at the molecule from all sides. Which part likes water, and which part likes fat?', keys: ['style', 'h', 'labels'] },
    deep: `Alan Hodgkin and Andrew Huxley worked out in 1952 how a nerve impulse runs, on giant nerve fibres of squid, about 480 thousandths of a millimetre thick. Doors for sodium open quickly and let charge in. Doors for potassium open a little later and let charge out again. Their equations are the ones that run in this film.

An impulse is a chain reaction, and chain reactions have a threshold. If one stretch of the fibre cannot raise the voltage of the next one far enough, everything stops. It is therefore enough to block most of the sodium doors, not all, and only over a stretch of a few millimetres.

Lidocaine acts best on doors that open often. A nerve that is just sending out a lot of pain is therefore silenced sooner. Thin fibres for pain fall silent before the thick ones for touch and movement. That is why you often still feel pressure at the dentist, but no pain.

The pufferfish poison tetrodotoxin blocks the same doors, but from outside and extremely firmly. It has no use at the dentist. Our model reduces the number of working doors. It does not compute doses, and it is no medical advice.`,
    ask: { q: 'What does a local anaesthetic do?', a: ['It heals the wound', 'It puts the brain to sleep', 'It keeps the nerve from passing on its report'], right: 2, why: 'The brain is awake and the wound is unchanged. Only the doors in the nerve are blocked, so no impulse can run.' },
    src: ['hh', 'body', 'bio', 'lido'],
    sums: [['1952', 'hh'], ['thousands of doors', 'bio'], ['about 480 thousandths of a millimetre', 0.476]],
    also: ['nerve-fires', 'cell-battery'],
  },
] satisfies Connection[] as Connection[]
