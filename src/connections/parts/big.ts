import * as K from '../constants'
import type { Connection } from '../types'
const bare = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
const year = K.year, iss = { r: K.earth.R + 420e3 }
const ahead = (days: number) => ((K.G * K.earth.M * 1.5) / iss.r - (K.G * K.earth.M) / K.earth.R) / K.c ** 2 * days * K.day
export default [
  {
    id: 'first-minutes', theme: 'big', title: 'The first minutes', level: 2,
    line: 'In the first twenty minutes it was decided what the first stars would be made of.',
    thread: 'The universe cooled down, and with each step something froze that had been fluid before.',
    acts: [
      { lab: 'hat', set: { x: 1.3, kick: 'none' }, here: 'At first no known particle had any weight.', shots: [
        { title: 'Nothing weighs anything', say: 'Far less than a billionth of a second after the start. It is so hot that a field we now find everywhere still stands at zero. Electrons and quarks have no mass, they all race about at the speed of light.', reset: true, cam: { turn: 0.8 }, show: ['h', 'mt'], holds: r => +r.h < 1 },
        { title: 'The first frost', say: 'It cools, and the field slips down into the valley. From now on it is {h:4} billion electronvolts strong, in every place. Particles that feel it become heavy. This moment has been worked out from measurements, but never observed.', ramp: { x: [1.3, 0] }, cam: { az: 20, el: 30, dist: 0.95 }, show: ['h', 'rest'], chart: 'cool', secs: 14, holds: r => Math.abs(+r.rest - 246.2) < 0.5 && +r.h > 200 },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'After a few minutes the first nuclei are ready, and then it stops.', over: 'A second later the first particles of your body already exist. But they are still alone.', shots: [
        { title: 'Three minutes', say: 'After about three minutes it is cool enough for protons and neutrons to stay together. Nearly all neutrons end up in helium, held with {he:3} million electronvolts for each particle. It is a rush, because everything is flying apart.', cam: { at: 'Helium-4', az: -30, el: 28, dist: 0.6, turn: 3 }, show: ['he'], chart: 'be', tags: [['Helium', 'Helium-4']], holds: r => +r.he > 7 && +r.he < 7.1 },
        { title: 'Then it stops', say: 'After about twenty minutes it is too cool and too thin. The rest of this map remains empty. No carbon, no iron. A quarter of the mass is helium, nearly all the rest hydrogen. The stars had to do everything else later.', cam: { az: 24, el: 40, dist: 1.15, turn: 3 }, show: ['he', 'fe'], chart: 'be', holds: r => +r.fe > +r.he },
      ] },
      { lab: 'glow', set: { view: 'body', T: 6000, old: false }, here: 'When it had cooled to 3,000 kelvin, light was free.', over: 'For 380,000 years the universe then glowed like the inside of a star, and no light could get through.', shots: [
        { title: 'It becomes clear', say: 'At about 3,000 kelvin electrons and nuclei join to form atoms. Suddenly the light no longer gets stuck, and the fog clears. This light has been on its way ever since, in all directions.', ramp: { T: [6000, 3000] }, cam: { az: -8, el: 8, dist: 1, turn: 0.6 }, show: ['T', 'peak'], secs: 13, holds: r => Math.abs(+r.peak - 966) < 3 },
        { title: 'We still see it', say: 'We still receive it today. Space has grown about 1,100 times since then, and with it every wave. Glowing orange has become microwaves, at 2.7 degrees above absolute zero. They come from everywhere.', cam: { at: 'Curve', dist: 1.5 }, show: ['peak', 'T'], holds: r => Math.abs(+r.peak - 966) < 3 },
      ] },
    ],
    yours: { text: 'Set the temperature back to that of the Sun. How long after the start was the whole universe about as hot as its surface?', keys: ['T'] },
    deep: `In the first minutes temperature and time belong together by a simple rule of thumb:

$$T \\approx \\frac{10^{10}\\ \\text{K}}{\\sqrt{t}}$$

with the time $t$ in seconds. After one second it was about ten billion degrees, after 100 seconds a billion.

Why a quarter helium? When the nuclei formed there was about one neutron for every seven protons. Two neutrons and two protons make helium. Out of 16 particles, 4 therefore end up in helium, a quarter of the mass. Measurements in old, clean clouds of gas give about 24 to 25 percent. For heavy hydrogen, too, calculation and measurement agree well. For lithium they do not: we find only about a third of what is expected. The reason is not yet known.

The light from that time was found in 1965 by Arno Penzias and Robert Wilson, by accident. They first suspected pigeon droppings in their antenna.

What we really know becomes less and less the further back we go. The light from the year 380,000 we see directly. The helium is a trace from the first minutes. For the first millionth of a second we have particle accelerators, but no traces in the sky. And about the very beginning we only have ideas. The “Big Bang” is well supported as a hot, dense early time. Whether there was a first moment, nobody knows.`,
    ask: { q: 'Why did almost no heavier nuclei than helium form in the first minutes?', a: ['There were no protons left', 'It became too cool and too thin too quickly', 'Heavy nuclei did not hold together at that time'], right: 1, why: 'For carbon three nuclei of helium must meet almost at once. In a star there is time for this, in the young universe there was none.' },
    src: ['plancksat', 'penzias', 'bbn', 'pdg', 'fixsen'],
    sums: [['first twenty minutes', 'bbn'], ['less than a billionth', 'pdg'], ['about three minutes', 'bbn'], ['about twenty', 'bbn'], ['A quarter', 0.25], ['380,000 years', 'plancksat'], ['3,000 kelvin, light', 'plancksat'], ['about 3,000', 'plancksat'], ['about 1,100', 'plancksat'], ['2.7 degrees', 'fixsen'], ['about ten billion', 1e10], ['100 seconds', 100], ['a billion', 1e10 / Math.sqrt(100)], ['seven protons', 7], ['Out of 16', 16], ['a quarter of the mass', 4 / 16], ['24 to', 'pdg'], ['25 percent', 'pdg'], ['a third of', 'pdg'], ['1965', 'penzias'], ['year 380,000', 'plancksat'], ['first millionth', 'pdg']],
    also: ['why-mass', 'why-stars-shine', 'universe-grew-a-web'],
  },
  {
    id: 'yesterday', theme: 'big', title: 'Why yesterday does not come back', level: 2,
    line: 'No law forbids a broken cup from jumping back onto the table. Why has nobody ever seen it?',
    thread: 'The past is not forbidden. It is only one possibility among unimaginably many others.',
    acts: [
      { lab: 'heat', set: { mat: 'copper', mat2: 'same', init: 'spot', hot: 200, left: 'ins', right: 'ins', power: 0 }, here: 'Heat spreads. It never gathers again.', shots: [
        { title: 'It spreads', say: 'A hot spot in a plate of copper. It becomes wider and flatter. Everybody would notice at once if you showed the film backwards. Heat gathering in one point by itself: nobody has ever seen that.', reset: true, speed: 0.012, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: r => +r.max < 199 && +r.max > 60 },
        { title: 'Then nothing more', say: 'In the end it is equally warm everywhere, {mean:3} degrees. Nothing is lost, all the energy is still there. But nothing happens any more. From this picture you can no longer tell where the spot was.', skip: 2, speed: 0.5, cam: { az: 50, el: 26, dist: 0.95, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: r => +r.max < 40 },
      ] },
      { lab: 'gas', set: { gas: 'he', n: 500, T: 300, x: 1, iso: false, start: 'corner' }, here: 'Every single collision could just as well run backwards.', over: 'Now look at it from close up, at the level of the atoms.', shots: [
        { title: 'Each hit runs both ways', say: 'All the atoms start in one half. They fly apart. But look at a single collision: played backwards, it would be just as possible. In the laws for atoms there is no direction of time.', reset: true, speed: 0.25, cam: { az: 14, el: 20, dist: 1, turn: 2 }, show: ['c'], holds: r => +r.c >= 0 },
        { title: 'It is only counting', say: 'So why do they not go back? It is only counting. For 500 atoms the chance that all are in the left half is one half, multiplied by itself 500 times. A number with 150 zeros behind the point. Not forbidden, only hopeless.', skip: 3, cam: { az: 40, el: 14, dist: 0.95, turn: 2 }, show: ['c'], holds: r => +r.c > 100 },
      ] },
      { lab: 'cosmos', set: { age: 0.25, grow: false, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'Everything we call time runs down from a very orderly start.', over: 'One question remains. If disorder is so much more likely, why was there ever any order?', shots: [
        { title: 'An unlikely start', say: 'The young universe: matter spread out almost perfectly evenly. For gravity that is the most unlikely order of all, like a pencil standing on its tip. All the later order lives on this one start.', play: false, cam: { az: 32, el: 17, dist: 1, turn: 3 }, show: ['age', 'dense'], holds: r => +r.dense < 3 },
        { title: 'It is still running', say: 'It has been running down ever since. Matter gathers in lumps, stars burn, you eat, cups break. That is why you remember yesterday and not tomorrow. Why the start was like this, nobody knows.', ramp: { age: [0.3, 13.8] }, play: false, cam: { az: 60, el: 14, dist: 0.9, turn: 3 }, show: ['age', 'dense'], chart: 'dense', secs: 15, holds: r => +r.dense > 10 },
      ] },
    ],
    yours: { text: 'Let the plate be cooled on one side and heated on the other. Is everything then still the same in the end?', keys: ['left', 'right', 'mat'] },
    deep: `The idea comes from Ludwig Boltzmann, in the 1870s. Max Planck later wrote it like this:

$$S = k_B \\ln W$$

$W$ is the number of ways in which the atoms can bring about what we see. The more ways, the larger the entropy $S$. That it almost always grows is no law like gravity, but statistics.

His friend Josef Loschmidt had made an objection in 1876: if you turned round the speeds of all atoms, everything would run back. Boltzmann is said to have answered: then turn them round! In principle Loschmidt was right. With the spins of atomic nuclei this has even been done in the laboratory.

Henri Poincaré added in 1890 that a closed box must come back close to its starting state at some time. For a glass of water, though, the time until then is so long that even the age of the universe is nothing against it.

A common misunderstanding: living things do not contradict this. They create order inside themselves and in return give off more disorder to the outside, as heat. The Earth receives a few energetic portions of light from the Sun and sends out about twenty times as many weak ones into space. All life lives on this difference.

So the direction of time is in the end a question about the beginning of the universe. The philosopher David Albert calls it the past hypothesis. It is an assumption, not an explanation.`,
    ask: { q: 'Why do the atoms of a gas not gather again in one half?', a: ['A law of nature forbids it', 'There are vastly more ways to be spread out', 'They repel each other'], right: 1, why: 'Each single arrangement is equally likely. But of those in which the gas is spread out there are unimaginably many more.' },
    src: ['boltzmann', 'poincare', 'loschmidt', 'albert', 'plancksat'],
    sums: [['500 atoms', 500], ['500 times', 500], ['150 zeros', 500 * Math.log10(2)], ['1870s', 'boltzmann'], ['1876', 'loschmidt'], ['1890', 'poincare'], ['about twenty times', 5772 / 255]],
    also: ['past-looks-different', 'metal-feels-cold', 'universe-grew-a-web'],
  },
  {
    id: 'what-weighs', theme: 'big', title: 'What weighs when you stand on the scales', level: 2,
    line: 'Add up the weights of all your building blocks, and less than one kilogram comes out. Where is the rest?',
    thread: 'What we call mass is for the most part energy that is locked up.',
    acts: [
      { lab: 'anatomy', set: { ...bare, skeletal: true, cardiovascular: true, nervous: true }, here: 'Seventy kilograms. But of what?', shots: [
        { title: 'Seventy kilograms', say: 'Say you weigh 70 kilograms. Bones, blood, brain. All of it is made of atoms, and in the atoms practically everything sits in the nuclei. The electrons together weigh only about 20 grams.', cam: { az: 12, el: 4, dist: 1, turn: 5 }, show: ['n'], holds: (r, p) => p.skeletal === true && +r.n > 100 },
        { title: 'Smaller and smaller', say: 'The nuclei consist of protons and neutrons, and those of quarks. Smaller pieces have never been found. So we only have to weigh the quarks and add them up. That should give 70 kilograms.', cam: { at: 'descending aorta', az: 30, el: 6, dist: 1.6, turn: 5 }, show: ['cardiovascular'], holds: (r, p) => p.cardiovascular === true && +r.n > 100 },
      ] },
      { lab: 'particles', set: { view: 'proton' }, here: 'The quarks weigh only one hundredth of the proton.', over: 'Down into a single proton. Here the sum does not come out right.', shots: [
        { title: 'One percent', say: 'A proton weighs {p:4} in the units of the physicists. Its three quarks weigh {q:2}. That is {share:2} percent! With you, this makes less than a kilogram. Everything else is not a thing at all.', cam: { turn: 1 }, show: ['q', 'p', 'share'], holds: r => +r.share > 0.8 && +r.share < 1.2 },
        { title: 'Locked up', say: 'It is energy. The quarks race about, held by the strongest force there is. This movement and the field between them weigh something, because energy is mass. You consist of 99 percent locked-up energy.', cam: { az: 20, el: 14, dist: 0.95, turn: 2 }, show: ['p'], holds: r => +r.share > 0.8 && +r.share < 1.2 },
      ] },
      { lab: 'hat', set: { x: 0, kick: 'none' }, here: 'A field in all of space gives electrons and quarks their small weight.', over: 'And the last percent? That comes from somewhere else entirely.', shots: [
        { title: 'The last percent', say: 'It comes from a field that fills all of space, with the strength {rest:4} everywhere. Quarks and electrons are linked to it, some more, some less. This is what gives them their mass. In 2012 its ripple was found, the Higgs particle.', reset: true, skip: 3, cam: { az: 20, el: 30, dist: 0.95 }, show: ['h', 'rest'], holds: r => Math.abs(+r.rest - 246.2) < 0.5 },
        { title: 'Small, but vital', say: 'Only one percent, but without it you would not exist. Electrons without mass could not be held by any nucleus. There would be no atoms. The scales would hardly notice the difference, and there would be nobody to stand on them.', cam: { at: 'Masses', az: 8, el: 14, dist: 2.6 }, show: ['me', 'mt'], holds: r => Math.abs(+r.me - 0.511) < 0.001 },
      ] },
    ],
    yours: { text: 'Heat up the universe until the field is back at zero. What happens to the masses?', keys: ['x', 'kick'] },
    deep: `In 1905 Einstein added a short note to his theory of relativity. Its content in today’s form:

$$m = \\frac{E}{c^2}$$

So energy that is locked up in a body makes it heavier. A wound-up clock weighs more than one that has run down, only no scales can show it. In a proton it is not a tiny addition but nearly everything.

In 2008 a group led by Stephan Dürr calculated the mass of the proton from the theory of quarks alone. It took one of the largest computers of the time. The result agreed with the measured value to within a few percent.

If you ask more exactly, there are several ways to divide the energy of the proton. A part belongs to the movement of the quarks, a part to the gluons, and a part comes from a subtle quantum effect. How large the shares are depends on how you count. The masses of the three quarks added up make only about one percent. If you also count the quark pairs that flicker inside the proton, quark masses give about 9 percent.

And what do the scales really show? Not your mass, but the push with which the floor holds you up. In a falling lift they would show zero, although nothing about you had changed.

Why the electron is linked to the field so weakly and the top quark 340 thousand times as strongly, nobody knows. These numbers have to be measured. No theory so far can calculate them.`,
    ask: { q: 'Where does most of your mass come from?', a: ['From the Higgs field', 'From the energy of quarks and gluons in the protons and neutrons', 'From the electrons'], right: 1, why: 'The Higgs field gives only about one percent. The rest is the energy with which quarks and gluons are locked up in the proton.' },
    src: ['emc2', 'bmw', 'atlas', 'cms', 'pdg', 'jiprl'],
    sums: [['One percent', ((2 * 2.16 + 4.7) / 938.272) * 100], ['one percent', ((2 * 2.16 + 4.7) / 938.272) * 100], ['about 9 percent', 'jiprl'], ['Seventy kilograms. But', 70], ['Seventy kilograms', 70], ['70 kilograms. Bones', 70], ['about 20 grams', 70 * 0.55 * (K.me / K.u) * 1e3], ['give 70', 70], ['one hundredth', 0.0095], ['99 percent', 99], ['2012', 'atlas'], ['1905', 'emc2'], ['2008', 'bmw'], ['340 thousand', 172.6e9 / 0.511e6]],
    also: ['weight-of-a-proton', 'why-mass', 'seventeen-pieces'],
  },
  {
    id: 'how-far-could-we-go', theme: 'big', title: 'How far could we ever go?', level: 2,
    line: 'The nearest star is 75,000 years away for our fastest messengers. For a fast enough traveller it would be a few months.',
    thread: 'The limit is not the distance. It is the energy, and those who stay at home.',
    acts: [
      { lab: 'voyages', set: { craft: 'voyager1', view: 'path', fly: 1, pull: true, orbits: true, others: false }, here: 'The farthest thing we have ever sent.', shots: [
        { title: 'The farthest messenger', say: 'Voyager 1, launched in 1977. No other thing made by people is farther away. A radio signal, as fast as light, now needs about a whole day to reach it.', reset: true, skip: 24, cam: { az: 40, el: 26, dist: 1.4, turn: 2 }, show: ['when', 'r', 'light'], chart: 'r', holds: r => r.free !== 'no' },
        { title: 'Far too slow', say: 'It flies at about 17 kilometres per second, from here to the Moon in six hours. To the nearest star it would need 75,000 years. If people had set out in the last ice age, they would still be on the way.', cam: { az: 70, el: 20, dist: 1.8, turn: 2 }, show: ['v', 'r'], holds: r => parseFloat(String(r.v)) > 16 && parseFloat(String(r.v)) < 18.5 },
      ] },
      { lab: 'relativity', set: { scene: 'stars', b: 0, dop: true, beam: true, dist: 4.2465 }, here: 'Whoever flies very fast needs little time, on their own clock.', over: 'Then let us fly faster. Nature has a strange offer here.', shots: [
        { title: 'Almost light', say: 'At 99.5 percent of the speed of light everything moves together ahead of you. On Earth {home:3} years pass until you arrive. On your clock it is {ship:2}, just five months. For you the distance itself has shrunk.', ramp: { b: [0.5, 0.995] }, cam: { dist: 1, turn: 0 }, show: ['g', 'ship', 'home'], secs: 13, holds: r => parseFloat(String(r.ship)) < 0.5 && parseFloat(String(r.home)) > 4.2 },
        { title: 'The bill', say: 'Closer still to the speed of light you could cross the whole galaxy in one life. But the bill: to bring one tonne only to the speed shown here takes more energy than all of humanity uses in a year. And those at home are long dead.', cam: { dist: 1, turn: 0 }, show: ['g'], holds: r => Math.abs(+r.g - 10.01) < 0.05 },
      ] },
      { lab: 'exoplanets', set: { x: 'period_days', y: 'radius_rjup', z: 'star_temperature_k', year: 2025, method: 'all', solar: true, size: 5 }, here: 'Thousands of worlds, seen without leaving home.', over: 'So we stay here? Not quite. There is something that travels without a bill.', shots: [
        { title: 'Travelling with eyes', say: 'Light comes to us, free of charge. {n} planets of other stars are shown here, all found from home. For some we already know what is in their air. That is the only way in which people have ever reached another star.', cam: { az: 20, el: 20, dist: 0.95, turn: 1.5 }, show: ['n'], holds: r => +r.n > 3e3 },
        { title: 'The last border', say: 'And even light has a border. Space is growing, and very distant galaxies are being carried off faster than light can follow. Most of those we see are out of reach for ever, even if we set off today.', cam: { at: 'Earth', az: 25, el: 12, dist: 0.7, turn: 2 }, show: ['n'], tags: [['Earth', 'Earth']], holds: r => +r.n > 3e3 },
      ] },
    ],
    yours: { text: 'Choose a farther star. How fast do you have to be to arrive within ten years of your own life?', keys: ['dist', 'b'] },
    deep: `On board less time passes than at home by the factor

$$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$$

At 99.5 percent of the speed of light this is 10. The energy of movement is $(\\gamma - 1)\\,m c^2$. For one tonne this gives $8\\times 10^{20}$ joules. Humanity uses about $6\\times 10^{20}$ in a year. And you would want to brake at the other end.

There is another difficulty. At this speed each grain of dust becomes a bomb, and even the thin gas between the stars becomes dangerous radiation.

More modest plans exist. A sail weighing only a few grams could be pushed by lasers on the ground to a fifth of the speed of light. It would reach the nearest star in a little over twenty years. This was proposed in 2016. Whether it can be built is open.

In 2020 two astronomers calculated which stars have a better view of us: about 1,000 of them within 300 light-years lie so that the Earth passes in front of the Sun for them. They could have discovered us in the same way in which we find others.

The horizon beyond which nothing can be reached any more today lies about 17 billion light-years away. The part of the universe we can see reaches 46 billion light-years in every direction. So about 95 percent of this space we could never visit, not even with light. This number depends on the expansion continuing as it is now.`,
    ask: { q: 'Why does the trip take only months for a very fast traveller?', a: ['The clock on board is broken', 'For the traveller the distance is shorter', 'The ship is faster than light'], right: 1, why: 'Seen from the ship the way itself is shortened. Seen from Earth the clocks on board run slowly. Both lead to the same result.' },
    src: ['voyager1', 'gaia', 'sr', 'nea', 'eia', 'starshot', 'kaltenegger', 'lineweaver'],
    sums: [['75,000 years away', (4.2465 * K.ly) / 16.9e3 / year], ['Thousands of worlds', 'nea'], ['1977', 'voyager1'], ['about a whole day', 'voyager1'], ['about 17 kilometres', 'voyager1'], ['six hours', K.moon.d / 17e3 / 3600], ['75,000 years. If', (4.2465 * K.ly) / 16.9e3 / year], ['99.5 percent of the speed of light everything', 99.5], ['five months', 0.4268 * 12], ['95 percent', 100 * (1 - (17 / 46) ** 3)], ['At 99.5 percent of the speed of light this', 99.5], ['is 10', 1 / Math.sqrt(1 - 0.995 ** 2)], ['8 × 10²⁰', (1 / Math.sqrt(1 - 0.995 ** 2) - 1) * 1e3 * K.c ** 2], ['6 × 10²⁰', 'eia'], ['little over twenty', 4.2465 / 0.2], ['2016', 'starshot'], ['2020', 'kaltenegger'], ['about 1,000', 'kaltenegger'], ['300 light', 'kaltenegger'], ['about 17 billion', 'lineweaver'], ['46 billion', 'lineweaver']],
    also: ['near-light-speed', 'grand-tour', 'other-worlds'],
  },
  {
    id: 'three-clocks', theme: 'big', title: 'Three clocks, three times', level: 3,
    line: 'One clock stays at home, one flies round the Earth, one hangs beside a black hole. Afterwards none agrees with another.',
    thread: 'There is no such thing as the time. Every path through the world has its own.',
    acts: [
      { lab: 'clocks', set: { view: 'twins', b: 0.8, years: 10 }, here: 'The one who travels comes back younger.', shots: [
        { title: 'Two paths', say: 'A map with time going upwards. One twin stays at home, the other flies out at 80 percent of the speed of light and comes back. Each white dot is a birthday. Count them along both lines.', reset: true, cam: { turn: 0.3 }, show: ['home', 'far'], secs: 11, holds: (r, p) => p.view === 'twins' },
        { title: 'Four years apart', say: 'They meet again. {home:3} years have passed for one, {trip:2} for the other. Both have aged quite normally. The straight way is the one on which the most time passes. Whoever makes a detour gets less.', skip: 8, cam: { at: 'Reunion', az: -5, el: 8, dist: 3 }, show: ['home', 'trip', 'young'], holds: r => Math.abs(+r.trip - 6) < 1e-6 },
      ] },
      { lab: 'orbits', set: { body: 'earth', h: 420, v: 1, gamma: 0, inc: 51.6, j2: false, warp: '600', dv: 100 }, here: 'On the space station time runs a little more slowly.', over: 'Only a thought? Such travellers exist, right above our heads.', shots: [
        { title: 'Real travellers', say: 'The space station, {v:3} kilometres per second. The speed makes its clocks slower, the height a little faster. The speed wins. After half a year the crew comes back about 0.004 seconds younger than those who stayed.', reset: true, cam: { az: 20, el: 30, dist: 1, turn: 2 }, show: ['v', 'h'], holds: r => Math.abs(+r.v - 7.66) < 0.05 },
        { title: 'Higher up it turns round', say: 'With navigation satellites it is the other way round. At 20,200 kilometres they fly more slowly, and height wins: their clocks gain about 38 millionths of a second every day. The system takes this into account.', set: { h: 20200 }, reset: true, skip: 1.5, cam: { az: 30, el: 30, dist: 1, turn: 1 }, show: ['T', 'h', 'v'], holds: r => /1[12]/.test(String(r.T)) },
      ] },
      { lab: 'blackhole', set: { M: 6500000000, dist: 22, inc: 7, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false }, here: 'Down here an hour is longer than far away.', over: 'For the third clock we need a place where time is really in short supply.', shots: [
        { title: 'Beside the dark', say: 'The black hole in the galaxy M87, as heavy as 6.5 billion Suns. If you hovered here, {dil:4} would pass far away for each of your hours. That is hardly anything. We have to go closer.', cam: { az: 16, el: 7, dist: 1, turn: 2 }, show: ['dil', 'rs'], holds: r => /61\.4/.test(String(r.dil)) },
        { title: 'Closer to the edge', say: 'Now at six times the radius of the edge: {dil:4}. Right above the edge it would be years, then centuries. At the edge itself, seen from outside, a clock would never tick again. The one falling notices nothing of this.', ramp: { dist: [22, 6] }, cam: { az: 30, el: 16, dist: 1, turn: 2 }, show: ['dil'], secs: 13, holds: r => /65\.7/.test(String(r.dil)) },
      ] },
    ],
    yours: { text: 'Bring the twins to 95 percent of the speed of light. How large does the difference become?', keys: ['b', 'years'] },
    deep: `The time that a clock shows on its way is calculated piece by piece:

$$\\Delta \\tau \\approx \\Delta t\\left(1 - \\frac{v^2}{2c^2} - \\frac{GM}{r\\,c^2}\\right)$$

The second term is the speed, the third the depth in the field of gravity. What counts is the difference from a clock on the ground. For the space station the speed costs more than the height gains. For the navigation satellites it is the other way round.

In 1971 Joseph Hafele and Richard Keating bought tickets for four atomic clocks and flew with them round the world, once to the east and once to the west. Afterwards they were wrong compared with the clock at home, in one direction by 59 billionths of a second too little, in the other by 273 too much. Both fitted the theory.

What is “really” right? The question has no answer. A clock measures the length of its own path, just as the counter in a car measures the length of its road. If two cars drive from Rome to Oslo by different roads and their counters show different numbers, neither is broken.

The only thing that is special is a clock that falls freely. Between two meetings the longest time passes on its way, at least if both are not too far apart. An apple therefore falls because in this way it ages the most. That sounds like a joke, but it is exactly what the theory of gravity says.`,
    ask: { q: 'Which twin is younger at the reunion?', a: ['The one who stayed at home', 'The one who flew and turned round', 'Neither, that is an illusion'], right: 1, why: 'The way with a bend through space and time is the shorter one, measured in time. The clocks and the bodies agree about this.' },
    src: ['hafele', 'ashby', 'eht', 'sr', 'will'],
    sums: [['80 percent', 80], ['Four years', 10 - 6], ['half a year', 0.5], ['about 0.004', ahead(182.6)], ['20,200', 'ashby'], ['38 millionths', 'ashby'], ['6.5 billion', 'eht'], ['six times', 6], ['1971', 'hafele'], ['59 billionths', 'hafele'], ['273', 'hafele'], ['95 percent', 95]],
    also: ['twins', 'clock-deep-down', 'black-hole-looks'],
  },
  {
    id: 'what-nobody-can-see', theme: 'big', title: 'How do we know what nobody can see?', level: 1,
    line: 'Nobody has ever been to the core of the Earth, nobody has set foot on another star’s planet. How can we be so sure?',
    thread: 'Assume that it is so. Work out what would follow. Look. If it is not there, you were wrong.',
    acts: [
      { lab: 'quake', set: { wave: 'P', depth: 0, st: 120, rays: true, shade: true }, here: 'A belt of silence betrays the core.', shots: [
        { title: 'A belt of silence', say: 'The deepest hole ever drilled goes down 12 kilometres, to the centre there are 6,371. But earthquakes send waves right through. And after each strong quake there is a belt where hardly any direct waves arrive.', reset: true, skip: 8, cam: { az: 10, el: 4, dist: 1, turn: 0.8 }, show: ['P', 'from', 'to'], holds: r => r.P === 'none' && parseFloat(String(r.to)) > 140 },
        { title: 'Something is in the way', say: 'So something lies in there that bends the waves away. And waves that shake sideways do not come out at all on the other side. Those cannot run through a liquid. So the outer part of the core is liquid. Nobody has to have been there.', set: { wave: 'S', st: 140 }, reset: true, skip: 13, cam: { at: 'Core', az: -10, el: 6, dist: 1, turn: 0.8 }, show: ['S', 'S0'], holds: r => r.S === 'none' },
      ] },
      { lab: 'exoplanets', set: { x: 'period_days', y: 'radius_rjup', z: 'star_temperature_k', year: 2025, method: 'transit', solar: true, size: 5 }, here: 'A planet betrays itself by a shadow.', over: 'The same trick works over many light-years as well.', shots: [
        { title: 'A tiny shadow', say: 'If a planet passes in front of its star, the star becomes darker by a hair, always after the same time. From this you get its year, and from the depth its size. {transit} planets have been found by their shadow.', cam: { az: 40, el: 14, dist: 0.75, turn: 2 }, show: ['transit', 'n'], holds: r => +r.transit > 3e3 },
        { title: 'Asked twice', say: 'It could also be a spot on the star. So you ask in a second way: does the star wobble with the same beat? If both fit together, you believe it. One trace can deceive. Two independent ones rarely do.', set: { method: 'RV' }, cam: { az: 15, el: 18, dist: 0.8, turn: 2 }, show: ['RV'], holds: r => +r.RV > 500 },
      ] },
      { lab: 'crystal', set: { c: 'copper', n: 3, size: 0.3, cell: true, plane: '1 1 1', beam: true, theta: 12 }, here: 'Atoms betray themselves by the angles at which X-rays come back.', over: 'And the very smallest? For a long time even good physicists did not believe in atoms.', shots: [
        { title: 'Atoms, too', say: 'If copper consists of atoms at this distance, X-rays must come back brightly at one certain angle. You turn the crystal, and there it flashes, at about 21.7 degrees. If there were no atoms, there would be nothing there.', ramp: { theta: [12, 21.65] }, cam: { az: 0, el: 8, dist: 0.9, turn: 1 }, chart: 'xrd', secs: 13, holds: (r, p) => +p.theta > 21.6 },
        { title: 'What makes it knowledge', say: 'That is the whole method. An idea that dares to say what must not happen. Whoever only claims what fits everything claims nothing. It is not proof as in mathematics, but it has carried us very far.', cam: { az: 40, el: 22, dist: 1, turn: 3 }, show: ['d'], holds: r => +r.n === 12 },
      ] },
    ],
    yours: { text: 'Move the station over the Earth. Where does the belt of silence begin, and where does it end?', keys: ['st', 'wave', 'depth'] },
    deep: `Around 1900 many thought atoms were only a useful picture. What convinced the last of them was not one experiment but the agreement of many. Jean Perrin listed in 1913 thirteen quite different ways to determine how many atoms there are in a given amount: from the blue of the sky, the trembling of small grains, radioactivity, electricity and more. All led to nearly the same number,

$$N_A \\approx 6 \\cdot 10^{23}$$

If atoms did not exist, that would be an incredible coincidence.

The same way of thinking works with a simple rule by Thomas Bayes. How much you should believe something afterwards depends on how much better the idea explains the trace than all others do. A trace that would be there anyway says nothing.

It can also go wrong. In the nineteenth century the planet Uranus did not run as calculated. Somebody assumed another planet, calculated its place, looked, and found Neptune in 1846. With Mercury the same person tried the same thing. The planet was even given a name, Vulcan, and several people believed they had seen it. It does not exist. It was not a planet that was missing, but Einstein’s theory.

With dark matter we are exactly at this point today. Something is missing, and we do not know whether it is a Neptune or a Vulcan. Most researchers expect a Neptune, because many independent traces fit together.`,
    ask: { q: 'What makes an idea about something invisible trustworthy?', a: ['That many people believe it', 'That it predicts something that could turn out wrong, and then does not', 'That nobody can refute it'], right: 1, why: 'An idea that can never be wrong says nothing about the world. Only one that takes a risk and passes the test earns trust.' },
    src: ['oldham', 'lehmann', 'mayor', 'nea', 'bragg', 'perrinbook', 'leverrier', 'kola'],
    sums: [['12 kilometres', 'kola'], ['6,371', K.earth.R / 1e3], ['21.7 degrees', (Math.asin(1.5406 / (2 * (3.615 / Math.sqrt(3)))) * 180) / Math.PI], ['1900', 'perrinbook'], ['1913', 'perrinbook'], ['thirteen', 'perrinbook'], ['nineteenth', 'leverrier'], ['1846', 'leverrier']],
    also: ['quakes-show-the-core', 'other-worlds', 'atoms-with-x-rays'],
  },
  {
    id: 'longest-fall', theme: 'big', title: 'The longest fall', level: 3,
    line: 'From a table a fall takes less than half a second. Through the Earth it would be about 40 minutes. And into a black hole?',
    thread: 'Falling is the most peaceful movement there is. Only the landing is the problem.',
    acts: [
      { lab: 'projectile', set: { ball: 'baseball', v: 45, a: 40, h: 1.5, world: 'moon', drag: true, wind: 0, keep: true }, here: 'As soon as you let go, everything falls.', shots: [
        { title: 'Falling from the first moment', say: 'A ball is thrown on the Moon. We think it rises first and falls later. In truth it falls from the first moment, that is, away from the straight line on which it would otherwise fly. Here for {tf:3} seconds.', reset: true, cam: { az: -15, el: 12, dist: 1, turn: 1.5 }, show: ['tf', 'ap'], holds: r => +r.tf > 30 },
        { title: 'On Earth the air brakes', say: 'On Earth the air soon puts an end to it. A person who jumps from an aeroplane becomes no faster after about twelve seconds, at some 200 kilometres an hour. Then it is no longer falling, but sinking.', set: { world: 'earth' }, reset: true, cam: { az: -25, el: 10, dist: 1, turn: 1.5 }, show: ['tf', 'loss'], holds: r => +r.tf < 10 && parseFloat(String(r.loss)) > 40 },
      ] },
      { lab: 'orbits', set: { body: 'earth', h: 420, v: 1, gamma: 0, inc: 51.6, j2: false, warp: '600', dv: 100 }, here: 'Falling for years and never arriving.', over: 'Take away the air and throw hard enough, and the ground curves away beneath you.', shots: [
        { title: 'Never landing', say: 'The space station has been falling since 1998. It just always misses. Once around takes {T}. If you drilled a hole right through the Earth and jumped in, you would be on the other side after about 40 minutes, less than half of that.', reset: true, cam: { az: 20, el: 30, dist: 1, turn: 2 }, show: ['T', 'h'], holds: r => Math.abs(+r.v - 7.66) < 0.05 },
        { title: 'Quite at ease', say: 'Whoever falls feels nothing of it. The Moon falls around the Earth, the Earth around the Sun, the Sun around the centre of the galaxy, and our galaxy and its neighbour Andromeda fall towards each other. We have never done anything else.', cam: { at: 'Satellite', az: -20, el: 14, dist: 0.7, turn: 2 }, show: ['v'], holds: r => Math.abs(+r.v - 7.66) < 0.05 },
      ] },
      { lab: 'blackhole', set: { M: 6500000000, dist: 22, inc: 12, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false }, here: 'The only fall from which nothing gets out again.', over: 'So is there also a fall without any ground? There is.', shots: [
        { title: 'Over the edge', say: 'A black hole of 6.5 billion Suns. At the edge you would notice nothing at all: the stretch from head to toe is weaker than the weight of a grain of sand. No wall, no sign. Only there is no way back any more.', cam: { az: 16, el: 12, dist: 1, turn: 2 }, show: ['rs', 'tide'], holds: r => parseFloat(String(r.tide)) < 1e-9 },
        { title: 'One more day', say: 'From then on you would have at most 28 hours left. An engine, used cleverly, can bring you closer to this limit, but never past it. In the middle our theories end. For those outside, you never cross the edge.', cam: { az: 40, el: 40, dist: 0.9, turn: 2 }, show: ['sh', 'rs'], holds: r => Math.abs(+r.sh - 2.598) < 0.01 },
      ] },
    ],
    yours: { text: 'Make the black hole smaller, down to ten Suns. What happens to the stretch from head to toe at the edge?', keys: ['M', 'dist'] },
    deep: `For the tunnel through the Earth one gets, if the Earth were equally dense everywhere,

$$t = \\pi\\sqrt{\\frac{R}{g}}$$

that is 42 minutes. Surprisingly, it does not matter where the tunnel leads. From London to New York in a straight line it would also be 42 minutes. In the real Earth, which is denser in the middle, it would be about 38.

Inside a black hole the longest time that can be left from the edge to the centre is

$$\\tau = \\frac{\\pi G M}{c^3}$$

For one as heavy as ten Suns that is about 0.15 thousandths of a second. There the stretch at the edge would be deadly long before. For the large one in M87 it is 28 hours. This holds for a black hole that does not turn. Real ones turn, and then the calculation becomes more complicated.

Why can no engine save you? Inside, the centre is no longer a place that you could avoid. It is a point in time, like next Monday. You can go in any direction you like, you will arrive at it.

What happens in the centre is not known. The theory gives an infinite density there, and that usually means that it no longer applies. And whether the edge is really as harmless as the theory says is also being discussed, because of the puzzle of what becomes of everything that has fallen in.`,
    ask: { q: 'Why can no engine save you once you have crossed the edge?', a: ['The engine has no fuel there', 'The centre is in the future, not in a direction', 'Sound does not carry there'], right: 1, why: 'Inside the edge every way leads to the centre, just as outside every way leads to tomorrow. An engine can win a little time, but never a way out.' },
    src: ['eht', 'klotz', 'phys1', 'lewis', 'iss98'],
    sums: [['less than half a second', Math.sqrt((2 * 0.75) / 9.81)], ['about twelve', 'phys1'], ['200 kilometres', 'phys1'], ['1998', 'iss98'], ['about 40', 'klotz'], ['less than half of', 38.2 / 92.8], ['6.5 billion', 'eht'], ['at most 28', (Math.PI * K.G * 6.5e9 * K.sun.M) / K.c ** 3 / 3600], ['is 42', (Math.PI * Math.sqrt(K.earth.R / K.g)) / 60], ['also be 42', (Math.PI * Math.sqrt(K.earth.R / K.g)) / 60], ['about 38', 'klotz'], ['0.15 thousandths', (Math.PI * K.G * 10 * K.sun.M) / K.c ** 3], ['is 28', (Math.PI * K.G * 6.5e9 * K.sun.M) / K.c ** 3 / 3600]],
    also: ['falling-round-earth', 'black-hole-looks', 'air-and-the-ball'],
  },
  {
    id: 'what-holds-the-nucleus', theme: 'big', title: 'What holds a nucleus together', level: 3,
    line: 'Protons repel each other. In a nucleus they sit close together all the same. What is stronger?',
    thread: 'A force is an exchange. The heavier what is exchanged, the shorter the arm of the force.',
    acts: [
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true }, here: 'Too many protons, and the nucleus does not hold.', shots: [
        { title: 'It ought to burst', say: 'Every tower here is a nucleus. In iron 26 protons sit in the tightest space, and each repels all the others. Yet it is held more firmly than almost anything else, {fe:3} million electronvolts for each particle.', cam: { at: 'Iron-56', az: 10, el: 34, dist: 0.6, turn: 3 }, show: ['fe'], chart: 'be', tags: [['Iron', 'Iron-56']], holds: r => Math.abs(+r.fe - 8.79) < 0.01 },
        { title: 'And where it ends', say: 'But the heavier, the weaker. In uranium it is only {u:3}. So the glue does not reach far. The electric force reaches through the whole nucleus, the glue only to the nearest neighbour. At some point the electric force wins.', cam: { at: 'Uranium-238', az: 80, el: 30, dist: 0.7, turn: 3 }, show: ['u', 'fe'], chart: 'be', tags: [['Uranium', 'Uranium-238']], holds: r => +r.u < +r.fe - 1 },
      ] },
      { lab: 'field', set: { view: 'reach', free: false, r: 2, gev: 0.1396 }, here: 'Heavy messengers do not get far.', over: 'Why does this force have such short arms? In 1935 Hideki Yukawa had an idea about it.', shots: [
        { title: 'Heavy messengers', say: 'A force comes from messengers going to and fro. Those of the electric force weigh nothing and get as far as you like. If they weigh something, they soon turn back. Here is the reach: {reach:3} femtometres. A femtometre is to a millimetre as a millimetre is to a million kilometres.', cam: { az: 12, el: 34, dist: 1 }, show: ['reach', 'size'], chart: 'reach', holds: r => Math.abs(+r.reach - 1.414) < 0.01 },
        { title: 'Guessed and found', say: 'Yukawa turned it round. From the reach of the force he calculated how heavy the messenger must be: about 200 times as heavy as an electron. In 1947 it was found in radiation from space, with 273 times. It is called the pion.', ramp: { r: [2, 5] }, cam: { at: 'Visitor', az: 30, el: 18, dist: 2 }, show: ['weak', 'reach'], chart: 'reach', secs: 12, holds: r => +r.weak < 20 },
      ] },
      { lab: 'particles', set: { view: 'proton' }, here: 'The force between protons is only a remainder.', over: 'Later it turned out that this was only the surface. Protons have an inside.', shots: [
        { title: 'Only a remainder', say: 'In here three quarks are held by a far stronger force. Seen from outside, it almost cancels out. What holds the nuclei together is only the remainder that leaks out, much as with drops of water that stick to each other.', cam: { turn: 1.5 }, show: ['p', 'q'], holds: r => +r.share > 0.8 && +r.share < 1.2 },
        { title: 'A cord that never lets go', say: 'And this strong force behaves strangely. The farther you pull two quarks apart, the less it lets go. If you pull hard enough, the cord breaks, and a new quark and a new antiquark sit at the ends. Nobody has ever seen a single one.', cam: { az: -10, el: 18, dist: 0.9, turn: 1 }, show: ['p'], holds: r => +r.share > 0.8 && +r.share < 1.2 },
      ] },
    ],
    yours: { text: 'Make the messenger heavier. How far does the force then still reach?', keys: ['gev', 'r', 'free'] },
    deep: `The energy between two particles that exchange a messenger of mass $m$ is, according to Yukawa,

$$E(r) = -g^2\\,\\frac{e^{-r/a}}{r}, \\qquad a = \\frac{\\hbar}{m c}$$

For $m = 0$ this becomes the known law with $1/r$. For the pion the reach $a$ is 1.4 femtometres, a little less than the width of a proton.

At very small distances the force turns round: protons and neutrons then repel each other strongly. That is why nuclei do not collapse, and all of them are about equally dense, 230 million tonnes in a cubic centimetre.

Without neutrons there would be no nuclei heavier than hydrogen. They bring glue without bringing charge. A nucleus of two protons alone does not hold, but it is close.

The messengers between the quarks weigh nothing at all, and still this force does not reach far. The reason is a different one: it lets nothing get out that carries its charge.

The theory of quarks from the 1970s should be able to explain all of this. In practice the calculation is so hard that it has only been possible for the lightest nuclei so far. For the others one uses simpler pictures: drops, shells, or particles that exchange pions. Each fits part of the truth.

If you could calculate it to the end, you would see that one of the best-known things in the world, a nucleus of iron, comes from a theory with hardly more than a handful of numbers.`,
    ask: { q: 'Why does the force in the nucleus have such a short reach?', a: ['Because its messengers are heavy', 'Because protons are so small', 'Because the electrons are in the way'], right: 0, why: 'The heavier the messenger, the shorter the way for which its energy can be borrowed. For light, which weighs nothing, there is no such limit.' },
    src: ['yukawa', 'pion', 'ame', 'gross', 'pdg', 'phys3'],
    sums: [['26 protons', 26], ['1935', 'yukawa'], ['about 200 times', 'yukawa'], ['273 times', 139.57 / 0.511], ['1947', 'pion'], ['1.4 femtometres', ((K.hbar * K.c) / (139.57 * K.MeV)) * 1e15], ['a million kilometres', 1e-3 / 1e-15 * 1e-3 / 1e3], ['230 million', (K.u / ((4 / 3) * Math.PI * (1.2e-15) ** 3)) * 1e-6 * 1e-3], ['1970s', 'gross']],
    also: ['reach-of-a-force', 'why-stars-shine', 'weight-of-a-proton'],
  },
  {
    id: 'how-it-might-end', theme: 'big', title: 'How it might end', level: 2,
    line: 'First the Sun, then the last stars, and at the very end even the black holes. What we know about it and what we do not.',
    thread: 'The farther we look ahead, the less we know. But that the stars burn down is as good as certain.',
    acts: [
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: true }, here: 'The Sun has used up almost half of its time.', shots: [
        { title: 'Half time', say: 'The Sun has been shining for 4.6 billion years. It still has fuel for about five billion. Slowly it becomes brighter, though. In perhaps a billion years it will be too hot on Earth for oceans.', play: false, cam: { az: 30, el: 16, dist: 0.8, turn: 3 }, show: ['st', 'life', 'L'], holds: r => r.st === 'Main sequence' },
        { title: 'It swells', say: 'Then it swells into a giant star and swallows Mercury and Venus, perhaps the Earth as well. What remains is an ember as large as the Earth that slowly cools. All of this we know fairly well, because we see it in other stars.', ramp: { f: [0.45, 0.62] }, play: false, cam: { az: 40, el: 24, dist: 1.1, turn: 2 }, show: ['R', 'au', 'T'], chart: 'R', secs: 14, holds: r => +r.R > 50 },
      ] },
      { lab: 'cosmos', set: { age: 5.9, grow: true, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'Space grows faster and faster, as far as we know.', over: 'And the universe around it? There everything takes much longer.', shots: [
        { title: 'It becomes lonely', say: 'For several billion years space has been growing ever faster, up to today. In about a hundred billion years all other galaxies will be out of sight, except for our own small group. Beyond our own stars the sky will be black. It would then be very hard to find out that there ever was a Big Bang.', ramp: { age: [5.9, 13.8] }, play: false, cam: { az: 32, el: 17, dist: 1.1, turn: 2 }, show: ['age', 'size'], chart: 'size', secs: 14, holds: r => +r.size > 98 },
        { title: 'The great unknown', say: 'All this holds only if what drives space apart stays as it is. We do not know what it is. New measurements from 2025 suggest that it might be growing weaker. This is not certain. But then the end would be a different one.', set: { grow: false, age: 13.8 }, play: false, cam: { az: 60, el: 20, dist: 0.95, turn: 2 }, show: ['age', 'dense'], holds: r => +r.dense > 10 },
      ] },
      { lab: 'blackhole', set: { M: 6500000000, dist: 16, inc: 7, disc: false, inner: 3, outer: 12, dop: true, bend: true, grid: true }, here: 'Even black holes do not last for ever.', over: 'After a hundred thousand billion years the last small stars will have gone out. Then only dark things remain.', shots: [
        { title: 'The last ones', say: 'Black holes remain. According to Stephen Hawking even they glow a little, this one here at {TH}. That is far colder than space today. Only when space has become colder still will they begin to shrink.', cam: { az: 16, el: 7, dist: 1, turn: 2 }, show: ['TH', 'rs'], holds: r => parseFloat(String(r.TH)) < 1e-16 },
        { title: 'And then', say: 'For one as heavy as the Sun this takes a number of years with 67 zeros. Then a last flash, and it is quiet. Nobody will ever be able to check this. It is what comes out if you continue what we know today.', cam: { az: 60, el: 20, dist: 0.9, turn: 2 }, show: ['TH'], holds: r => parseFloat(String(r.TH)) < 1e-16 },
      ] },
    ],
    yours: { text: 'Let the universe expand without dark energy, or with much more matter. How does the web look then?', keys: ['mix', 'age', 'grow'] },
    deep: `For the time that a black hole of mass $M$ needs to evaporate, Hawking’s calculation gives

$$t = \\frac{5120\\,\\pi\\,G^2 M^3}{\\hbar\\,c^4}$$

For the mass of the Sun that is $2\\times 10^{67}$ years. The universe is $1.4\\times 10^{10}$ years old. The radiation has never been observed, for real black holes it is much too weak.

How sure are we of the single steps?

- The death of the Sun: very sure. We see other stars in every stage.
- The end of star formation: fairly sure. The gas is running out, and the birth of stars has become about ten times rarer since its best days.
- Expansion for ever: the simplest idea. The survey DESI published measurements in 2024 and 2025 that fit better with a driving force that becomes weaker. Whether this will hold up is open.
- Evaporation of black holes: well founded, but not tested.
- Whether protons last for ever: unknown. If they decay, it takes longer than $10^{34}$ years.

There are also ideas about a sudden end: the field that gives mass to the particles might not lie in its deepest valley. Then it could tip over some day. According to the present calculation this would take unimaginably much longer than the age of the universe.

None of this has to worry anybody. The Earth has at least several hundred million good years ahead of it. That is far longer than there have been people.`,
    ask: { q: 'Which of these predictions is best supported?', a: ['That black holes evaporate', 'That the Sun swells into a giant star', 'That space will expand for ever'], right: 1, why: 'We see stars like the Sun in every stage of their lives. For the other two we rely on theories that have not been tested so far ahead.' },
    src: ['astro', 'schroder', 'perlmutter', 'adams', 'krauss', 'hawking', 'desi', 'plancksat', 'madau', 'superkp'],
    sums: [['almost half', 4.6 / 10], ['4.6 billion', 'astro'], ['about five billion', 'schroder'], ['a billion years', 'schroder'], ['several billion', 'perlmutter'], ['about a hundred billion', 'krauss'], ['2025 suggest', 'desi'], ['a hundred thousand billion', 'adams'], ['67 zeros', Math.log10((5120 * Math.PI * K.G ** 2 * K.sun.M ** 3) / (K.hbar * K.c ** 4) / year)], ['2 × 10⁶⁷', (5120 * Math.PI * K.G ** 2 * K.sun.M ** 3) / (K.hbar * K.c ** 4) / year], ['1.4 × 10¹⁰', 1.38e10], ['about ten times', 'madau'], ['2024', 'desi'], ['2025 that', 'desi'], ['10³⁴', 'superkp'], ['several hundred million', 'schroder']],
    also: ['life-of-the-sun', 'everything-moves-away', 'black-hole-looks'],
  },
  {
    id: 'same-everywhere', theme: 'big', title: 'Is it the same everywhere?', level: 1,
    line: 'We have only ever measured in one small corner. Why do we believe that the same laws hold at the other end of the universe?',
    thread: 'The boldest assumption of all is that here is nothing special. So far it has passed every test.',
    acts: [
      { lab: 'missions', set: { craft: 'apollo', explode: 0, person: true, sun: 40, spin: false }, here: 'On the Moon a feather falls like a hammer.', shots: [
        { title: 'A hammer and a feather', say: 'In 1971 David Scott stood on the Moon beside a ship like this. He held out a hammer and a feather and let go of both. They hit the dust at the same moment. Galileo had said so more than 300 years before.', cam: { az: 25, el: 14, dist: 1, turn: 4 }, show: ['years', 'parts'], holds: (r, p) => p.craft === 'apollo' && +r.parts > 100 },
        { title: 'The same rule', say: 'Another world, another weight, no air. And yet the same rule. For a long time people had been sure that up there quite different laws hold than down here. The heavens were perfect and the Earth was not.', cam: { az: 60, el: 8, dist: 0.7, turn: 4 }, show: ['parts'], holds: (r, p) => p.craft === 'apollo' && +r.parts > 100 },
      ] },
      { lab: 'atom', set: { mode: 'orbital', n: 3, l: 1, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'Hydrogen shines the same way everywhere.', over: 'The Moon is close. What about places where nobody can ever go? Atoms report from there.', shots: [
        { title: 'The same light', say: 'Hydrogen shines at {w}. We find exactly this pattern of colours in the Sun, in the farthest stars, in galaxies whose light set out before the Earth existed. Shifted, because space is growing, but the same pattern.', cam: { az: 40, el: 20, dist: 1, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /656/.test(String(r.w)) },
        { title: 'Thirteen billion years', say: 'If electrons there had a different charge or a different mass, the distances in the pattern would be different. In light that is about 13 billion years old, no difference has been found, to within about one part in ten thousand.', cam: { az: 80, el: 12, dist: 0.7, turn: 3 }, show: ['E', 'ion'], chart: 'lev', holds: r => /656/.test(String(r.w)) },
      ] },
      { lab: 'cosmos', set: { age: 13.8, grow: false, mix: 'real', box: '200', slab: false, turn: 1 }, here: 'On the largest scale every place looks like every other.', over: 'One step more. Is perhaps our place in the universe a special one?', shots: [
        { title: 'No middle', say: 'Each bright spot is a crowd of galaxies. Take a large enough cube from here or from there, and you cannot tell them apart. There is no middle and no edge that anybody has ever seen. We live just anywhere.', play: false, cam: { az: 32, el: 17, dist: 1, turn: 3 }, show: ['dense', 'rms'], holds: r => +r.dense > 4 },
        { title: 'It remains an assumption', say: 'That is no proof. Behind what we can see it may be different, and nobody will ever look there. But because the assumption has always worked so far, a child with a pendulum can find out something about the whole universe.', set: { slab: true }, play: false, cam: { az: 8, el: 8, dist: 0.9, turn: 2 }, show: ['dense'], holds: r => +r.dense > 4 },
      ] },
    ],
    yours: { text: 'Cut a thin slice from the box and compare its left with its right side. Can you find a difference that counts?', keys: ['slab', 'box', 'age'] },
    deep: `The number that fixes the distances in the pattern of an atom is called the fine-structure constant:

$$\\alpha = \\frac{e^2}{4\\pi\\varepsilon_0\\hbar c} \\approx \\frac{1}{137}$$

It is a pure number, without metres or seconds. If it were different somewhere, everyone would notice, whatever units they use.

There is an unexpected witness from our own Earth. In Oklo in Gabon a natural nuclear reactor ran about two billion years ago, in a layer rich in uranium. From what it left behind you can tell how nuclei reacted at that time. The constant can have changed by less than about one part in ten million since then.

Some groups have reported small differences in the sky, others could not confirm them. So the search goes on. It would be one of the greatest discoveries of all if anything were found.

That no place and no direction is special is called the cosmological principle. Of course it is not true in the small: here is a planet, there is nothing. It is meant only for cubes several hundred million light-years wide. Today it is being tested more and more sharply, and there are a few observations that do not fit perfectly, for example unusually large structures. Whether that means anything is not decided.

According to Emmy Noether the assumption has a price that we like to pay: if the laws are the same everywhere and at all times, momentum and energy are preserved.`,
    ask: { q: 'How can we know that atoms in distant galaxies are like ours?', a: ['A probe has been there', 'Their light shows the same pattern of colours', 'We simply assume it'], right: 1, why: 'Every kind of atom has its own pattern, set by the charge and mass of the electron. The same pattern means the same atoms.' },
    src: ['apollo15', 'wilczynska', 'oklo', 'homog', 'noether', 'codata', 'colin'],
    sums: [['1971', 'apollo15'], ['more than 300 years', 1971 - 1638], ['Thirteen billion', 'wilczynska'], ['about 13 billion', 'wilczynska'], ['one part in ten thousand', 'wilczynska'], ['about two billion', 'oklo'], ['one part in ten million', 'oklo'], ['several hundred million', 'homog']],
    also: ['atoms-glow', 'universe-grew-a-web', 'air-and-the-ball'],
  },
] satisfies Connection[] as Connection[]
