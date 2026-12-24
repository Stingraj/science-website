import * as K from '../constants'
import type { Connection } from '../types'
const fall = Math.sqrt((3 * Math.PI) / (32 * K.G * (K.sun.M / ((4 / 3) * Math.PI * K.sun.R ** 3)))), kms = (m: number, r: number) => Math.sqrt((K.G * m) / r) / 1e3
export default [
  {
    id: 'what-stars-are-made-of', theme: 'sky', title: 'How we know what stars are made of', level: 1,
    line: 'Nobody has ever been to a star. And yet we know its ingredients better than those of many a soup.',
    thread: 'Every kind of atom takes only its own colours out of the light. Read the gaps, and you know the atoms.',
    acts: [
      { lab: 'rainbow', set: { view: 'drop', light: 'white', b: 0.86, k: 1, liq: 'water', nm: 650, sun: 15, cone: true }, here: 'White light is a mixture that can be taken apart.', shots: [
        { title: 'Take light apart', say: 'A ray of sunlight enters a drop of water. Each colour is bent a little differently, and out come all of them side by side. White was never one colour, it is all of them together.', cam: { az: 7, el: 6, dist: 1, turn: 1.5 }, show: ['red', 'violet'], holds: r => +r.red > +r.violet },
        { title: 'Something is missing', say: 'In 1814 Joseph Fraunhofer looked at the colours of the Sun more closely than anyone before. There were thin dark lines in them, hundreds, always in the same places. Someone had taken colours out.', cam: { at: 'Red', az: 12, el: 8, dist: 0.42, turn: 1.5 }, show: ['n'], holds: r => +r.red > +r.violet },
      ] },
      { lab: 'atom', set: { mode: 'orbital', n: 3, l: 1, m: 0, Z: 1, count: 60000, cut: false, axes: false }, here: 'Hydrogen has red light of exactly one kind.', over: 'Who steals colours from the Sun? Go into an atom of its gas.', shots: [
        { title: 'A code of steps', say: 'Hydrogen. Its electron can only sit on certain steps. If it drops from the third to the second, light of {w} comes out, a deep red. It swallows exactly the same light when it climbs up.', cam: { az: 50, el: 20, dist: 1, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /656/.test(String(r.w)) },
        { title: 'Another atom, another code', say: 'Put twice the charge into the nucleus, and all the steps lie elsewhere. The same drop now makes {w}. So every kind of atom has its own pattern of lines, like a fingerprint.', set: { Z: 2, l: 2 }, cam: { az: 10, el: 14, dist: 0.9, turn: 3 }, show: ['w', 'E'], chart: 'lev', holds: r => /164/.test(String(r.w)) },
      ] },
      { lab: 'stars', set: { dist: 3260, naked: false, mass: 1, radii: true, names: true, real: true }, here: 'Thousands of stars, sorted by colour and brightness.', over: 'With this key one can go out and read all the stars.', shots: [
        { title: 'All of them, sorted', say: 'Here are {n} stars, sorted by colour and brightness. Their light alone tells us how hot they are, how fast they move and what they consist of.', cam: { az: 9, el: 7, dist: 1, turn: 1.5 }, show: ['n'], chart: 'cl', holds: r => +r.n > 2e4 },
        { title: 'Mostly hydrogen', say: 'In 1925 Cecilia Payne found out that stars are almost entirely hydrogen and helium. An older colleague thought this impossible, and she had to weaken the sentence. A few years later he agreed with her.', cam: { at: 'The Sun', az: 16, el: 8, dist: 0.6, turn: 2 }, tags: [['The Sun', 'The Sun']], holds: r => +r.n > 2e4 },
      ] },
    ],
    yours: { text: 'Let the electron fall from other steps. Which drops of hydrogen give light that you can see?', keys: ['n', 'Z'] },
    deep: `In 1835 the philosopher Auguste Comte wrote that we could never learn what the stars are made of. In 1859 Gustav Kirchhoff and Robert Bunsen held salts into a flame and saw that each element gives off its own bright lines. The dark lines in sunlight lay in the same places.

The lines of hydrogen follow a simple rule:

$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{2^2} - \\frac{1}{n^2}\\right)$$

With $n = 3$ this gives 656 nanometres. The Swiss teacher Johann Balmer found the rule in 1885 by playing with numbers. Why it holds was only explained by quantum physics.

The strength of a line does not simply tell how much of an element there is. It also depends on the temperature, because the electrons first have to sit on the right step. In the light of the Sun the lines of iron and calcium stand out, while those of hydrogen look rather modest. This misled everybody. Payne calculated the influence of heat, and only then did hydrogen turn out to be by far the most common.

By weight the outer Sun is about 74 percent hydrogen and 24 percent helium. All the rest together makes little more than one percent.`,
    ask: { q: 'Why are there dark lines in sunlight?', a: ['Dust on the telescope', 'Atoms in the outer layers swallow exactly their own colours', 'The Sun does not make these colours at all'], right: 1, why: 'The hot depth of the Sun gives off all colours. On the way out the atoms take away those that fit their steps.' },
    src: ['payne', 'fraunhofer', 'asplund', 'astro', 'hyg'],
    sums: [['Thousands of stars', 'hyg'], ['1814', 'fraunhofer'], ['hundreds, always', 'fraunhofer'], ['1925', 'payne'], ['1835', 'astro'], ['1859', 'astro'], ['656 nanometres', 1e9 / (1.0967758e7 * (1 / 4 - 1 / 9))], ['1885', 'astro'], ['about 74 percent', 'asplund'], ['24 percent', 'asplund'], ['one percent', 'asplund']],
    also: ['atoms-glow', 'sorting-the-stars', 'rainbow-at-42'],
  },
  {
    id: 'gas-from-the-sun', theme: 'sky', title: 'The gas found in the Sun first', level: 1,
    line: 'Helium was discovered 150 million kilometres away, a quarter of a century before anyone found it on Earth.',
    thread: 'A yellow line, the ash of the Sun and the gas in a balloon: it is always the same small, stubborn atom.',
    acts: [
      { lab: 'emwave', set: { view: 'wave', lam: 5.8756e-7, pol: 0, mag: true }, here: 'A yellow line that fitted no known element.', shots: [
        { title: 'A line too many', say: 'Yellow light of {len}. In 1868 astronomers saw it at the edge of the Sun during an eclipse. No element known at that time gave off this colour. So they named a new one after the Sun: helium.', cam: { turn: 1.5 }, show: ['band', 'len'], holds: r => /visible/i.test(String(r.band)) && /58[78]/.test(String(r.len)) },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'The Sun makes helium out of hydrogen.', over: 'What is this gas doing in the Sun? It is being made there.', shots: [
        { title: 'The ash of the Sun', say: 'Deep inside, four hydrogen nuclei become one of helium, and a little mass turns into light. Every second the Sun burns about 600 million tonnes of hydrogen this way. Helium is its ash.', play: false, cam: { az: 14, el: 20, dist: 0.75, turn: 3 }, show: ['st', 'now'], holds: r => r.st === 'Main sequence' && /helium/i.test(String(r.now)) },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'u238', up: 'deep', stable: true, pace: 0.25 }, here: 'Every alpha particle is a helium nucleus.', over: 'On Earth it was found in 1895, of all places in a piece of uranium ore.', shots: [
        { title: 'Born in rock', say: 'Uranium throws out {how}. It catches two electrons on its way, and that is a helium atom. Practically all the helium in balloons and hospital scanners was made like this, in rock, over billions of years.', reset: true, play: false, cam: { at: 'Uranium-238', az: 60, el: 40, dist: 0.55, turn: 3 }, show: ['now', 'how', 'q'], holds: r => /helium nucleus/.test(String(r.how)) },
        { title: 'So tightly bound', say: 'Why just helium? Its two protons and two neutrons hold together extremely well for so small a nucleus. It is easier to throw out this finished parcel than single pieces.', play: false, cam: { at: 'Helium-4', az: 40, el: 30, dist: 0.5, turn: 3 }, show: ['he'], holds: r => Math.abs(+r.he - 7.074) < 0.01 },
      ] },
      { lab: 'gas', set: { gas: 'he', n: 500, T: 300, x: 1, iso: true, start: 'equil' }, here: 'Light atoms are fast, and some escape into space.', over: 'And why is there hardly any of it in our air?', shots: [
        { title: 'Too fast to stay', say: 'Helium at room temperature. Its atoms are light, so they fly at {v:3} metres per second, more than twice as fast as those of air. High up the fastest ones leave the Earth and never come back.', reset: true, speed: 0.4, cam: { az: 14, el: 17, dist: 0.95, turn: 3 }, show: ['v', 'T'], holds: r => +r.v > 1250 && +r.v < 1480 },
        { title: 'A gas we lose', say: 'What gets out of a balloon rises and is lost for good. New helium is made in the rock, but terribly slowly. So hospitals catch it again after use. Other noble gases can be taken from the air. For helium that would be far too expensive.', cam: { az: 60, el: 14, dist: 0.75, turn: 3 }, show: ['v'], holds: r => +r.v > 1250 && +r.v < 1480 },
      ] },
    ],
    yours: { text: 'Fill the box with neon, argon or xenon. Which gas is the slowest at the same temperature?', keys: ['gas', 'T'] },
    deep: `The line was seen by several people. Jules Janssen observed the glowing gas at the edge of the Sun during the eclipse in India in August 1868, and Norman Lockyer looked at it from England without any eclipse. He was convinced that the yellow line belonged to an unknown element, and many colleagues made fun of him.

In 1895 William Ramsay treated a uranium mineral with acid and collected the gas that bubbled out. In its light there was the yellow line. In 1908 Ernest Rutherford and Thomas Royds proved that alpha particles are helium: they let them pass through very thin glass into an empty tube and after some days found the line there.

The Sun turns about 600 million tonnes of hydrogen into 596 million tonnes of helium every second. The missing 4 million tonnes are the light we live on:

$$E = mc^2$$

Even so, most helium in the universe is older than all stars. It was made in the first minutes after the beginning. About a quarter of all ordinary matter is helium.`,
    ask: { q: 'Where does the helium in a balloon come from?', a: ['From the Sun', 'From radioactive decay in rock', 'It is filtered out of sea water'], right: 1, why: 'Alpha particles from uranium and thorium become helium atoms. They collect in the same rock layers as natural gas and are taken out together with it.' },
    src: ['lockyer', 'ramsay', 'rutherfordroyds', 'astro', 'nubase', 'usgshe'],
    sums: [['150 million kilometres', K.AU / 1e3], ['a quarter of a century', 'ramsay'], ['1868 astronomers', 'lockyer'], ['600 million tonnes of hydrogen this', K.sun.L / (0.0071 * K.c ** 2) / 1e3], ['1895, of', 'ramsay'], ['over billions of years', 'usgshe'], ['1868, and', 'lockyer'], ['1895 William', 'ramsay'], ['1908', 'rutherfordroyds'], ['600 million tonnes of hydrogen into', K.sun.L / (0.0071 * K.c ** 2) / 1e3], ['596 million', (K.sun.L / (0.0071 * K.c ** 2) - K.sun.L / K.c ** 2) / 1e3], ['4 million tonnes', K.sun.L / K.c ** 2 / 1e3], ['a quarter of all', 'astro']],
    also: ['atoms-glow', 'uranium-to-lead', 'life-of-the-sun'],
  },
  {
    id: 'looking-at-the-past', theme: 'sky', title: 'Looking at the past', level: 1,
    line: 'You have never seen the sky as it is. You only see how it was, and for each star at a different time.',
    thread: 'Light needs time. The further you look, the older is what you see, right to the edge of what can be seen.',
    acts: [
      { lab: 'solar', set: { focus: 'earth', scale: 'readable', date: '2027-03-01', rate: 0.0417, orbits: true, labels: true, small: false, craft: false, belt: false, stars: true }, here: 'Even sunlight is more than eight minutes old.', shots: [
        { title: 'Eight minutes', say: 'The light of the Sun needs more than eight minutes to reach us. If it went out now, you would notice nothing until this film is long over.', cam: { az: -20, el: 14, dist: 1.1, turn: 4 }, show: ['where'], holds: r => r.where === 'Earth' },
        { title: 'Four hours', say: 'Neptune. From here light takes {lt:3} minutes to us, about four hours. A question to a space probe and its answer: that is a whole working day.', set: { focus: 'neptune' }, cam: { az: 150, el: 12, dist: 1, turn: 4 }, show: ['lt', 'dE'], holds: r => +r.lt > 235 && +r.lt < 262 },
      ] },
      { lab: 'sky', set: { con: 'Ori', away: 0, lim: 6, lines: true, names: true, rods: true, mw: true }, here: 'One picture in the sky, many different times.', over: 'Go on to the stars. There the hours turn into centuries.', shots: [
        { title: 'Orion never was', say: 'The nearest star of this figure is {near:2} light-years away, the furthest {far:3}. So its light set out at quite different times. You see all of it at once, but it never was like this at one moment.', cam: { dist: 1, turn: 0.3 }, show: ['near', 'far'], chart: 'dist', holds: r => +r.far > 20 * +r.near },
        { title: 'From the side', say: 'Leave the Earth, and the picture falls apart. Light from the furthest of these stars started long before the Middle Ages ended.', ramp: { away: [0, 0.9] }, cam: { dist: 1, turn: 0 }, show: ['d', 'far'], secs: 12, holds: r => +r.d > 50 && +r.far > 1500 && +r.far < 2300 },
      ] },
      { lab: 'cosmos', set: { age: 13.8, grow: true, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'The most distant light is over thirteen billion years old.', over: 'And now as far as any telescope can see.', shots: [
        { title: 'Back in time', say: 'We only have to look further out to look further back. The universe becomes smaller and more even. Its web of galaxies is undone, thread by thread.', ramp: { age: [13.8, 1.5] }, play: false, cam: { az: 45, el: 16, dist: 1, turn: 2 }, show: ['age', 'size'], chart: 'size', secs: 13, holds: r => +r.size < 30 },
        { title: 'The oldest galaxy', say: 'The most distant galaxy confirmed up to 2026 shines from a time when the universe was 280 million years old. All lengths have since become about fifteen times larger, and with them the waves of its light.', set: { age: 0.28, grow: false }, play: false, cam: { az: 90, el: 18, dist: 0.9, turn: 2 }, show: ['age', 'z', 'size'], holds: r => +r.z > 13.5 && +r.z < 15.5 },
      ] },
    ],
    yours: { text: 'Choose your own star picture. Which one consists of stars that really belong together?', keys: ['con', 'away'] },
    deep: `In 1676 the Danish astronomer Ole Rømer noticed that a moon of Jupiter seemed to be late whenever Jupiter was far from us. From this he concluded that light does not arrive at once, it needs time.

A light-year is the way light covers in a year, about 9.5 trillion kilometres. The nearest star after the Sun is 4.2 light-years away, the Andromeda galaxy 2.5 million. You can see it with the naked eye, and its light started when there were no modern humans yet.

For very distant galaxies “how far” is a tricky question, because space has expanded while the light was under way. That is why astronomers state the redshift $z$. All waves have become longer by the factor

$$1 + z = \\frac{\\text{size today}}{\\text{size then}}$$

For the galaxy MoM-z14 the James Webb telescope measured $z = 14.44$. Its light has been on the way for about 13.5 billion years.

Even further back there is a wall of light: the afterglow of the time when the universe became transparent, about 380,000 years after the beginning. Behind it nothing can be seen with light. Perhaps one day with gravitational waves.`,
    ask: { q: 'A star is 500 light-years away. It explodes tonight. When will it be seen on Earth?', a: ['Tonight', 'In 500 years', 'Never'], right: 1, why: 'The light still has to travel the whole way. If we see an explosion tonight, it happened 500 years ago.' },
    src: ['momz14', 'plancksat', 'hyg', 'planets', 'romer', 'astro'],
    sums: [['14.44', 'momz14'], ['more than eight minutes old', K.AU / K.c / 60], ['more than eight minutes to', K.AU / K.c / 60], ['about four hours', (30 * K.AU) / K.c / 3600], ['centuries', 'hyg'], ['over thirteen billion', 'momz14'], ['2026', 'momz14'], ['280 million', 'momz14'], ['about fifteen times', 15.44], ['1676', 'romer'], ['about 9.5 trillion', K.ly / 1e3], ['4.2 light-years', 4.2465], ['2.5 million', 'astro'], ['about 13.5 billion', 'momz14'], ['380,000 years', 'plancksat'], ['500 light-years', 500], ['In 500 years', 500], ['500 years ago', 500]],
    also: ['solar-system-is-empty', 'orion-is-not-a-picture', 'everything-moves-away'],
  },
  {
    id: 'sun-does-not-fall-in', theme: 'sky', title: 'Why the Sun does not fall in', level: 2,
    line: 'Without resistance the Sun would collapse in less than half an hour. For billions of years something has held it up.',
    thread: 'It is the same thing that keeps a bicycle tyre round: fast particles drumming against each other.',
    acts: [
      { lab: 'gas', set: { gas: 'ar', n: 500, T: 300, x: 1, iso: true, start: 'equil' }, here: 'Pressure is nothing but countless small hits.', shots: [
        { title: 'Drumming', say: 'Atoms in a box. None of them stands still. They fly at {v:3} metres per second and drum against the walls. Countless small hits together make a push: the pressure.', reset: true, skip: 9, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['v', 'P'], holds: r => +r.v > 380 && +r.v < 480 },
        { title: 'Hotter pushes harder', say: 'Make the gas three times as hot, and it pushes three times as hard. Remember this. A star lives by nothing else.', set: { T: 900 }, skip: 9, cam: { az: 40, el: 16, dist: 0.9, turn: 2 }, show: ['P', 'T'], chart: 'p', holds: r => +r.T > 750 },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'Gravity pulls in, hot gas pushes out, and both are equal.', over: 'Now take a ball of gas so heavy that its own weight presses it together.', shots: [
        { title: 'A standoff', say: 'The Sun. Every layer carries everything that lies on top of it. In the centre it is 15 million degrees hot, and the hot gas pushes back just as hard as the weight presses. So nothing moves.', play: false, cam: { az: 14, el: 20, dist: 0.72, turn: 3 }, show: ['st', 'T'], holds: r => r.st === 'Main sequence' },
        { title: 'It regulates itself', say: 'If the centre burned too fast, it would become hotter, swell and cool down again. If too slowly, it would be pressed together and heat up. That is why the Sun has been shining so steadily for more than four billion years.', play: false, cam: { az: 50, el: 14, dist: 0.9, turn: 3 }, show: ['L', 'life'], chart: 'L', holds: r => r.st === 'Main sequence' && Math.abs(+r.L - 1) < 0.1 },
        { title: 'When the fuel runs out', say: 'But the supply is not endless. In a very heavy star the heat finally gives out, all at once. Then the centre falls in, in less than a second. What you see is the rest flying apart.', set: { m: 25 }, ramp: { f: [0.755, 0.79] }, play: false, cam: { az: 20, el: 20, dist: 2.4, turn: 2 }, show: ['st', 'now'], holds: r => /upernova|collapse/i.test(String(r.st)) },
      ] },
      { lab: 'blackhole', set: { M: 10, dist: 22, inc: 12, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false }, here: 'Here nothing pushes back any more.', over: 'And if there is nothing at all left that could push back?', shots: [
        { title: 'Nobody pushes back', say: 'Then gravity wins for good. A black hole of {p.M} Suns is only about 60 kilometres across. No pressure in the world could hold it up, because pressure is energy too, and energy has weight.', cam: { az: 16, el: 12, dist: 1, turn: 2 }, show: ['rs'], holds: (r, p) => +p.M === 10 },
      ] },
    ],
    yours: { text: 'Build a star with a different mass. How long does its balance last?', keys: ['m', 'f'] },
    deep: `The balance between weight and pressure is called hydrostatic equilibrium. For a thin layer at the distance $r$ from the centre,

$$\\frac{dP}{dr} = -\\frac{G\\,M(r)\\,\\rho}{r^2}$$

If you switched off the pressure, the Sun would fall together in about 30 minutes. That it has not changed noticeably for ages shows how exactly the two sides balance.

There is something strange about stars: when they lose energy, they become hotter. The gas is pressed together, and gravity delivers more heat than was lost. So a star without fuel does not simply cool, it shrinks and heats up until a new fuel ignites.

At very high density another kind of pressure takes over, one that needs no heat. No two electrons can be in the same state. Squeezed together they have to move faster and faster. That holds up white dwarfs, up to about 1.4 times the mass of the Sun. For neutrons it is similar, up to a little more than twice the mass of the Sun. Beyond that nothing is known that could stop the fall.`,
    ask: { q: 'What holds the Sun up against its own weight?', a: ['A solid core', 'The pressure of its hot gas', 'Its rotation'], right: 1, why: 'The Sun is gas right to the centre. Only the hot, dense gas inside pushes against the weight of the layers above.' },
    src: ['astro', 'chandra35', 'fonseca', 'phys1'],
    sums: [['less than half an hour', fall / 3600], ['For billions of years', 'astro'], ['three times as hot', 900 / 300], ['three times as hard', 900 / 300], ['15 million degrees', 'astro'], ['more than four billion', 'astro'], ['less than a second', 'astro'], ['about 60 kilometres', (4 * K.G * 10 * K.sun.M) / K.c ** 2 / 1e3], ['about 30 minutes', fall / 60], ['about 1.4 times', 'chandra35'], ['twice the mass', 'fonseca']],
    also: ['what-is-pressure', 'life-of-the-sun', 'how-a-star-explodes'],
  },
  {
    id: 'siren-and-universe', theme: 'sky', title: 'The siren and the universe', level: 1,
    line: 'An ambulance drives past, and its tone drops. The same thing tells us that the universe is growing.',
    thread: 'Whatever comes towards you sends its waves closer together, whatever leaves draws them apart.',
    acts: [
      { lab: 'relativity', set: { scene: 'stars', b: 0, dop: true, beam: true, dist: '4.2465' }, here: 'Ahead the light turns blue, behind it turns red.', shots: [
        { title: 'You know the sound', say: 'An ambulance comes closer and its siren sounds high. It passes, and the tone drops. In front the waves are pushed together, behind they are drawn apart. Here you are standing still, and nothing happens.', cam: { dist: 1, turn: 0 }, show: ['dop', 'back'], holds: r => Math.abs(+r.dop - 1) < 0.01 },
        { title: 'Light does it too', say: 'Now fly, up to half the speed of light. Light from ahead beats {dop:3} times as fast and looks bluer. Light from behind has only {back:2} times its beat and looks redder.', ramp: { b: [0, 0.5] }, cam: { dist: 1, turn: 0 }, show: ['dop', 'back'], secs: 13, holds: r => Math.abs(+r.dop - 1.732) < 0.01 && Math.abs(+r.back - 0.577) < 0.01 },
      ] },
      { lab: 'exoplanets', set: { x: 'period_days', y: 'radius_rjup', z: 'star_temperature_k', year: 2030, method: 'RV', solar: true, size: 5 }, here: 'A star that sways gives away its planet.', over: 'With this trick you can measure how a star moves, even very slowly.', shots: [
        { title: 'Swaying stars', say: 'A planet pulls its star a little to and fro. So the starlight becomes a trace bluer, then redder, then bluer again. In 1995 the first planet of a star like our Sun was found this way.', cam: { az: 20, el: 20, dist: 0.95, turn: 2 }, show: ['n'], holds: (r, p) => p.method === 'RV' && +r.n > 100 },
        { title: 'Slower than walking', say: 'Jupiter makes our Sun sway at only 12 metres per second. The Earth manages 9 centimetres per second. The best instruments are now coming close to that, over a distance of many light-years.', cam: { at: 'Jupiter', az: 25, el: 14, dist: 0.7, turn: 2 }, tags: [['Jupiter', 'Jupiter']], holds: (r, p) => p.method === 'RV' },
      ] },
      { lab: 'cosmos', set: { age: 5.9, grow: true, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'The light of all distant galaxies is stretched.', over: 'Long before that, people had pointed such instruments at the galaxies. Nearly all were redder.', shots: [
        { title: 'Everything redder', say: 'The further away a galaxy is, the redder its light. In 1929 Edwin Hubble drew the line through the points. But we are not the centre. Space itself grows between the galaxies, everywhere.', ramp: { age: [5.9, 13.8] }, play: false, cam: { az: 60, el: 20, dist: 1.1, turn: 2 }, show: ['age', 'size'], chart: 'size', secs: 13, holds: r => +r.age > 13.5 },
        { title: 'Stretched on the way', say: 'So this is not quite the siren. The galaxies hardly move through space. The wave is stretched while it is on its way. Light that left at this moment, {age:2} billion years after the beginning, has doubled its length.', set: { age: 5.9 }, play: false, cam: { az: 90, el: 18, dist: 0.9, turn: 2 }, show: ['z', 'size'], holds: r => Math.abs(+r.z - 1) < 0.1 },
      ] },
    ],
    yours: { text: 'Fly faster through the stars. At which speed does the light ahead beat ten times as fast?', keys: ['b', 'dop', 'beam'] },
    deep: `Christian Doppler described the effect in 1842. Three years later it was tested with trumpeters on a railway wagon and musicians with a good ear beside the track.

For light and speeds that are small compared with that of light, the shift is simply

$$\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}$$

An ambulance at 50 kilometres an hour shifts its tone by about 4 percent, more than half a semitone up and then down. For light the same speed changes the wave by only 46 parts in a billion.

For distant galaxies the redshift means something different. The expansion of space stretches the wave during the whole flight. Observers inside our galaxy see that some neighbours, such as Andromeda, even come closer. There gravity is stronger than the expansion.

The Belgian priest and physicist Georges Lemaître had explained the connection already in 1927, two years before Hubble’s famous diagram. And Vesto Slipher had measured the first shifts from 1912 on. How fast the universe expands today is still being argued about: two good methods give 67 and 73 kilometres per second for each megaparsec, and nobody knows why they differ.`,
    ask: { q: 'Why is the light of distant galaxies redder?', a: ['They consist of red stars', 'Space has grown while the light was on its way', 'Dust colours it red'], right: 1, why: 'Together with space the waves have become longer. Dust makes light redder as well, but it does not shift the lines of the atoms.' },
    src: ['hubble', 'lemaitre', 'mayor', 'doppler', 'plancksat', 'shoes', 'espresso'],
    sums: [['half the speed of light', 0.5], ['1995', 'mayor'], ['12 metres per second', 1e3 * kms(K.sun.M, 5.2044 * K.AU) * (K.jupiter.M / K.sun.M)], ['9 centimetres', 1e5 * kms(K.sun.M, K.AU) * (K.earth.M / K.sun.M)], ['many light-years', 'espresso'], ['1929', 'hubble'], ['1842', 'doppler'], ['50 kilometres an hour', 50], ['about 4 percent', (50 / 3.6 / 343) * 100], ['46 parts', (50 / 3.6 / K.c) * 1e9], ['parts in a billion', 1e9], ['1927', 'lemaitre'], ['1912', 'hubble'], ['67 and', 'plancksat'], ['73 kilometres', 'shoes']],
    also: ['near-light-speed', 'everything-moves-away', 'other-worlds'],
  },
  {
    id: 'unseen-weight', theme: 'sky', title: 'The weight nobody sees', level: 2,
    line: 'Five sixths of all matter is missing from every photograph. We only know it from its pull.',
    thread: 'The speed of an orbit tells how much mass lies inside it. In galaxies this sum does not come out.',
    acts: [
      { lab: 'solar', set: { focus: 'earth', scale: 'readable', date: '2027-03-01', rate: 7, orbits: true, labels: true, small: false, craft: false, belt: false, stars: true }, here: 'Further out the planets are slower.', shots: [
        { title: 'Near means fast', say: 'The Earth races around the Sun at {v:3} kilometres per second. It has to, or it would fall in. The closer a planet is, the stronger the pull and the faster it must be.', cam: { az: 10, el: 30, dist: 1, turn: 2 }, show: ['where', 'v'], holds: r => +r.v > 29 && +r.v < 30.5 },
        { title: 'Far means slow', say: 'Neptune, thirty times further out, ambles along at {v:2} kilometres per second. That fits exactly, because nearly all the mass sits in the middle, in the Sun.', set: { focus: 'neptune' }, cam: { az: 240, el: 14, dist: 1, turn: 3 }, show: ['where', 'v'], holds: r => +r.v > 5.2 && +r.v < 5.6 },
      ] },
      { lab: 'galaxy', set: { type: 'barred', arms: 2, pitch: 15, kind: 'wave', dark: false, sun: true, neb: true, n: '60000' }, here: 'In a galaxy the outer stars are too fast.', over: 'Then it should be the same in a whole galaxy: slower and slower towards the edge.', shots: [
        { title: 'What we expected', say: 'Our galaxy, with only the mass that shines: stars and gas. Far outside a star would have to move at {v2:3} kilometres per second, and even slower further out.', cam: { az: 40, el: 24, dist: 0.8, turn: 2 }, show: ['v', 'v2'], chart: 'rot', holds: r => +r.v2 < 190 },
        { title: 'What we see', say: 'What is measured is this: {v2:3} kilometres per second. The curve hardly drops. At such a speed the stars should long have flown off. Something holds them that does not shine.', set: { dark: true }, cam: { az: 60, el: 16, dist: 0.7, turn: 2 }, show: ['v', 'v2'], chart: 'rot', holds: r => +r.v2 > 195 },
      ] },
      { lab: 'cosmos', set: { age: 1, grow: false, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'Without dark matter there would be no web of galaxies.', over: 'Perhaps we are only mistaken about gravity? Then look at the very large.', shots: [
        { title: 'The skeleton of the world', say: 'After the beginning matter was spread almost evenly. That galaxies could form in time only works out if there is a lot of matter that light cannot push away. It made the threads, and the gas fell in later.', ramp: { age: [1, 13.8] }, play: false, cam: { az: 45, el: 14, dist: 0.85, turn: 2.5 }, show: ['age', 'dense'], chart: 'dense', secs: 13, holds: r => +r.dense > 10 },
      ] },
      { lab: 'particles', set: { view: 'table', anti: false, who: 'none', re: 'beta', lq: 2 }, here: 'None of the known particles fits.', over: 'So what is it? Look at the list of everything we know.', shots: [
        { title: 'Not on the list', say: 'These are the {n} known particles. None of them fits. Neutrinos would come closest, but they are too light and too fast. For decades people have searched deep under mountains. So far nothing has been found.', cam: { turn: 0.5 }, show: ['n'], holds: r => +r.n === 17 },
      ] },
    ],
    yours: { text: 'Go to different places in the galaxy. How much mass lies inside your orbit, with and without dark matter?', keys: ['dark', 'at', 'type'] },
    deep: `For a circular orbit the pull of the mass inside keeps the body on its path:

$$v = \\sqrt{\\frac{G\\,M(r)}{r}}$$

If all the mass sits in the middle, the speed falls with the square root of the distance. If it stays the same out to great distances, the mass inside must grow with the distance.

In 1933 Fritz Zwicky noticed that the galaxies in a cluster move much too fast. In the 1970s Vera Rubin and Kent Ford measured one galaxy after another, and the curves always remained flat. Radio astronomers saw the same even far outside the visible disc.

Today there are several independent hints: the hot gas in clusters, the bending of light, the pattern in the afterglow of the beginning. All lead to nearly the same amount, about five times as much dark as ordinary matter.

There are also attempts to change the law of gravity instead. For single galaxies this works surprisingly well, for clusters and for the early universe badly so far. As long as nobody has caught a dark particle, the question remains open. That is worth saying honestly: we know how much it weighs, not what it is.`,
    ask: { q: 'What first gave dark matter away?', a: ['Dark spots in photographs', 'Stars and galaxies that move too fast for the visible mass', 'A signal from an underground detector'], right: 1, why: 'All the evidence so far comes from gravity. A direct signal of a particle is still missing.' },
    src: ['rubin', 'zwicky', 'plancksat', 'lz', 'planets', 'pdg'],
    sums: [['Five sixths', 0.12 / (0.12 + 0.02237)], ['thirty times further', 30.07], ['For decades', 'lz'], ['1933', 'zwicky'], ['1970s', 'rubin'], ['about five times', 0.265 / 0.0493]],
    also: ['weight-nobody-sees', 'universe-grew-a-web', 'seventeen-pieces'],
  },
  {
    id: 'telescope-must-freeze', theme: 'sky', title: 'The telescope that must freeze', level: 1,
    line: 'To see the first galaxies you need a mirror far colder than any winter on Earth. The reason is the glow of the mirror itself.',
    thread: 'Everything warm shines. So whoever wants to see faint warmth must be cold.',
    acts: [
      { lab: 'glow', set: { view: 'body', T: 310, old: false }, here: 'You too shine, only not visibly.', shots: [
        { title: 'You shine', say: 'Every body gives off light, you as well. At {T:3} kelvin the brightest wave is {peak:2} nanometres long. Eyes cannot see that, thermal cameras can.', cam: { dist: 1.1 }, show: ['T', 'peak'], holds: r => +r.peak > 9000 && +r.peak < 9700 },
        { title: 'Colder, darker', say: 'Now think of something ten times colder. It then shines ten thousand times more weakly, and at far longer waves. Only then does it stop dazzling itself.', cam: { at: 'Curve', dist: 1.4 }, show: ['P'], holds: r => +r.P > 450 && +r.P < 580 },
      ] },
      { lab: 'missions', set: { craft: 'jwst', explode: 0, person: true, sun: 40, spin: false }, here: 'A mirror of gold in the shade of a sail.', over: 'Now build a telescope for exactly this kind of light. It must not glow itself.', shots: [
        { title: 'A golden eye', say: 'The James Webb telescope. Its mirror is 6.5 metres wide, made of eighteen pieces. It is coated with gold, because gold reflects infrared light almost perfectly.', cam: { az: 10, el: 30, dist: 0.6, turn: 4 }, show: ['w', 'parts'], holds: (r, p) => p.craft === 'jwst' },
        { title: 'Always in the shade', say: 'Below it is a sunshield as big as a tennis court, with five layers thinner than a hair. On the sunny side one could almost boil water, on the other side it is 230 degrees below zero.', set: { sun: 150 }, cam: { az: 150, el: 8, dist: 0.85, turn: 4 }, show: ['light', 'au'], holds: r => +r.light > 1250 && +r.light < 1420 },
      ] },
      { lab: 'cosmos', set: { age: 0.28, grow: false, mix: 'real', box: '100', slab: false, turn: 1 }, here: 'The first light is stretched into the infrared.', over: 'And why go to all this trouble? Because the light of the first galaxies has become heat radiation.', shots: [
        { title: 'Stretched light', say: 'The first stars shone blue and ultraviolet. But since then space has become about fifteen times as large. Out of ultraviolet light has come infrared. For our eyes the first galaxies are dark.', play: false, cam: { az: 60, el: 18, dist: 1, turn: 2 }, show: ['age', 'z', 'size'], holds: r => +r.z > 13.5 && +r.z < 15.5 },
        { title: 'What it found', say: 'And the cold mirror found more than expected: bright galaxies when the universe was not even three hundred million years old. How they could grow so fast is an open question.', ramp: { age: [0.28, 2] }, play: false, cam: { az: 90, el: 14, dist: 0.8, turn: 2 }, show: ['age', 'dense'], secs: 12, holds: r => +r.age > 1.9 },
      ] },
    ],
    yours: { text: 'Take the telescope apart. Which part sits on the warm side, and which on the cold one?', keys: ['explode', 'sun', 'craft'] },
    deep: `Two laws are at work. The brightest wavelength becomes longer as a body cools, and its total radiation falls with the fourth power of the temperature:

$$\\lambda_\\text{max} = \\frac{2.898\\ \\text{mm·K}}{T}, \\qquad P = \\sigma T^4$$

A mirror at room temperature would shine at about 10 micrometres and drown everything Webb wants to see. At around 40 kelvin its own glow has moved far beyond the range of the cameras. One of the instruments must be even colder, under 7 kelvin, and has a refrigerator with helium for it.

The telescope keeps 1.5 million kilometres from the Earth, at a place where Sun and Earth always stand on the same side. So one single shield keeps out both.

The most important light of hydrogen has a wavelength of 121.6 nanometres. For a galaxy with the redshift 14.44 it arrives at 1.88 micrometres, in the infrared, where our eyes see nothing. The Hubble telescope, warm and with a smaller mirror, could not see that far. It was a brilliant success, but the first few hundred million years remained hidden from it.`,
    ask: { q: 'Why must an infrared telescope be cold?', a: ['So that it lasts longer', 'Because it would otherwise outshine the faint light with its own glow', 'Because mirrors shrink in the cold'], right: 1, why: 'Everything warm gives off infrared light. A warm telescope would be like a camera with a glowing housing.' },
    src: ['webb', 'momz14', 'planets', 'si'],
    sums: [['ten times colder', 10], ['ten thousand times', 10 ** 4], ['6.5 metres', 'webb'], ['eighteen pieces', 'webb'], ['five layers', 'webb'], ['230 degrees below', 'webb'], ['about fifteen times', 15.44], ['three hundred million', 'momz14'], ['about 10 micrometres', (K.wien / 293) * 1e6], ['around 40 kelvin', 'webb'], ['under 7 kelvin', 'webb'], ['1.5 million', 'webb'], ['121.6 nanometres', 121.6], ['redshift 14.44', 'momz14'], ['1.88 micrometres', 121.6e-3 * 15.44], ['few hundred million', 'momz14']],
    also: ['colour-of-heat', 'golden-mirror', 'universe-grew-a-web'],
  },
  {
    id: 'weigh-the-invisible', theme: 'sky', title: 'How to weigh something invisible', level: 2,
    line: 'In the middle of our galaxy sits something nobody can see. We know its weight to within less than one percent.',
    thread: 'Watch what moves around it, and how light bends beside it. Both are scales.',
    acts: [
      { lab: 'gravity', set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 1, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 }, here: 'An orbit tells the mass it goes around.', shots: [
        { title: 'Scales without a pan', say: 'A small body circles a heavy one. Its speed is {v:3} kilometres per second at the distance of the Earth. From these two numbers alone you can calculate how heavy the one in the middle is.', cam: { az: 20, el: 34, dist: 1.05, turn: 2 }, show: ['r', 'v'], holds: r => +r.e < 0.01 && Math.abs(+r.v - 29.8) < 0.3 },
        { title: 'Four times the mass', say: 'Now the middle is four times as heavy. To stay on its path the body has to be twice as fast. Even if you could not see the middle at all, the orbit would betray it.', set: { m1: 4, m2: 0.01 }, reset: true, cam: { az: 0, el: 50, dist: 0.95, turn: 1 }, show: ['v', 'T'], holds: r => Math.abs(+r.v - 59.6) < 0.8 },
      ] },
      { lab: 'curved', set: { view: 'light', b: 22 }, here: 'Light is bent, the more so the heavier the mass.', over: 'It also works without an orbit. Light passing by is enough.', shots: [
        { title: 'Light as scales', say: 'A ray of light passes a mass and is bent. The closer or the heavier, the more. Whole galaxy clusters are weighed today by the way they distort the galaxies behind them.', ramp: { b: [22, 6] }, cam: { az: 10, el: 52, dist: 1 }, show: ['turn'], secs: 12, holds: r => +r.turn > 25 },
      ] },
      { lab: 'blackhole', set: { M: 4.3e6, dist: 22, inc: 20, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false }, here: 'Four million Suns in a space smaller than Mercury’s orbit.', over: 'Now into the centre of our galaxy, where stars race around an empty spot.', shots: [
        { title: 'An empty spot', say: 'For thirty years telescopes have followed a star that circles nothing visible in 16 years. The sum is clear: at the empty spot sit 4.3 million Suns. It can only be a black hole.', cam: { az: 16, el: 12, dist: 1, turn: 2 }, show: ['rs'], holds: (r, p) => +p.M > 4.2e6 && +p.M < 4.4e6 },
        { title: 'And then the picture', say: 'In 2022 came the picture: a ring of light around a dark spot, just as wide as the weighing had predicted. Two ways of measuring that know nothing of each other, and the same result.', cam: { az: 40, el: 30, dist: 1, turn: 2 }, show: ['sh', 'rs'], holds: r => Math.abs(+r.sh - 2.598) < 0.01 },
      ] },
    ],
    yours: { text: 'Change the mass in the middle and look for the speed that gives a circle. Do you find the rule?', keys: ['m1', 'v', 'd'] },
    deep: `Kepler found the rule, Newton the reason. For a small body with the orbital period $T$ and the mean distance $a$,

$$M = \\frac{4\\pi^2 a^3}{G\\,T^2}$$

In units of the Sun it becomes very simple: distance in units of the Earth’s orbit to the third power, divided by the years squared. The star S2 has a mean distance of about 1,030 Earth orbits and a period of 16.05 years. This gives about 4.2 million Suns. The more careful calculation leads to 4.3 million.

At its closest S2 comes within 120 Earth orbits and reaches 7,700 kilometres per second, more than two percent of the speed of light. In 2018 it was possible to measure that its light became redder there, just as Einstein’s theory demands. Reinhard Genzel and Andrea Ghez received the Nobel Prize in 2020 for this work.

The same trick weighs almost everything in the sky: the Sun by the Earth, Jupiter by its moons, double stars by each other. Only for the Earth itself did somebody first have to find out how strong gravity is at all. Henry Cavendish did that in 1798 with lead balls in his house.`,
    ask: { q: 'What do you need to know to weigh a star with the help of its planet?', a: ['The colour of the planet', 'The distance and the time of one orbit', 'The weight of the planet'], right: 1, why: 'Distance and period are enough. How heavy the planet itself is hardly matters, as long as it is much lighter than the star.' },
    src: ['gravity', 'ehtsgr', 'astro', 'planets'],
    sums: [['less than one percent', 'gravity'], ['four times as heavy', 4], ['Four million Suns', 'gravity'], ['thirty years', 'gravity'], ['16 years', 16.05], ['4.3 million Suns', 'gravity'], ['2022', 'ehtsgr'], ['about 1,030 Earth', 'gravity'], ['16.05 years', 'gravity'], ['about 4.2 million', 1030 ** 3 / 16.05 ** 2], ['to 4.3 million', 'gravity'], ['120 Earth', 'gravity'], ['7,700 kilometres', 'gravity'], ['more than two percent', (7.7e6 / K.c) * 100], ['2018', 'gravity'], ['2020', 'gravity'], ['1798', 'astro']],
    also: ['orbits-are-ellipses', 'light-bends', 'black-hole-looks'],
  },
  {
    id: 'gold-ring', theme: 'sky', title: 'Where a gold ring comes from', level: 2,
    line: 'Normal stars make hardly any gold. Much of the gold on your finger was probably made when the wrecks of stars tore each other apart.',
    thread: 'Up to iron building nuclei gives energy, beyond it costs energy. For gold it takes a catastrophe.',
    acts: [
      { lab: 'atom', set: { mode: 'element', el: 79, cut: true, count: 60000, axes: false }, here: 'Gold: 79 protons in one nucleus.', shots: [
        { title: 'An atom of gold', say: 'An atom of gold. In its centre sit {p.el} protons, all of which repel each other. You cannot make it in any fire or with any acid. The alchemists had no chance.', cam: { az: 20, el: 20, dist: 0.24, turn: 3 }, show: ['el', 'ro'], holds: (r, p) => +p.el === 79 && /Gold/.test(String(r.el)) },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'none', up: 'bind', stable: true, pace: 0.25 }, here: 'Iron lies at the top. Beyond it goes downhill.', over: 'So who can put so many protons together? Look at the landscape of all nuclei.', shots: [
        { title: 'The iron summit', say: 'The higher, the more tightly a nucleus is bound. Stars climb this mountain from the left and live on what is set free. At iron, with {fe:3}, they are at the top. Going on would cost energy instead of giving it.', cam: { at: 'Iron-56', az: 30, el: 26, dist: 0.7, turn: 3 }, show: ['fe', 'he'], chart: 'be', holds: r => +r.fe > 8.7 && +r.fe > +r.u },
        { title: 'Beyond the summit', say: 'Gold lies far behind the summit. To get there a nucleus must swallow neutrons, one after another, faster than it can fall apart. That needs more neutrons than any living star has.', cam: { at: 'Lead-208', az: 50, el: 34, dist: 0.6, turn: 3 }, show: ['u'], chart: 'be', holds: r => +r.fe > +r.u },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 15, f: 0.76, orb: false }, here: 'What remains is a ball of neutrons.', over: 'Where are there that many neutrons? In the wreck of an exploded star.', shots: [
        { title: 'A ball of neutrons', say: 'A heavy star explodes. In its centre a ball remains, heavier than our Sun and only some 25 kilometres across, almost entirely neutrons. If two such balls circle each other, things become interesting.', ramp: { f: [0.76, 0.84] }, play: false, cam: { az: 20, el: 20, dist: 2, turn: 2 }, show: ['st', 'now'], secs: 13, holds: r => /upernova|emnant|eutron/i.test(String(r.st)) },
      ] },
      { lab: 'curved', set: { view: 'wave', left: 2 }, here: 'A tremor of space announced the gold.', over: 'For ages they come closer to each other, because they shake space itself.', shots: [
        { title: 'The last seconds', say: 'Two dead stars circle each other faster and faster, and waves run out through space. In 2017 detectors felt such a tremor for the first time from two neutron stars. Here you see the same dance with black holes.', ramp: { left: [2, 0.02] }, cam: { az: 35, el: 24, dist: 1.05, turn: 1 }, show: ['f'], chart: 'chirp', secs: 13, holds: r => +r.f > 60 },
        { title: 'A flash of gold', say: 'Less than two seconds later came a flash, and then a glow that turned from blue to red within days. That is how fresh heavy elements shine. Some of this kind of dust ended up in our Earth, and in your ring.', cam: { at: 'Two black holes', az: 30, el: 18, dist: 2.4, turn: 2 }, show: ['f'], holds: r => +r.f > 60 },
      ] },
    ],
    yours: { text: 'Look at the mountain of nuclei from above. Where do the lightest and the heaviest stable ones lie?', keys: ['up', 'view', 'chain'] },
    deep: `In a star nuclei melt together because this sets energy free: from hydrogen to helium, then carbon, oxygen, silicon and finally iron. Beyond iron the repulsion of the many protons is stronger than the gain.

Neutrons are not repelled. So there are two ways to heavy elements. The slow one happens in old giant stars: every few years to centuries a nucleus catches a neutron. This makes about half of all heavy elements, among them most of the lead and barium. The fast one needs a flood of neutrons within about a second. It makes nearly all the gold and platinum, and all the uranium.

On 17 August 2017 gravitational wave detectors in the USA and Italy registered the merger of two neutron stars, about 130 million light-years away. Afterwards dozens of telescopes followed the glow. Its colour and its fading fitted several hundredths of a solar mass of freshly made heavy elements.

Whether such mergers are the only source is still open. They may be too rare in the early universe. Special supernovae and giant flares of highly magnetic neutron stars are also being discussed.`,
    ask: { q: 'Why does a star not simply go on after iron?', a: ['It has no more room', 'Because building heavier nuclei costs energy', 'Because iron is magnetic'], right: 1, why: 'Up to iron each step sets energy free and holds the star up. After that it would swallow energy, and the star collapses.' },
    src: ['gw170817', 'kasen', 'b2fh', 'ame', 'magnetar', 'nicer'],
    sums: [['Gold: 79 protons', 79], ['some 25 kilometres', 'nicer'], ['2017 detectors', 'gw170817'], ['Less than two seconds', 'gw170817'], ['centuries a nucleus', 'b2fh'], ['about half of all heavy', 'b2fh'], ['about a second', 'b2fh'], ['17 August 2017', 'gw170817'], ['about 130 million', 'gw170817'], ['dozens of telescopes', 'gw170817'], ['several hundredths', 'kasen']],
    also: ['why-stars-shine', 'how-a-star-explodes', 'ripples-of-space'],
  },
  {
    id: 'meeting-the-neighbour', theme: 'sky', title: 'The day our galaxy meets its neighbour', level: 1,
    line: 'For a long time a collision with Andromeda seemed certain. In 2025 it looked like a toss of a coin, and the argument goes on.',
    thread: 'Gravity steers galaxies as it steers stones. But the further ahead, the more small errors matter.',
    acts: [
      { lab: 'galaxy', set: { type: 'barred', arms: 2, pitch: 15, kind: 'wave', dark: true, sun: true, neb: true, n: '60000' }, here: 'The Sun goes round once in 220 million years.', shots: [
        { title: 'Our galaxy', say: 'Our galaxy, seen from outside. More than a hundred billion stars turn around the centre. The Sun travels at {v:3} kilometres per second and needs {P:3} million years for one lap.', cam: { az: 14, el: 35, dist: 1, turn: 2 }, show: ['v', 'P'], holds: r => Math.abs(+r.v - 229) < 4 && +r.P > 210 && +r.P < 230 },
        { title: 'Not alone', say: 'Two and a half million light-years away there is a second one, even larger: Andromeda. You can see it with the naked eye as a faint patch. It is coming towards us at 110 kilometres per second.', cam: { az: 60, el: 14, dist: 1.2, turn: 2 }, show: ['M'], holds: r => Math.abs(+r.v - 229) < 4 },
      ] },
      { lab: 'collision', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1, n: '9000', color: 'galaxy', paths: true }, here: 'Galaxies pass through each other, their shape does not survive.', over: 'Let two such galaxies fall towards each other and speed up time.', shots: [
        { title: 'If it happens', say: 'They pass through each other. Stars practically never collide: if the Sun were a cherry stone, the next one would lie hundreds of kilometres away. But the common pull tears both discs apart.', reset: true, skip: 2, speed: 0.3, cam: { az: 30, el: 28, dist: 0.7, turn: 3 }, show: ['sep', 'v'], holds: r => +r.vm > 0 },
        { title: 'Two become one', say: 'Tails of stars fly out into space. The two centres swing back and at last become one. What is left is a quiet ball of old stars, an elliptical galaxy. {lost:2} percent of the stars are pulled out of their discs here.', skip: 3.5, speed: 0.3, cam: { az: 40, el: 40, dist: 1.2, turn: 2 }, show: ['lost', 'sep'], holds: r => +r.lost > 5 },
      ] },
      { lab: 'gravity', set: { setup: 'lagrange', third: true, m1: 1, m2: 1, m3: 1, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 }, here: 'With three bodies small errors become large.', over: 'But how certain is it that they meet? There are others pulling, too.', shots: [
        { title: 'A third one joins in', say: 'Two bodies are easy to calculate. With three it becomes tricky. Around our galaxy there are companions, and the largest of them, the Large Magellanic Cloud, pulls us a little off the line.', reset: true, cam: { az: 40, el: 50, dist: 1.1, turn: 2 }, show: ['r'], chart: 'sep', holds: r => Math.abs(+r.dE) < 1e-4 },
        { title: 'A toss of a coin', say: 'Tiny differences decide. In 2025 researchers let the future run many thousands of times, each time within the errors of the measurements. In about half of all cases the two miss each other for the next ten billion years.', skip: 12, speed: 0.4, cam: { az: 70, el: 50, dist: 2.2, turn: 2 }, show: ['r', 'dE'], chart: 'sep', holds: r => Math.abs(+r.dE) < 1e-3 },
      ] },
    ],
    yours: { text: 'Send the second galaxy past at a different angle. Do both still find each other in the end?', keys: ['ecc', 'inc1', 'inc2', 'ratio'] },
    deep: `That Andromeda comes closer has been known since 1912: its lines are shifted to blue. How it moves sideways could only be measured much later, with Hubble and the space probe Gaia, because the shift in the sky is tiny. For a time everything pointed to a nearly head-on meeting in about four and a half billion years.

In 2025 a group led by Till Sawala recalculated it. They also took in the two largest companions: the Large Magellanic Cloud and the Triangulum galaxy. The one makes a meeting less likely, the other more likely. If you vary all the masses and speeds within their uncertainties, there is a merger within ten billion years in only about half of all cases. In 2026 another group used newer measurements and came back to about 90 percent, with a wide margin. It is not settled. The Large Magellanic Cloud, on the other hand, will almost certainly be swallowed by our galaxy, within about two billion years.

This is a good example of how science works. The earlier forecast was not careless, it was the best estimate from fewer data. Now the uncertainty is stated honestly.

For the Earth it makes little difference. In about one billion years the Sun will have become so bright that the oceans evaporate.`,
    ask: { q: 'Two galaxies pass through each other. How many stars collide?', a: ['Nearly all', 'About half', 'Practically none'], right: 2, why: 'The distances between stars are millions of times larger than the stars themselves. What meets and is squeezed is the gas.' },
    src: ['sawala', 'wu26', 'vdmarel', 'vdmarel19', 'reid', 'astro', 'toomre'],
    sums: [['2025 it', 'sawala'], ['a hundred billion stars', 'astro'], ['220 million', 'reid'], ['Two and a half million', 'astro'], ['110 kilometres', 'vdmarel'], ['hundreds of kilometres', ((4.2465 * K.ly) / (2 * K.sun.R)) * 0.01 / 1e3], ['2025 researchers', 'sawala'], ['many thousands of times', 'sawala'], ['about half of all cases the', 'sawala'], ['ten billion years', 'sawala'], ['1912', 'vdmarel'], ['about four and a half billion', 'vdmarel19'], ['four and a half', 'vdmarel19'], ['2025 a group', 'sawala'], ['ten billion years in only', 'sawala'], ['about half of all cases. In', 'sawala'], ['2026 another', 'wu26'], ['about 90 percent', 'wu26'], ['about two billion', 'sawala'], ['about one billion', 'astro'], ['millions of times larger', (4.2465 * K.ly) / (2 * K.sun.R)]],
    also: ['when-galaxies-meet', 'spiral-arms'],
  },
] satisfies Connection[] as Connection[]
