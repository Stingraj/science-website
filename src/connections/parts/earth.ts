import * as K from '../constants'
import type { Connection } from '../types'
const D = 86400, gps = { r: K.earth.R + 20.2e6 }, vgps = Math.sqrt((K.G * K.earth.M) / gps.r)
const slow = (vgps ** 2 / (2 * K.c ** 2)) * D * 1e6, fast = ((K.G * K.earth.M) / K.c ** 2) * (1 / K.earth.R - 1 / gps.r) * D * 1e6
export default [
  {
    id: 'phone-needs-einstein', theme: 'earth', title: 'Your phone needs Einstein', level: 2,
    line: 'Without the theory of relativity the clocks of the navigation satellites would soon be useless.',
    thread: 'Knowing where you are means measuring time, and time does not run equally fast everywhere.',
    acts: [
      { lab: 'emwave', set: { view: 'wave', lam: 0.1903, pol: 0, mag: true }, here: 'A radio signal says when it was sent.', shots: [
        { title: 'A very exact clock call', say: 'A radio wave, 19 centimetres long. It comes from a satellite and says one thing over and over: it is now exactly this time, and I am here.', cam: { turn: 1.5 }, show: ['band', 'len'], holds: r => /radio|micro/i.test(String(r.band)) },
        { title: 'Time is distance', say: 'It travels at {c:6} kilometres per second. So a signal that is a millionth of a second late has come 300 metres further. With four satellites your phone works out where it must be.', cam: { az: 20, el: 14, dist: 0.95 }, show: ['c'], holds: r => Math.abs(+r.c - 299792) < 100 },
      ] },
      { lab: 'orbits', set: { body: 'earth', h: 20200, v: 1, gamma: 0, inc: 55, j2: true, warp: '3600', dv: 100 }, here: 'The senders race around the Earth twice a day.', over: 'So everything hangs on the clocks up there. Let us visit one.', shots: [
        { title: 'Twice a day', say: 'More than twenty thousand kilometres up, a satellite moves at {v:3} kilometres per second. One lap takes {T}. On board there is an atomic clock.', reset: true, skip: 1.5, cam: { az: 30, el: 30, dist: 1, turn: 1 }, show: ['h', 'v', 'T'], holds: r => /1[12]/.test(String(r.T)) && Math.abs(+r.v - 3.87) < 0.05 },
      ] },
      { lab: 'clocks', set: { view: 'light', b: 0.6 }, here: 'Moving clocks go slower, high clocks go faster.', over: 'Two things happen to this clock that Newton did not know about.', shots: [
        { title: 'Moving means slower', say: 'The first: a moving clock runs slower, because its light has further to go for each tick. Here it is much exaggerated. For the satellite it is 7 millionths of a second per day.', reset: true, cam: { az: 8, el: 14, dist: 1.05 }, show: ['g'], holds: r => Math.abs(+r.g - 1.25) < 1e-6 },
        { title: 'Higher means faster', say: 'The second: far from a mass time runs faster. That wins. Taken together the clocks in the sky gain {gps:3} millionths of a second a day. In that time light covers eleven kilometres. So large would the error in the distances be, after one day.', set: { view: 'depth', q: 1.392e-9 }, reset: true, cam: { az: -15, el: 34, dist: 1.05 }, show: ['gps', 'step'], holds: r => Math.abs(+r.gps - 38.5) < 0.2 },
      ] },
    ],
    yours: { text: 'Take the clocks to a neutron star or next to a black hole. How much time does the lower clock lose there?', keys: ['q'] },
    deep: `Two short formulas tell how much a clock in orbit differs from one on the ground. For the speed $v$ and for the height, with the gravitational potential $\\Phi$:

$$\\frac{\\Delta t}{t} = -\\frac{v^2}{2c^2}, \\qquad \\frac{\\Delta t}{t} = \\frac{\\Delta\\Phi}{c^2}$$

For a navigation satellite the first makes about 7 millionths of a second a day less, the second about 46 more. The rest is 38 to 39 more. Light covers more than 11 kilometres in this time.

The engineers built it in from the beginning. The clocks are set to tick a tiny bit too slowly before launch, so that in orbit they are right. When the first satellite with such a clock flew in 1977, not everybody was sure it was necessary. The switch for the correction was left off at first. After about twenty days the clock was off by what the theory had said, to within one percent.

Strictly speaking your phone compares satellites with each other, and part of an error common to all of them would cancel. But the satellites also have to know where they are, and that needs correct time as well. So the eleven kilometres are a good measure of how large the effect is, not a forecast for a particular phone.`,
    ask: { q: 'Which effect is stronger for a navigation satellite?', a: ['The slowing by its speed', 'The gain because it is high up', 'Both cancel exactly'], right: 1, why: 'Height wins, with about 46 millionths of a second a day against 7. At a height of about 3,200 kilometres both would cancel.' },
    src: ['ashby', 'chou', 'planets', 'si'],
    sums: [['to within one percent', (1 - 442.5 / 446.5) * 100], ['19 centimetres', (K.c / 1575.42e6) * 100], ['300 metres', K.c * 1e-6], ['a millionth of a second', 1e-6], ['More than twenty thousand kilometres', 20180], ['7 millionths of a second per', slow * 1e-6], ['light covers eleven kilometres', ((fast - slow) * 1e-6 * K.c) / 1e3], ['about 7 millionths of a second a day', slow * 1e-6], ['about 46 more', fast], ['38 to 39', 'ashby'], ['39 more', 'ashby'], ['more than 11 kilometres', ((fast - slow) * 1e-6 * K.c) / 1e3], ['1977', 'ashby'], ['about twenty days', 'ashby'], ['about 46 millionths', fast * 1e-6], ['about 3,200 kilometres', K.earth.R / 2 / 1e3]],
    also: ['clock-deep-down', 'clock-of-light', 'satellite-hangs-still'],
  },
  {
    id: 'earth-still-warm', theme: 'earth', title: 'Why the Earth is still warm', level: 1,
    line: 'A famous physicist calculated that the Earth is young. His sums were right, but two things were missing in them.',
    thread: 'Large things cool slowly, and hidden in the rock is a fire that burns for billions of years.',
    acts: [
      { lab: 'planets', set: { view: 'inside', body: 'earth', by: 'r', spin: true }, here: 'Under a thin skin the Earth glows.', shots: [
        { title: 'Under your feet', say: 'Cut the Earth open. We live on a skin that is thinner, compared with the whole, than the peel of an apple. In the middle it is as hot as on the surface of the Sun.', cam: { az: -52, el: 14, dist: 1, turn: 2 }, show: ['sure'], holds: (r, p) => p.view === 'inside' && p.body === 'earth' },
      ] },
      { lab: 'heat', set: { mat: 'copper', mat2: 'wood', init: 'three', hot: 200, left: 'ins', right: 'ins', power: 0 }, here: 'Stone lets heat pass only very slowly.', over: 'Why has it not cooled down long ago? Look at how heat moves through matter.', shots: [
        { title: 'Quick and slow', say: 'Hot spots on a plate that is copper on the left and wood on the right. In copper the heat runs away at once. In the wood it stays where it is. Rock behaves more like the wood.', reset: true, speed: 0.3, skip: 1, cam: { az: 10, el: 40, dist: 0.95, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: (r, p) => p.mat2 === 'wood' && +r.max > 60 },
        { title: 'Kelvin’s sum', say: 'In 1862 Lord Kelvin calculated how long a glowing ball of rock needs to cool to what we find today. The result was a few hundred million years at most. The geologists shook their heads.', cam: { az: 40, el: 30, dist: 0.85, turn: 2 }, show: ['tau', 'alpha'], holds: (r, p) => p.mat2 === 'wood' },
      ] },
      { lab: 'nuclei', set: { view: 'valley', chain: 'u238', up: 'deep', stable: true, pace: 0.25 }, here: 'Uranium in the rock gives off heat for billions of years.', over: 'One thing he could not know: there is a heater in the rock.', shots: [
        { title: 'A heater in the rock', say: 'Uranium. When a nucleus falls apart, it hits its surroundings and warms them. Its half-life is {hl}, about the age of the Earth. So half of it is still there.', reset: true, play: false, cam: { at: 'Uranium-238', az: 60, el: 40, dist: 0.55, turn: 3 }, show: ['now', 'hl', 'q'], holds: r => r.now === 'U-238' && /billion/.test(String(r.hl)) },
        { title: 'About half', say: 'On its way to lead one nucleus sets free {sum:3} million electronvolts, millions of times more than any fire. Decays like this make about half of the heat that leaves the Earth today. And hot rock deep below flows and carries heat up. That counts even more.', skip: 30, play: false, cam: { az: 20, el: 50, dist: 0.8, turn: 2 }, show: ['now', 'sum'], holds: r => /^Pb-206/.test(String(r.now)) && +r.sum > 45 },
      ] },
    ],
    yours: { text: 'Follow thorium down its chain. How does its half-life compare with that of uranium?', keys: ['chain', 'view', 'kind'] },
    deep: `The time heat needs to pass through a layer grows with the square of its thickness. Through a metre of rock it takes about 12 days, through a hundred kilometres hundreds of millions of years. So the Earth has kept much of the heat from its birth, when countless chunks crashed together.

Kelvin knew this. He assumed that heat only creeps through solid rock, and that nothing makes new heat. Both were wrong. Radioactivity was discovered in 1896. And the hot rock of the mantle creeps in slow circles, a few centimetres a year, and carries heat up from far below. The second error was in fact the larger one: his former assistant John Perry pointed it out in 1895, even before radioactivity was known.

How do we know about the heater today? Decays send out neutrinos, and some of them can be caught in huge tanks. From such measurements in Japan a research group concluded in 2011 that radioactive decay contributes about half of the heat flow.

This heat keeps the Earth alive. It moves the plates, lifts mountains, feeds volcanoes and drives the magnetic field.`,
    ask: { q: 'What did Kelvin not take into account?', a: ['That the Earth turns', 'That rock contains a source of heat and that the mantle moves', 'That the Sun shines on the Earth'], right: 1, why: 'He assumed a solid ball without any heating. Moving rock carries up heat from the depth, and radioactive atoms supply new heat.' },
    src: ['geonu', 'kelvin', 'nubase', 'planets'],
    sums: [['1862', 'kelvin'], ['a few hundred million years at most', 'kelvin'], ['millions of times more', 51.7e6 / 4.1], ['about 12 days', 1 / 1e-6 / D], ['a hundred kilometres', 100], ['hundreds of millions of years', 1e5 ** 2 / 1e-6 / K.year], ['burns for billions of years', 'nubase'], ['gives off heat for billions of years', 'nubase'], ['1896', 'kelvin'], ['1895', 'kelvin'], ['2011', 'geonu']],
    also: ['inside-the-earth', 'uranium-to-lead', 'metal-feels-cold'],
  },
  {
    id: 'shield-of-iron', theme: 'earth', title: 'A shield made of liquid iron', level: 1,
    line: 'Three thousand kilometres below you iron is flowing. It keeps the wind of the Sun away from our air.',
    thread: 'Moving metal makes electricity, electricity makes a magnet, and the magnet bends the paths of particles.',
    acts: [
      { lab: 'quake', set: { wave: 'S', depth: 0, st: 140, rays: true, shade: true }, here: 'Waves that cannot pass liquids show where the iron is molten.', shots: [
        { title: 'A wave that stops', say: 'An earthquake sends out waves that shake things sideways. They run through all solid rock. But they never arrive on the far side. Something in the middle does not let them through.', reset: true, skip: 13, cam: { az: 10, el: 6, dist: 1, turn: 0.8 }, show: ['S', 'S0'], holds: r => r.S === 'none' },
        { title: 'It must be liquid', say: 'You can shake a solid thing sideways, a liquid just gives way. So the core of the Earth, or at least its outer part, must be liquid. This was found out without anyone ever going there.', cam: { at: 'Core', az: -10, el: 6, dist: 1.1, turn: 0.8 }, holds: r => r.S === 'none' },
      ] },
      { lab: 'planets', set: { view: 'inside', body: 'earth', by: 'r', spin: true }, here: 'Hot iron rises, sinks and turns with the Earth.', over: 'A liquid, heavy and hot. It can hardly be anything but iron. Let us look inside.', shots: [
        { title: 'A sea of iron', say: 'The iron is hot below and cooler above, so it rises and sinks like water in a pot. The turning of the Earth winds the currents into rolls.', cam: { at: 'Liquid iron outer core', az: -30, el: 16, dist: 1.1, turn: -1.6 }, holds: (r, p) => p.body === 'earth' && p.view === 'inside' },
        { title: 'A dynamo', say: 'Metal that moves through a magnetic field makes a current. A current makes a magnetic field. Once started, the two keep each other going, as long as something stirs. That is how the compass gets its north.', cam: { at: 'Solid iron inner core', az: -50, el: 16, dist: 1.4, turn: 1.6 }, holds: (r, p) => p.body === 'earth' && p.view === 'inside' },
      ] },
      { lab: 'magnet', set: { part: 'proton', E: 30, L: 3, pitch: 42, n: 1, exag: 6, lines: true }, here: 'Fast particles are caught and led around the Earth.', over: 'The field reaches out of the rock, far into space. There it meets the wind of the Sun.', shots: [
        { title: 'Caught', say: 'A particle at {v:2} percent of the speed of light. Such fast ones do not come with the ordinary wind of the Sun. The field bends its path into a spiral, and it runs to and fro between north and south.', reset: true, skip: 3, cam: { az: 50, el: 10, dist: 0.75, turn: 3 }, show: ['v', 'mir'], holds: r => +r.v > 20 && +r.v < 30 },
        { title: 'What Mars lost', say: 'Here you still see the Earth. Mars once had such a field too. It went out about four billion years ago. Since then the Sun has carried off a large part of the Martian air. A desert is left.', set: { n: 12 }, reset: true, skip: 10, cam: { az: 22, el: 50, dist: 1.05, turn: 3 }, show: ['dead'], holds: r => /^0/.test(String(r.dead)) },
      ] },
    ],
    yours: { text: 'Change the starting angle of the particles. When do they hit the air and make auroras?', keys: ['pitch', 'L', 'E', 'part'] },
    deep: `Earthquakes make two kinds of waves that run through the inside. In P waves the ground is pressed and stretched along the way, and this works in liquids too. In S waves it moves across the way, and a liquid offers no resistance to that. In 1906 Richard Oldham saw that there is a core. In 1936 Inge Lehmann found from faint echoes that there is another one inside it. That it is solid was shown later.

A field like that of the Earth would die out within some tens of thousands of years if nothing renewed it. But magnetised lava shows that it has existed for more than three billion years. So something must be renewing it: the flow of iron, driven by heat and by the slow freezing of the inner core. From time to time the field turns over, north becomes south. The last time was about 780,000 years ago.

How much the field protects our air is still being studied. It keeps the solar wind away, but it also opens ways for particles at the poles. For Mars the space probe MAVEN measured that about 65 percent of its argon was lost to space.`,
    ask: { q: 'How do we know that the outer core is liquid?', a: ['From drill holes', 'Because S waves do not pass through it', 'From the colour of lava'], right: 1, why: 'S waves need something solid. On the far side of the Earth they are missing. The deepest drill hole reaches only about 12 kilometres.' },
    src: ['kola', 'oldham', 'lehmann', 'maven', 'planets', 'usgsold', 'usgsmag', 'phys2'],
    sums: [['about 12 kilometres', 'kola'], ['Three thousand kilometres', 2891], ['about four billion years', 'maven'], ['1906', 'oldham'], ['1936', 'lehmann'], ['tens of thousands', 3.48e6 ** 2 / (Math.PI ** 2 * 1) / K.year], ['more than three billion', 'usgsold'], ['780,000 years', 'usgsmag'], ['65 percent', 'maven']],
    also: ['quakes-show-the-core', 'inside-the-earth', 'radiation-belts'],
  },
  {
    id: 'weather-not-climate', theme: 'earth', title: 'Why weather is not climate', level: 2,
    line: 'Nobody can say if it will rain in a month. How warm summers will be in thirty years we can say quite well, if we know what we will put into the air.',
    thread: 'A single path can be impossible to foresee while the shape of all paths together is firm.',
    acts: [
      { lab: 'pendulum', set: { kind: 'double', n: 160, eps: 0.0005, a1: 118, a2: 95, l1: 1, l2: 1, m2: 1, g: 9.81 }, here: 'Tiny differences grow until nothing can be foreseen.', shots: [
        { title: 'Almost the same', say: 'Here are {p.n} double pendulums. They start so nearly alike that you see only one. For a while they swing as one body.', reset: true, speed: 0.5, cam: { az: 10, el: 14, dist: 0.95, turn: 3 }, show: ['sep'], holds: r => +r.sep < 0.4 },
        { title: 'Then nothing matches', say: 'And then the ribbon tears. No rule was broken and no chance is involved. The tiny differences at the start have simply doubled again and again. This is chaos.', skip: 6, cam: { az: -20, el: 10, dist: 0.85, turn: 3 }, show: ['sep'], chart: 'sep', holds: r => +r.sep > 0.3 },
      ] },
      { lab: 'attractors', set: { sys: 'lorenz', a: 10, b: 28, c: 2.667, n: 1500, start: 'blob', speed: 1, path: true }, here: 'Every path is lost, but all stay on the same butterfly.', over: 'In 1963 Edward Lorenz found the same thing in a tiny model of the weather.', shots: [
        { title: 'Where will it be?', say: 'Each dot is one possible weather. They start in the same place, and soon they are everywhere. Errors double every {dbl:2} time units. For real weather it takes a few days.', reset: true, skip: 6, cam: { az: 60, el: 14, dist: 0.95, turn: 2 }, show: ['spread', 'dbl'], chart: 's', holds: r => +r.ly > 0.7 },
        { title: 'The shape stays', say: 'But look at the whole. No dot ever leaves this butterfly. Where a dot is, we cannot say. Where dots can be, and how often, we know exactly. The first is weather, the second is climate.', skip: 14, cam: { az: 100, el: 16, dist: 1, turn: 4 }, show: ['spread'], holds: r => +r.spread > 5 && +r.spread < 30 },
      ] },
      { lab: 'climate', set: { view: 'temp', year: 2030, relief: 1, src: 'gcag' }, here: 'If the heating changes, the whole shape moves.', over: 'And what happens to the shape if somebody turns up the heating?', shots: [
        { title: 'The shape is moving', say: 'The mean temperature of the Earth since 1850. Every year jumps up or down, and that is the weather in it. But underneath the whole rises, by {dt:2} degrees so far.', ramp: { year: [1850, 2030] }, play: false, cam: { az: 0, el: 14, dist: 1, turn: 1 }, show: ['dt'], chart: 'both', secs: 15, holds: r => +r.dt > 1.1 && +r.dt < 1.5 },
        { title: 'Why this can be said', say: 'A forecast for next month asks for one path. A forecast for the climate asks where the butterfly lies when there is more carbon dioxide in the air. That is a question of energy, and it can be calculated.', set: { view: 'co2' }, play: false, cam: { az: -30, el: 22, dist: 0.9, turn: 3 }, show: ['c', 'rf'], holds: r => +r.rf > 2.1 && +r.rf < 2.5 },
      ] },
    ],
    yours: { text: 'Compare the curves of carbon dioxide and temperature over the years. Do single cold years change the trend?', keys: ['view', 'year', 'src'] },
    deep: `In 1961 Edward Lorenz wanted to repeat part of a computer run. To save time he typed in a number with three decimals instead of six. The new weather first followed the old one and then became completely different. In 1963 he published three small equations that show the same behaviour.

If errors double every two days or so, then ten times better instruments gain only about a week. That is the reason for the limit of about two weeks for detailed forecasts, no matter how good the computers get.

Climate is statistics: how warm on average, how often a heat wave, how much rain in a decade. Such averages depend on the balance of energy. You cannot say what the next throw of a die will be, but you can say that a hundred throws will bring about seventeen sixes. And if somebody files the die, the average changes in a predictable way.

Climate models have their own uncertainties, above all clouds. But projections from the 1970s and later have foreseen the warming since then quite well. That was tested in 2020 by comparing 17 old projections with what happened.`,
    ask: { q: 'Why can we predict the average of many throws of a die, but not the next one?', a: ['Because dice are always loaded', 'Because the shape of all results is firm although each single one is open', 'Because we remember the last throws'], right: 1, why: 'A single throw depends on tiny details. The average depends only on the shape of the die.' },
    src: ['lorenz', 'apslorenz', 'hausfather', 'gcag', 'noaa'],
    sums: [['in thirty years', 'hausfather'], ['1963 Edward', 'lorenz'], ['1850', 'gcag'], ['1961', 'apslorenz'], ['1963 he', 'lorenz'], ['about seventeen sixes', 100 / 6], ['a hundred throws', 100], ['1970s', 'hausfather'], ['2020', 'hausfather'], ['17 old', 'hausfather']],
    also: ['order-then-chaos', 'butterfly', 'seventy-years-of-air'],
  },
  {
    id: 'planet-breathes-connection', theme: 'earth', title: 'How the whole planet breathes', level: 1,
    line: 'Every spring the air loses billions of tonnes of carbon to leaves. In autumn it comes back.',
    thread: 'A tilted axis, a molecule of sugar and the forests of the north: together they make a breath you can measure.',
    acts: [
      { lab: 'daylight', set: { view: 'sun', year: 2027, day: 356, hour: 12, flow: 'hour', lat: 52, lon: 0 }, here: 'The tilt of the Earth makes the seasons.', shots: [
        { title: 'Winter in the north', say: 'December. The northern half of the Earth leans away from the Sun. At this place in the north the day lasts only {long:2} hours. The trees have dropped their leaves and wait.', play: false, cam: { az: 294, el: 6, dist: 0.95, turn: 0.5 }, show: ['long', 'noon'], holds: r => +r.long < 8 },
        { title: 'And in June', say: 'Half a year later the same half leans towards the Sun, for {long:3} hours a day. Now billions of leaves are open. What do they do with all this light?', set: { day: 172 }, play: false, cam: { az: 114, el: 10, dist: 1, turn: 0.5, cut: true }, show: ['long', 'noon'], chart: 'year', holds: r => +r.long > 16 },
      ] },
      { lab: 'molecule', set: { smiles: 'O=C=O', style: 'ball', h: true, labels: false, spin: false }, here: 'Six molecules of air gas become one of sugar.', over: 'Go into one of these leaves. Something is caught there that is almost nothing.', shots: [
        { title: 'From the air', say: 'Carbon dioxide, {n} atoms. In ten thousand molecules of air there are only about four of these. A leaf catches them one by one through tiny pores.', cam: { az: 20, el: 20, dist: 1, turn: 6 }, show: ['name', 'n'], holds: r => +r.n === 3 },
        { title: 'Into sugar', say: 'With the energy of light the plant builds sugar from six of them and water. {n} atoms, all from air and rain. Trees are made of this. A tree is mostly air that has become solid.', set: { smiles: 'OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O' }, cam: { az: 10, el: 30, dist: 1, turn: 6 }, show: ['name', 'formula', 'n'], holds: r => r.formula === 'C₆H₁₂O₆' && +r.n === 24 },
      ] },
      { lab: 'climate', set: { view: 'breath', year: 2030, relief: 1, src: 'gcag' }, here: 'You can see the leaves in the air of the whole Earth.', over: 'One leaf changes nothing. But if a whole half of the Earth turns green at once?', shots: [
        { title: 'Breathing in', say: 'Carbon dioxide on a volcano in Hawaii, month by month, without the long climb. From May to September it falls: the forests of the north breathe in. In winter leaves rot and it rises again.', play: false, cam: { az: 30, el: 26, dist: 0.7, turn: 3 }, show: ['sw'], holds: r => +r.sw > 5 && +r.sw < 9 },
        { title: 'A deeper breath', say: 'The swing is {sw:2} millionths of the air within a year. It has become deeper since the 1960s, because the north is warmer and the plants take up more. But it does not catch up with what we add.', ramp: { year: [1965, 2030] }, play: false, cam: { az: 10, el: 30, dist: 0.95, turn: 1.5 }, show: ['sw', 'c'], secs: 13, holds: r => +r.sw > 5 && +r.sw < 9 },
      ] },
    ],
    yours: { text: 'Switch to the whole curve. How large is the yearly breath compared with the climb over seventy years?', keys: ['view', 'year', 'relief'] },
    deep: `The Earth’s axis leans by 23.4 degrees and points the same way all year round. That is why each half gets more light at one time and less at another. The distance to the Sun hardly matters: we are closest at the beginning of January.

The breath of the planet is dominated by the north because most of the land lies there, and so most of the forests with bare winters. In the south the swing is much smaller and runs the other way round.

Charles David Keeling was the first to see it. In 1958 he began to measure on Mauna Loa in Hawaii, and already in the first two years he recognised the yearly rhythm. Then he saw that each year ends higher than the one before.

One millionth of the air more or less corresponds to about 2.1 billion tonnes of carbon. The swing of about 7 at Mauna Loa thus stands for a flow of many billions of tonnes back and forth. Measurements from aircraft showed that in the far north the swing has grown by up to half since about 1960.`,
    ask: { q: 'Where does most of the solid mass of a tree come from?', a: ['From the soil', 'From the air', 'From the seed'], right: 1, why: 'Wood is mainly carbon and oxygen from carbon dioxide, plus hydrogen from water. The soil contributes only a few percent.' },
    src: ['keeling', 'graven', 'noaa', 'planets', 'chem'],
    sums: [['about 7 at Mauna Loa', 'noaa'], ['ten thousand molecules', 'noaa'], ['1960s', 'graven'], ['over seventy years', 'noaa'], ['23.4 degrees', 'planets'], ['1958', 'keeling'], ['about 2.1 billion tonnes', ((5.137e18 / 28.97e-3) * 1e-6 * 12.011e-3) / 1e3], ['One millionth of the air', 1e-6], ['Every spring the air loses billions', 'graven'], ['billions of leaves', 'graven'], ['many billions', 'graven'], ['1960', 'graven'], ['up to half', 'graven']],
    also: ['planet-breathes', 'why-seasons'],
  },
  {
    id: 'where-could-be-life', theme: 'earth', title: 'Where there could be life', level: 1,
    line: 'We know thousands of planets of other suns. On how many could a puddle stay liquid?',
    thread: 'Life as we know it needs liquid water, and that is a question of heat.',
    acts: [
      { lab: 'exoplanets', set: { x: 'period_days', y: 'radius_rjup', z: 'star_temperature_k', year: 2030, method: 'all', solar: true, size: 5 }, here: 'Thousands of worlds, most of them far too hot.', shots: [
        { title: 'Other worlds', say: 'Here are {n} planets of other stars. Further right means longer years, further up means larger. Most of them circle so close to their star that rock would glow.', cam: { az: 20, el: 20, dist: 0.95, turn: 1.5 }, show: ['n', 'mid'], holds: r => +r.n > 3e3 },
        { title: 'A lonely spot', say: 'Our Earth stands here quite alone. This does not mean that there are few like it. Small planets with long years are simply very hard to find.', cam: { at: 'Earth', az: 25, el: 12, dist: 0.6, turn: 2 }, tags: [['Earth', 'Earth']], holds: r => +r.n > 3e3 },
      ] },
      { lab: 'glow', set: { view: 'body', T: 5772, old: false }, here: 'The colour of a star says how much heat it gives off.', over: 'Which of them get the right amount of heat? First of all that depends on the star.', shots: [
        { title: 'A star like ours', say: 'A star shines like any glowing body. Each square metre of our Sun gives off 63 million watts. For liquid water you have to be about as far away as we are.', cam: { az: -12, el: 8, dist: 1 }, show: ['T', 'P'], holds: r => Math.abs(+r.P / 6.29e7 - 1) < 0.02 },
        { title: 'Most stars are red', say: 'But most stars are small and reddish, at about {T:2} kelvin. Each square metre is sixteen times weaker. There you would have to move in so close that a year lasts only a few weeks.', ramp: { T: [5772, 2886] }, cam: { az: 5, el: 10, dist: 1 }, show: ['T', 'P'], secs: 11, holds: r => Math.abs(+r.P / 3.93e6 - 1) < 0.03 },
      ] },
      { lab: 'planets', set: { view: 'inside', body: 'europa', by: 'r', spin: true }, here: 'Under ice, far from the Sun, there is probably more water than in all our seas.', over: 'Or does it work without a star nearby? Look at a moon of Jupiter.', shots: [
        { title: 'Europa', say: 'Europa, a moon a little smaller than ours. On top hard ice at 160 degrees below zero. Below it, as measurements show, there is most likely a salty ocean with twice as much water as in all our seas.', cam: { az: -48, el: 16, dist: 0.95, turn: -1.5 }, show: ['sure'], holds: (r, p) => p.body === 'europa' },
        { title: 'Heat without sunlight', say: 'Jupiter kneads this moon on every round, and that keeps the water liquid. On our own sea floor whole gardens live in the dark on chemicals from hot springs. We do not know if anyone lives here. A probe is on its way.', cam: { at: 'Rock', az: -56, el: 12, dist: 1.2, turn: 2 }, holds: (r, p) => p.body === 'europa' },
      ] },
    ],
    yours: { text: 'Look into other moons and planets. Where else is there an ocean below the ice?', keys: ['body'] },
    deep: `Astronomers call the region around a star in which water can be liquid the habitable zone. A simple estimate: a planet takes up light and gives off heat until both are equal,

$$T = T_\\star\\sqrt{\\frac{R_\\star}{2d}}\\,(1-A)^{1/4}$$

Here $d$ is the distance and $A$ the share of light that is thrown back. For the Earth this gives about 255 kelvin, or almost 19 degrees below zero. That it is about 15 degrees above is the work of our air, which holds back heat. So the distance alone does not decide. Venus lies near the edge of the zone and is hotter than an oven, because of its thick carbon dioxide.

Small red stars have other problems. They often flare up, and planets so close to them probably always show them the same side.

Europa has long shown that the zone is not everything. The space probe Galileo found in 2000 that something conducting electricity must be hidden under the ice, and salt water fits best. NASA’s Europa Clipper was launched in October 2024 and is to arrive in 2030.

So far nobody has found life anywhere but on Earth.`,
    ask: { q: 'Why is Venus hotter than Mercury, although it is further from the Sun?', a: ['It turns faster', 'Its thick air holds back the heat', 'It has more volcanoes'], right: 1, why: 'The dense carbon dioxide lets sunlight in but hardly lets heat out. So distance alone does not decide on temperature.' },
    src: ['nea', 'kivelson', 'clipper', 'planets', 'astro'],
    sums: [['63 million watts', K.sigma * K.sun.T ** 4], ['We know thousands of planets', 'nea'], ['Thousands of worlds', 'nea'], ['sixteen times weaker', 2 ** 4], ['160 degrees below', 'clipper'], ['twice as much water', 'clipper'], ['about 255 kelvin', K.sun.T * Math.sqrt(K.sun.R / (2 * K.AU)) * (1 - 0.3) ** 0.25], ['almost 19 degrees', 273.15 - K.sun.T * Math.sqrt(K.sun.R / (2 * K.AU)) * (1 - 0.3) ** 0.25], ['about 15 degrees', 'planets'], ['2000 that', 'kivelson'], ['2024', 'clipper'], ['2030', 'clipper']],
    also: ['other-worlds', 'colour-of-heat', 'ocean-under-ice'],
  },
  {
    id: 'pull-that-tears', theme: 'earth', title: 'The pull that tears', level: 1,
    line: 'The same small difference that lifts the sea twice a day can heat a moon and pull a galaxy apart.',
    thread: 'What is nearer is pulled more strongly. The difference stretches whatever lies in between.',
    acts: [
      { lab: 'daylight', set: { view: 'tide', year: 2027, day: 81, hour: 0, flow: 'hour', lat: 50, lon: -5 }, here: 'The Moon pulls the near side a little more than the far side.', shots: [
        { title: 'Two mountains of water', say: 'The Moon pulls the near water a little more than it pulls the Earth as a whole. And it pulls the far water a little less. So the sea is stretched, and there are two bulges, not one.', cam: { az: 40, el: 14, dist: 0.85, turn: 1.5 }, show: ['phase', 'hm'], holds: r => Math.abs(+r.hm) < 60 },
        { title: 'You turn through them', say: 'The Earth turns, and you with it, through both bulges every day. This is flood and ebb. On the open sea it is only about half a metre. Coasts and bays pile it up to many metres.', speed: 1.5, cam: { at: 'Your place', az: 20, el: 40, dist: 1.8, turn: 0 }, show: ['h', 'hm', 'hs'], chart: 'tide', holds: r => Math.abs(+r.h) < 100 },
      ] },
      { lab: 'planets', set: { view: 'inside', body: 'europa', by: 'r', spin: true }, here: 'Kneading keeps an ocean from freezing.', over: 'What happens if the one that pulls is not a moon but a giant?', shots: [
        { title: 'Kneaded', say: 'Jupiter is 318 times heavier than the Earth. Its moon Europa comes a little nearer and goes a little further away on every round. So it is squeezed and let go every 85 hours. That makes heat.', cam: { az: -50, el: 14, dist: 1, turn: 2 }, show: ['sure'], holds: (r, p) => p.body === 'europa' },
      ] },
      { lab: 'collision', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1, n: '9000', color: 'galaxy', paths: true }, here: 'Whole galaxies are pulled into long tails.', over: 'And now as large as it gets: two galaxies pass close to each other.', shots: [
        { title: 'Passing by', say: 'Two galaxies fly past each other. Their stars do not collide, there is far too much room between them. But the near side is pulled more strongly than the far side.', reset: true, skip: 2, speed: 0.3, cam: { az: 30, el: 28, dist: 0.7, turn: 3 }, show: ['sep', 'v'], holds: r => +r.vm > 0 },
        { title: 'Two tails', say: 'The same two bulges as in the sea. Only here nothing holds the stars back, and they grow into arms of stars, hundreds of thousands of light-years long. {lost:2} percent of the stars have been torn out.', skip: 3.5, speed: 0.25, cam: { az: 30, el: 50, dist: 1.1, turn: 2 }, show: ['lost', 'sep'], holds: r => +r.lost > 5 },
      ] },
    ],
    yours: { text: 'Let the second galaxy be smaller or turn the other way. When do the tails become long?', keys: ['ratio', 'inc1', 'inc2'] },
    deep: `The force of gravity weakens with the square of the distance. The difference across a body therefore weakens with the third power:

$$\\Delta g \\approx \\frac{2GMr}{d^3}$$

Here $r$ is the radius of the stretched body and $d$ the distance to the mass $M$. Because of the third power the Moon does more to our seas than the Sun, although the Sun pulls the Earth almost 180 times more strongly. If both pull in line, at full and new moon, the tide is especially high. The two bulges are the simple picture. The real water has to flow around the continents and sloshes in its basins, so high tide comes at a different hour on every coast.

The bulges cost energy. They brake the Earth, so our day becomes longer by about two thousandths of a second in a hundred years, and the Moon moves away from us by 3.8 centimetres a year. This was measured with laser light sent to mirrors that astronauts put up there.

If a moon comes too close to its planet, the tide wins against its own gravity and tears it apart. The rings of Saturn may be such remains. In 1992 the comet Shoemaker-Levy 9 was torn into more than twenty pieces by Jupiter.

In 1972 the brothers Alar and Juri Toomre showed with a simple computer model that the long tails of some galaxies are nothing but tides.`,
    ask: { q: 'Why are there two floods a day and not one?', a: ['Because there are two moons in effect', 'Because the pull stretches the Earth, so that there is a bulge on both sides', 'Because of the wind'], right: 1, why: 'The near side is pulled more than the middle, and the middle more than the far side. The result is a bulge towards the Moon and another one away from it.' },
    src: ['planets', 'toomre', 'phys1', 'llr', 'astro'],
    sums: [['318 times heavier', K.jupiter.M / K.earth.M], ['85 hours', 3.551 * 24], ['about half a metre', 'phys1'], ['many metres', 'phys1'], ['hundreds of thousands of light-years', 'toomre'], ['almost 180 times', (K.sun.M / K.AU ** 2) / (K.moon.M / K.moon.d ** 2)], ['about two thousandths of a second', 'llr'], ['a hundred years', 'llr'], ['3.8 centimetres', 'llr'], ['1992', 'astro'], ['Shoemaker-Levy 9', 'astro'], ['more than twenty', 'astro'], ['1972', 'toomre']],
    also: ['two-tides-a-day', 'when-galaxies-meet', 'ocean-under-ice'],
  },
  {
    id: 'what-a-shadow-tells', theme: 'earth', title: 'What a shadow gives away', level: 1,
    line: 'A shadow shows the size of something you cannot touch. This is how we measure moons, planets and black holes.',
    thread: 'Where light is missing, something stands in the way, and the missing light tells its shape.',
    acts: [
      { lab: 'daylight', set: { view: 'shadow', year: 2027, day: 214, hour: 8.6, flow: 'slow', lat: 26, lon: 33 }, here: 'The Moon just covers the Sun.', shots: [
        { title: 'Night at noon', say: 'It is the second of August 2027. The shadow of the Moon falls on the Earth, a dark spot some 250 kilometres wide. Whoever stands in it sees the day go out for a few minutes.', play: false, cam: { at: 'Deepest shadow', az: 100, el: 24, dist: 1.5, turn: 0.4 }, show: ['date', 'cov'], holds: r => +r.cov > 99 },
        { title: 'Round, always', say: 'It also works the other way: sometimes our shadow falls on the Moon. Its edge is always round. More than two thousand years ago Aristotle concluded from this that the Earth is a ball.', set: { day: 366, year: 2028, hour: 16.87, lat: 0, lon: 110 }, play: false, cam: { turn: 0.6, dist: 1, move: 0.1 }, show: ['date', 'cov'], holds: r => +r.cov > 97 },
      ] },
      { lab: 'exoplanets', set: { x: 'period_days', y: 'radius_rjup', z: 'star_temperature_k', year: 2030, method: 'transit', solar: true, size: 5 }, here: 'A tiny dip in starlight shows a planet.', over: 'With this trick you can find worlds that nobody has ever seen.', shots: [
        { title: 'One percent darker', say: 'If a planet passes in front of its star, the star becomes a little darker. A planet like Jupiter takes away one percent. In this table, which ends in 2023, {transit} planets were found by this alone.', cam: { az: 40, el: 14, dist: 0.7, turn: 2 }, show: ['transit', 'n'], holds: r => +r.transit > 3500 },
        { title: 'Size from darkness', say: 'The dip tells the size of the planet, and the time between two dips is its year. An Earth in front of a Sun would only take away less than a hundredth of a percent. Even that can be measured from space.', cam: { at: 'Earth', az: 25, el: 12, dist: 0.7, turn: 2 }, tags: [['Earth', 'Earth']], holds: r => +r.transit > 3500 },
      ] },
      { lab: 'blackhole', set: { M: 6.5e9, dist: 22, inc: 17, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false }, here: 'The hole itself is invisible, its shadow is not.', over: 'And the darkest thing of all? It gives off nothing. But it stands in front of something bright.', shots: [
        { title: 'The shadow of nothing', say: 'A black hole of 6.5 billion Suns, with glowing gas around it. The dark spot is {sh:2} times as wide as the hole itself, because light that comes too near is bent and falls in as well.', cam: { az: 16, el: 12, dist: 1, turn: 2 }, show: ['sh', 'rs'], holds: r => Math.abs(+r.sh - 2.598) < 0.01 },
        { title: 'Photographed', say: 'In 2019 people showed the first picture of such a shadow, in the galaxy M87. For this, telescopes all around the Earth worked together like one single eye.', cam: { az: 40, el: 30, dist: 1, turn: 2 }, show: ['rs'], holds: r => Math.abs(+r.sh - 2.598) < 0.01 },
      ] },
    ],
    yours: { text: 'Switch off the bending of light. How does the shadow change, and what disappears from the disc?', keys: ['bend', 'dop', 'inc', 'disc'] },
    deep: `The share of light a planet takes away is the ratio of the two discs:

$$\\text{dip} = \\left(\\frac{R_\\text{planet}}{R_\\text{star}}\\right)^2$$

For Jupiter in front of the Sun that is about 1 percent, for the Earth 0.008 percent. Now and then even more can be read off. If the planet has air, a little starlight shines through its edge, and gases leave their fingerprints in it. That is how water vapour and carbon dioxide have been found on planets that nobody has ever seen as more than a dip in a curve.

This only works if the orbit happens to be seen edge-on. For an Earth in front of a Sun the chance is about 1 in 200. So for each planet found there are many that never cast their shadow on us.

The shadow of a black hole is larger than its horizon. Light aimed closer than about 2.6 times the horizon radius is caught. For M87 this makes a dark disc that appears about 40 millionths of a second of arc wide, as large as an orange on the Moon. The size fitted the mass that had been found from the motion of stars. That was one of the tests of the theory.`,
    ask: { q: 'A planet makes its star 1 percent darker. How wide is it compared with the star?', a: ['One hundredth', 'One tenth', 'One half'], right: 1, why: 'What counts is the area of the disc. A tenth of the width has a hundredth of the area.' },
    src: ['nasaeclipse', 'nea', 'eht', 'astro', 'planets'],
    sums: [['One percent', (K.jupiter.R / K.sun.R) ** 2 * 100], ['one percent', (K.jupiter.R / K.sun.R) ** 2 * 100], ['2023', 'nea'], ['2027', 'nasaeclipse'], ['some 250 kilometres', 'nasaeclipse'], ['More than two thousand years', 'astro'], ['less than a hundredth of a percent', (K.earth.R / K.sun.R) ** 2 * 100], ['One hundredth', 0.01], ['has a hundredth of the area', 0.1 ** 2], ['6.5 billion', 'eht'], ['2019', 'eht'], ['about 1 percent', (K.jupiter.R / K.sun.R) ** 2 * 100], ['0.008 percent', (K.earth.R / K.sun.R) ** 2 * 100], ['1 in 200', K.AU / K.sun.R], ['200. So', K.AU / K.sun.R], ['about 2.6 times', Math.sqrt(27) / 2], ['about 40 millionths of a second', 'eht'], ['as large as an orange on the Moon', 'eht'], ['1 percent darker', 1]],
    also: ['how-eclipses-happen', 'other-worlds', 'black-hole-looks'],
  },
  {
    id: 'new-carbon-is-ours', theme: 'earth', title: 'How we know the new carbon is ours', level: 2,
    line: 'There is more carbon dioxide in the air. Atoms with a clock inside tell where it comes from.',
    thread: 'Old carbon has lost its radioactivity. Whoever burns it leaves a trace in the air.',
    acts: [
      { lab: 'climate', set: { view: 'co2', year: 2030, relief: 1, src: 'gcag' }, here: 'The air holds half as much again as in 1750.', shots: [
        { title: 'It rises', say: 'Carbon dioxide on Mauna Loa. When the measurements began in 1958, it was about 315 millionths of the air. Now it is {c:3}, that is {pre:2} percent more than before the age of factories.', ramp: { year: [1959, 2030] }, play: false, cam: { az: -25, el: 24, dist: 0.95, turn: 2 }, show: ['c', 'pre'], chart: 'co2', secs: 13, holds: r => +r.c > 420 && +r.c < 435 },
        { title: 'Who was it?', say: 'It could come from volcanoes, from the sea or from us. All molecules of carbon dioxide look alike. But there are small differences in the carbon atom itself.', play: false, cam: { az: 60, el: 18, dist: 0.8, turn: 3 }, holds: r => +r.c > 420 },
      ] },
      { lab: 'nuclei', set: { view: 'crowd', kind: 'c14', pace: 0.25 }, here: 'After fifty thousand years carbon-14 is practically gone.', over: 'So look into the nucleus of the carbon.', shots: [
        { title: 'A clock in the carbon', say: 'Carbon-14 is made high up in the air by cosmic rays. Everything alive takes it in. When something dies, it runs out: after 5,700 years half is left.', reset: true, cam: { dist: 1, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: (r, p) => p.kind === 'c14' && +r.left > 0 },
        { title: 'Run out', say: 'Coal and oil are millions of years old. Not one of these atoms is left in them. So their smoke contains carbon without any clock, and it thins out the carbon-14 in the air. Volcanoes send out such carbon too, but about a hundred times less than we do.', skip: 12, cam: { dist: 0.95, turn: 2 }, show: ['time', 'left'], chart: 'n', holds: r => +r.left < 400 },
      ] },
      { lab: 'emwave', set: { view: 'wave', lam: 1.5e-5, pol: 0, mag: true }, here: 'Carbon dioxide swallows heat waves at 15 micrometres.', over: 'And why does it matter who sends out a few more molecules? Because of a certain wave.', shots: [
        { title: 'The wave it stops', say: 'The Earth gives off its heat as {band} light. Carbon dioxide swallows waves of around {len}. They set the molecule swinging. Some of the heat is sent back down.', cam: { turn: 1.5 }, show: ['band', 'len', 'eV'], holds: r => /infrared/i.test(String(r.band)) },
        { title: 'Seen from space', say: 'This is no guess. Satellites see a dark gap in the Earth’s heat radiation at exactly this wavelength, and it has become wider over the decades. John Tyndall measured the effect in a tube as early as 1859.', cam: { az: 25, el: 20, dist: 0.95 }, show: ['len'], holds: r => /infrared/i.test(String(r.band)) },
      ] },
    ],
    yours: { text: 'Change the wavelength from radio waves to X-rays. Between which limits lies the light you can see?', keys: ['lam'] },
    deep: `There are several independent witnesses, and they all say the same.

The first is bookkeeping. We know how much coal, oil and gas are burned: that makes about 38 billion tonnes of carbon dioxide a year. Cleared forests add some more. The air keeps about half of the total. The rest goes into the sea and into plants. If the sea were the source, it would lose carbon. But it is gaining, and becoming more acidic.

The second is carbon-14. Hans Suess noticed in 1955 that wood from recent years contained less of it than it should. Fossil carbon had thinned it out. Bomb tests confused the picture around 1960, but the thinning can be clearly seen again today.

The third is carbon-13, a heavier, stable kind. Plants prefer the lighter one, and coal and oil were once plants. The share of carbon-13 in the air is sinking, just as it must if plants, living or fossil, are the source.

The fourth is oxygen. Burning uses it up, and its share in the air is falling accordingly. If the gas came from volcanoes, that would not happen. Besides, volcanoes give off about a hundred times less than we do.`,
    ask: { q: 'Why does coal contain no carbon-14?', a: ['It was washed out by rain', 'It is so old that all of it has decayed', 'Plants of that time did not take it in'], right: 1, why: 'After ten half-lives, about 57,000 years, only a thousandth is left. Coal is thousands of times older than that.' },
    src: ['climategov', 'noaa', 'suess', 'keeling', 'nubase', 'tyndall', 'gcb', 'usgsvolc'],
    sums: [['1750', 'noaa'], ['half as much again', 'noaa'], ['1958', 'keeling'], ['about 315', 'keeling'], ['315 millionths', 'keeling'], ['fifty thousand years', 'climategov'], ['5,700 years', 'nubase'], ['millions of years', 'climategov'], ['1859', 'tyndall'], ['15 micrometres', 15], ['about 38 billion', 'gcb'], ['about half of the total', 'gcb'], ['1955', 'suess'], ['1960', 'climategov'], ['about a hundred times', 'usgsvolc'], ['a hundred times less', 'usgsvolc'], ['about 57,000', 57000], ['a thousandth', 2 ** -10], ['thousands of times', 3e8 / 57000]],
    also: ['seventy-years-of-air', 'light-two-fields'],
  },
  {
    id: 'earth-rings', theme: 'earth', title: 'The Earth rings like a bell', level: 2,
    line: 'After a great earthquake the whole Earth hums for weeks. From the sound we know what it is like inside.',
    thread: 'How a body rings depends on what it is made of. So listening can take the place of looking.',
    acts: [
      { lab: 'drum', set: { kind: 'drum', how: 'hit', m: 0, n: 1, at: 0.35, f0: 110, sand: false, slow: 100, fade: false }, here: 'One stroke wakes many patterns.', shots: [
        { title: 'A stroke', say: 'Hit a drum, and it swings in {num} patterns at once. Each has its own pitch. A large drum sounds lower than a small one, a tight skin higher than a loose one.', reset: true, cam: { az: 24, el: 26, dist: 1, turn: 2 }, show: ['num', 'f'], chart: 'spec', holds: r => +r.num > 20 },
        { title: 'Heard, not seen', say: 'So a good ear can say something about a drum without looking at it. The pitches are its fingerprint. The second one lies {ratio:3} times above the first, on every ideal round drum.', cam: { az: 50, el: 20, dist: 0.9, turn: 2 }, show: ['ratio'], chart: 'spec', holds: r => Math.abs(+r.ratio - 1.593) < 0.002 },
      ] },
      { lab: 'quake', set: { wave: 'both', depth: 0, st: 60, rays: true, shade: false }, here: 'Waves run through the Earth and tell about their way.', over: 'Now we need a much larger drum, and somebody to strike it.', shots: [
        { title: 'The stroke', say: 'An earthquake. Waves run out through the whole Earth. At this station the fast ones arrive after {P}, the slow ones {gap} later. In the core they are bent like light in glass.', reset: true, skip: 5, cam: { az: 17, el: 7, dist: 1, turn: 0.8 }, show: ['P', 'S', 'gap'], chart: 'tt', holds: r => /^10 min/.test(String(r.P)) },
        { title: 'The hum', say: 'In December 2004 the sea floor off Sumatra broke. Afterwards the whole Earth swung, slightly drawn out and flattened, once in 54 minutes. That is about twenty octaves below middle C.', skip: 8, cam: { az: 0, el: 4, dist: 0.9, turn: 0.8 }, chart: 'v', holds: r => /^10 min/.test(String(r.P)) },
      ] },
      { lab: 'starlife', set: { view: 'life', m: 1, f: 0.3, orb: false }, here: 'The Sun rings too, and shows its inside.', over: 'If you can listen into the Earth like this, then why not into a star?', shots: [
        { title: 'The Sun sings', say: 'The Sun rings as well, all the time, struck by its own boiling gas. Its surface rises and falls about every five minutes, in millions of patterns. You cannot hear it, but you can see it.', play: false, cam: { az: 14, el: 20, dist: 0.7, turn: 3 }, show: ['st', 'T'], holds: r => r.st === 'Main sequence' },
        { title: 'The inside of a star', say: 'From these tones we know how hot it is in the centre and how the inside turns, although no light comes to us directly from there. Today the same is done with thousands of distant stars.', play: false, cam: { az: 40, el: 16, dist: 1, turn: 3 }, show: ['R', 'L'], holds: r => Math.abs(+r.L - 1) < 0.1 },
      ] },
    ],
    yours: { text: 'Take a heavier star. It is larger. Would it ring higher or lower than the Sun?', keys: ['m', 'f'] },
    deep: `Everything that is held together can swing, and only in certain patterns. For a ball they are the same shapes that electrons take in an atom, numbered in the same way. The slowest one of the Earth stretches it like a rugby ball and then flattens it like a pumpkin.

This was seen for the first time after the great earthquake in Chile in 1960. The Sumatra earthquake of 2004 was the strongest in forty years, and some of the patterns could be followed for months.

Each pattern feels a different depth. If you compare the measured periods with those calculated for a model Earth, you can improve the model until everything fits. This is how the density in the depths was found, and also the best proof that the inner core is solid.

For the Sun the method is called helioseismology. It settled a dispute. Since the late 1960s far too few neutrinos from the Sun had been found, and some people thought its centre might be cooler than calculated. The tones said no, the model is right. So something had to be going on with the neutrinos, and that turned out to be true: they change their kind on the way.`,
    ask: { q: 'Why does a large bell sound lower than a small one of the same shape?', a: ['Because it is struck more softly', 'Because waves need longer to run across it', 'Because large bells are made of softer metal'], right: 1, why: 'A pattern fits when waves run to and fro in step. If the way is longer, one swing takes longer, and the tone is lower.' },
    src: ['park', 'astro', 'davis', 'sno', 'planets', 'phys1'],
    sums: [['2004', 'park'], ['54 minutes', 53.7], ['about twenty octaves', Math.log2(261.6 * 53.7 * 60)], ['five minutes', 'astro'], ['millions of patterns', 'astro'], ['thousands of distant stars', 'astro'], ['1960', 'park'], ['2004 was', 'park'], ['forty years', 'park'], ['1960s', 'davis']],
    also: ['shapes-of-sound', 'quakes-show-the-core'],
  },
] satisfies Connection[] as Connection[]
