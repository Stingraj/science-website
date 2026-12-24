import type { Topic } from './types'
const FACT = { text: 'NASA Space Science Data Coordinated Archive, Planetary fact sheets', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/' }, HOR = { text: 'NASA JPL Horizons system', url: 'https://ssd.jpl.nasa.gov/horizons/' }, PLANCK = { text: 'Planck Collaboration 2020, Planck 2018 results VI: cosmological parameters, A&A 641, A6', url: 'https://doi.org/10.1051/0004-6361/201833910' }, BT = { text: 'Binney and Tremaine, Galactic Dynamics, 2nd edition, Princeton University Press' }, CARROLL = { text: 'Carroll and Ostlie, An Introduction to Modern Astrophysics, 2nd edition, Cambridge University Press' }, PREM = { text: 'Dziewonski and Anderson 1981, Preliminary reference Earth model, Physics of the Earth and Planetary Interiors 25, 297', url: 'https://doi.org/10.1016/0031-9201(81)90046-7' }, VOY = { text: 'NASA, Voyager mission', url: 'https://science.nasa.gov/mission/voyager/' }, BMW = { text: 'Bate, Mueller and White, Fundamentals of Astrodynamics, Dover' }
export default [
  { id: 'solar-system-is-empty', lab: 'solar', title: 'How empty the Solar System is', level: 1, line: 'Every picture of the planets lies about one thing: the space between them.',
    set: { focus: 'sun', scale: 'readable', date: '2027-03-01', rate: '7', orbits: true, labels: true, small: false, craft: false, belt: false, stars: true },
    shots: [
      { title: 'The usual picture', say: 'The Sun and its planets, as in every book. The planets stand in the right directions for the date. But the distances are squeezed, and the balls are drawn up to two thousand times too large. Otherwise you would see nothing.', cam: { az: 10, el: 36, dist: 1, turn: 2 }, show: ['year'] },
      { title: 'Now without the lie', say: 'The same place at true scale. The Sun is a point. The planets have not gone. They are simply far too small to see.', set: { scale: 'true' }, cam: { az: 25, el: 28, dist: 1, turn: 2 } },
      { title: 'A grapefruit and a pinhead', say: 'Shrink the Sun to a grapefruit. The Earth is then a grain of one millimetre, thirteen metres away. Neptune is a pea at four hundred metres. The nearest star is another fruit, 3500 kilometres away.', cam: { az: 50, el: 20, dist: 0.6, turn: 3 }, secs: 15 },
      { title: 'Light takes its time', say: 'Fly to Neptune. Even light, the fastest thing there is, needs {lt:3} minutes from here to the Earth. Whoever asks a question from here waits more than eight hours for the answer.', set: { focus: 'neptune', rate: '0.0417' }, cam: { az: 30, el: 12, dist: 1, turn: 4 }, show: ['dE', 'lt', 'v'], holds: r => r.lt > 235 && r.lt < 262 },
      { title: 'Home', say: 'And this is the Earth with its Moon at their true distance. Thirty Earths would fit in between. It is the farthest any person has ever travelled.', set: { focus: 'earth' }, cam: { az: -20, el: 14, dist: 1.1, turn: 4 }, show: ['where'] },
    ],
    yours: { text: 'Visit another planet and note how long light needs. Then switch between the two scales.', keys: ['focus', 'scale', 'rate'], set: { focus: 'jupiter' } },
    deep: `The unit for these distances is the astronomical unit, the average distance of the Earth from the Sun: 149.6 million kilometres. Neptune is 30 of them away. Light covers one in 499 seconds, a little over eight minutes.

The model with the grapefruit uses a scale of about one to twelve billion. At this scale light creeps along at 2.6 centimetres each second. All planets together would fit into a cup, and the walk to Neptune takes five minutes with nothing on the way but dust.

The emptiness explains a good deal. Spacecraft fly through the asteroid belt without steering round anything, because the average gap between larger pieces is hundreds of thousands of kilometres. Collisions happen, but they are rare on the time scale of people. When the solar system was young it was far more crowded, and the scars on the Moon date mostly from then.

The laboratory computes the positions of the planets with published formulas that agree with the observed ones to about a minute of arc for our century. At "readable" scale distances and sizes are both changed. The label in the panel says which scale is on.

The first good measurement of the astronomical unit came in the eighteenth century, when expeditions travelled the globe to time Venus as it crossed the Sun. Radar later measured it to within metres, and since 2012 it is a fixed number.`,
    ask: { q: 'A film shows a spaceship dodging tumbling rocks in the asteroid belt. What would it really look like?', a: ['Much the same', 'The rocks would move faster', 'You would most likely see no asteroid at all', 'The rocks would be larger'], right: 2, why: 'More than a million bodies over a kilometre share a region hundreds of millions of kilometres wide. From one of them the next is usually invisible to the naked eye.' },
    src: [HOR, FACT, { text: 'NASA, Asteroids', url: 'https://science.nasa.gov/solar-system/asteroids/' }], also: ['planets-in-line', 'grand-tour'] },
  { id: 'planets-in-line', lab: 'planets', title: 'The planets in line', level: 1, line: 'Put them side by side, and four of them almost disappear.', set: { view: 'line', set: 'planets', size: 'true', by: 'r', spin: true },
    shots: [
      { title: 'True sizes', say: 'All eight, drawn to one scale. Jupiter is eleven times as wide as the Earth and holds more than twice as much as all the others together.', cam: { az: 7, el: 9, dist: 1, turn: 0.8 }, show: ['Jupiter', 'Earth'], holds: r => r.Jupiter > 10 * r.Earth },
      { title: 'The small ones', say: 'Here at the end are Mercury, Venus, Earth and Mars. They are rock and iron, with a thin skin of air or none. On these you could stand.', cam: { at: 'Venus', az: 0, el: 10, dist: 5, turn: 1 }, show: ['Mercury', 'Venus', 'Earth', 'Mars'] },
      { title: 'The giants', say: 'Jupiter and Saturn have no ground at all. Gas grows denser and hotter with depth until it is a liquid metal. A falling probe would be crushed long before it arrived anywhere.', cam: { at: 'Jupiter', az: 15, el: 8, dist: 1.5, turn: 1.6 }, show: ['Jupiter', 'Saturn'] },
      { title: 'Which weighs least', say: 'Now by density. The Earth is the densest of all. Saturn, at {Saturn:2} grams per cubic centimetre, is lighter than water. It would float, if you had a bathtub large enough.', set: { by: 'rho' }, cam: { at: 'Saturn', az: 10, el: 14, dist: 1.05, turn: 1.6 }, show: ['Earth', 'Saturn'], chart: 'cmp', holds: r => r.Saturn < 1 && r.Earth > 5.4 },
      { title: 'How heavy you would feel', say: 'Gravity at the surface is a surprise. Saturn has 95 times the mass of the Earth, but you would feel only slightly heavier there, because its clouds are so far from its centre.', set: { by: 'g' }, cam: { az: -8, el: 10, dist: 0.95, turn: 1 }, show: ['Jupiter', 'Saturn', 'Earth', 'Mars'], chart: 'cmp', holds: r => r.Saturn / r.Earth < 1.2 },
    ],
    yours: { text: 'Sort them by the length of a day or of a year. Does either follow size?', keys: ['by', 'size', 'set'], set: { by: 'day' } },
    deep: `Why are the small planets near the Sun and the giants farther out? When the planets formed, the inner part of the disc was too hot for water to freeze. Only rock and metal were solid there, and they make up less than one percent of the material. Beyond the "snow line", about three times as far as the Earth is today, ice was solid too. Seeds of planets could grow several times as heavy as the Earth and then pull in gas before the young Sun blew it away.

Gravity at the surface is

$$g=\\frac{GM}{R^2}$$

Mass raises it, size lowers it. Saturn has 95 Earth masses but is 9.1 times as wide, and $95/9.1^2$ is close to one.

Density tells what a planet is made of. Rock has about 3 grams per cubic centimetre, iron nearly 8 and more under pressure. The Earth with 5.5 must therefore have a heavy core, which was argued long before anyone had seen earthquake waves pass through it.

Mercury is odd. It is small, yet almost as dense as the Earth, so its iron core fills more than four fifths of its radius. Perhaps a collision removed much of its rock.

The surfaces are maps made from spacecraft images. Colours of Uranus and Neptune in older pictures were strengthened. Newer work shows that both are a similar pale greenish blue.`,
    ask: { q: 'A planet has eight times the mass of the Earth and twice its width. How strong is gravity at its surface?', a: ['Twice as strong as on Earth', 'Four times as strong', 'Eight times as strong', 'The same'], right: 0, why: 'Mass gives a factor of eight, the doubled distance to the centre a factor of one quarter. Together that is two.' },
    src: [FACT, { text: 'Irwin et al. 2024, Modelling the seasonal cycle of Uranus’s colour and magnitude, and comparison with Neptune, MNRAS 527, 11521', url: 'https://doi.org/10.1093/mnras/stad3761' }], also: ['inside-the-earth', 'solar-system-is-empty'] },
  { id: 'inside-the-earth', lab: 'planets', title: 'Inside the Earth', level: 1, line: 'Beneath 2900 kilometres of rock lies a ball of iron as large as Mars, most of it liquid.', set: { view: 'inside', body: 'earth', by: 'r', spin: true },
    shots: [
      { title: 'Cut open', say: 'If you could cut the Earth like an apple, this is what you would see. Nobody has been there. The deepest hole ever drilled is twelve kilometres. The centre is at 6371.', cam: { az: -52, el: 14, dist: 1, turn: 2 }, show: ['sure'] },
      { title: 'The skin', say: 'Everything you know, every mountain and ocean, lies on the crust. It is about seven kilometres thick under the sea and 35 on land. On this model it is thinner than the peel of an apple.', cam: { at: 'Crust', az: -30, el: 22, dist: 0.8, turn: -1.5 } },
      { title: 'The mantle', say: 'Below it, hot rock down to 2900 kilometres. It is solid, and yet over millions of years it flows, a few centimetres each year. It carries the continents along.', cam: { at: 'Lower mantle', az: -58, el: 12, dist: 1.1, turn: 1.6 } },
      { title: 'A sea of iron', say: 'Then a sharp boundary, and iron as runny as water. It churns, and its currents make the magnetic field that turns a compass and guards the air.', cam: { at: 'Liquid iron outer core', az: -30, el: 16, dist: 1.1, turn: -1.6 } },
      { title: 'The centre', say: 'At the very middle the iron is solid again, though it is about as hot as the surface of the Sun. The weight of the whole planet squeezes it so hard that it cannot melt.', cam: { at: 'Solid iron inner core', az: -50, el: 16, dist: 1.2, turn: 1.6 } },
    ],
    yours: { text: 'Open the other worlds. For which of them does the panel say that the inside was really measured?', keys: ['body'], set: { body: 'mars' } },
    deep: `What we know comes mostly from earthquakes. Waves bend, speed up and bounce at boundaries, and thousands of recordings can be turned into a map of the inside. The film "How earthquakes show the core" follows them.

Pressure at the centre is about 3.6 million times that of the air. It can be estimated from the weight of what lies above. For a ball of even density

$$P_c=\\frac{3GM^2}{8\\pi R^4}\\approx1.7\\times10^{11}\\ \\text{Pa}$$

The true value is twice as high, because the heavy iron sits at the centre.

The temperature is known less well, about 5200 to 5700 kelvin at the boundary of the inner core. It comes from experiments that squeeze iron between diamonds or with shock waves and find where it melts.

The heat has two sources of roughly similar size. One is left over from the time when the Earth grew by collisions. The other is the slow decay of uranium, thorium and potassium. As the core cools, the inner core grows by about a millimetre each year. The heat and the light elements released keep the outer core stirring. Without this the magnetic field would fade.

Venus is nearly a twin of the Earth, but it has no such field. We do not know why. Nobody has yet had an earthquake recorder that survived there for long.`,
    ask: { q: 'The inner core is hotter than the liquid iron around it. Why is it solid?', a: ['It is made of a different metal', 'The higher pressure raises the melting point above the temperature there', 'It turns more slowly', 'It is shielded from heat by the mantle'], right: 1, why: 'Squeezing most substances makes it harder for them to melt. Towards the centre the melting point rises faster than the temperature.' },
    src: [PREM, { text: 'Anzellini et al. 2013, Melting of iron at Earth’s inner core boundary based on fast X-ray diffraction, Science 340, 464', url: 'https://doi.org/10.1126/science.1233514' }], also: ['quakes-show-the-core', 'radiation-belts'] },
  { id: 'ocean-under-ice', lab: 'planets', title: 'An ocean under ice', level: 2, line: 'A moon of Jupiter hides more water than all the seas of the Earth.', set: { view: 'inside', body: 'europa', by: 'r', spin: true },
    shots: [
      { title: 'Europa', say: 'Europa circles Jupiter every three and a half days. It is a little smaller than our Moon and covered with ice as hard as rock, at 160 degrees below zero.', cam: { az: -50, el: 14, dist: 1, turn: 2 }, show: ['sure'] },
      { title: 'Hardly a crater', say: 'A surface without craters is young, because something keeps renewing it. Long dark cracks run around the globe, as if the shell had been bent again and again.', cam: { az: -110, el: 20, dist: 0.62, turn: 3 } },
      { title: 'Salt water', say: 'Beneath the ice there is almost certainly an ocean. It could be 60 to 150 kilometres deep. That would be twice as much water as in all the seas of the Earth.', cam: { at: 'Salty ocean', az: -40, el: 20, dist: 0.8, turn: -1.5 } },
      { title: 'Kept warm by kneading', say: 'Sunlight is far too weak here. The heat comes from Jupiter. Its pull stretches and relaxes the moon on every lap, and the rubbing inside warms it, as a paper clip gets warm when you bend it.', cam: { at: 'Rock', az: -56, el: 12, dist: 1.2, turn: 2 } },
      { title: 'It is not alone', say: 'Here is Ganymede, the largest moon of all. It too has an ocean, buried between layers of ice. In our solar system hidden oceans may be more common than open ones.', set: { body: 'ganymede' }, cam: { az: -52, el: 14, dist: 1, turn: 2 }, show: ['sure'] },
    ],
    yours: { text: 'Look inside Titan as well. In these models, which of the three has its water in contact with rock?', keys: ['body'], set: { body: 'titan' } },
    deep: `The best evidence is magnetic. Jupiter's magnetic field is tilted, so Europa feels it change with a rhythm of about eleven hours. The Galileo spacecraft found that the moon answers with a field of its own that flips in step. Currents must be running in something that conducts, close below the surface. Ice does not conduct well enough. Salt water does.

The kneading works because Europa's orbit is not a perfect circle. Its neighbours Io and Ganymede keep pulling it out of shape. For every lap of Ganymede, Europa makes two and Io four. Io, closest to Jupiter, gets the most heat and is the most volcanic body we know.

Life as we know it needs liquid water, energy and certain elements. An ocean that touches rock may have hot springs like those on the floor of our seas, where whole communities live without sunlight. In Ganymede and Titan a layer of heavy ice probably separates the water from the rock, which makes this harder. A study from 2025 even doubts that Titan has an ocean. It may be slush with pockets of water.

NASA's Europa Clipper left in October 2024 and is due to arrive at Jupiter in 2030. It will pass Europa dozens of times and measure the ice with radar. Europe's JUICE is on its way to Ganymede.

The depths in this model are typical published values. The thickness of the ice is debated, from a few kilometres to more than thirty. Nobody has seen the water.`,
    ask: { q: 'What would the magnetic measurements have shown if Europa were ice and rock all the way through?', a: ['The same changing field, only weaker by half', 'No answer that flips in step with Jupiter’s field', 'A steady field like that of the Earth', 'A stronger answer'], right: 1, why: 'Without a conducting layer there are no currents and no answer. It is the rhythm of the response that gives the ocean away.' },
    src: [{ text: 'Kivelson et al. 2000, Galileo magnetometer measurements: a stronger case for a subsurface ocean at Europa, Science 289, 1340', url: 'https://doi.org/10.1126/science.289.5483.1340' }, { text: 'NASA, Europa Clipper', url: 'https://science.nasa.gov/mission/europa-clipper/' }], also: ['inside-the-earth', 'two-tides-a-day'] },
  { id: 'orion-is-not-a-picture', lab: 'sky', title: 'Orion is not a picture', level: 1, line: 'Step sideways through space and the hunter falls apart.', set: { con: 'Ori', away: 0, lim: 6, lines: true, names: true, rods: true, mw: true },
    shots: [
      { title: 'The hunter', say: 'The night sky as you see it from a dark place. This is Orion: two shoulders, two feet and a belt of three stars in a row.', cam: { dist: 1, turn: 0.3 }, show: ['vis'], holds: r => r.d < 1 },
      { title: 'All on one ceiling?', say: 'The stars look as if they were fixed to one ceiling. They are not. The nearest one of the figure is {near:2} light-years away, the farthest {far:2}.', cam: { dist: 1, turn: 0.3 }, show: ['near', 'far'], chart: 'dist', holds: r => r.far > 20 * r.near },
      { title: 'Leave the Earth', say: 'Now we leave the Earth and move sideways, faster than anything can. The rods show how far each star reaches out. Watch the figure stretch.', ramp: { away: [0, 0.6] }, cam: { dist: 1, turn: 0 }, show: ['d'], secs: 13, holds: r => r.d > 50 },
      { title: 'From the side', say: 'From here there is no hunter. Most stars that seemed to be neighbours have little to do with each other. Only the belt is a family. Our eyes joined the dots, because brains love figures.', ramp: { away: [0.6, 0.95] }, cam: { dist: 1, turn: 0 }, show: ['d', 'far'], secs: 11 },
      { title: 'A real family', say: 'It is not always so. The Big Dipper is made of seven stars, and five of them are 80 to 86 light-years away and move together. They were born from one cloud.', set: { con: 'UMa', away: 0 }, cam: { dist: 1, turn: 0.3 }, show: ['near', 'far'], chart: 'dist' },
    ],
    yours: { text: 'Pick another constellation and travel to its side. Is it a family or an accident?', keys: ['con', 'away', 'lim'], set: { con: 'Cas', away: 0 } },
    deep: `Distances to stars come from a simple trick. Hold up a thumb and close one eye, then the other: the thumb jumps against the background. The Earth's orbit gives us two eyes 300 million kilometres apart. A star that shifts by one second of arc over half that baseline is one parsec away:

$$d\\,[\\text{parsec}]=\\frac1{p\\,[\\text{arc seconds}]},\\qquad1\\ \\text{parsec}=3.26\\ \\text{light-years}$$

No star shifts by that much. Even the nearest manages only 0.77. Friedrich Bessel measured the first one in 1838. The Hipparcos satellite did it for over a hundred thousand stars in the 1990s, and Gaia has now done it for more than a billion.

For very bright, distant stars such as Betelgeuse and the belt of Orion the shift is tiny, and the glare makes it hard to measure. Their distances are uncertain by ten percent or more, and different catalogues disagree.

Constellations are still useful. Since 1930 they are 88 patches with fixed borders, like countries on a map. A comet "in Orion" is simply in that direction.

People have drawn different figures into the same stars. In Japan, the two sides of Orion stood for two warring families, one red and one white. The colours of Betelgeuse and Rigel match.

Stars also move. In a hundred thousand years even the view from Earth will have changed, and the Dipper will look bent.`,
    ask: { q: 'Two stars in a constellation look equally bright. One is ten times farther away. What follows?', a: ['The farther one is ten times brighter in truth', 'The farther one gives off a hundred times as much light', 'They are the same kind of star', 'The nearer one is younger'], right: 1, why: 'Light spreads over a growing sphere, so it weakens with the square of the distance. Ten times farther needs a hundred times the power.' },
    src: [{ text: 'HYG star database, compiled by David Nash from the Hipparcos, Yale and Gliese catalogues', url: 'https://github.com/astronexus/HYG-Database' }, { text: 'ESA, Gaia mission: parallax', url: 'https://www.cosmos.esa.int/web/gaia' }], also: ['sorting-the-stars', 'solar-system-is-empty'] },
  { id: 'spiral-arms', lab: 'galaxy', title: 'Why spiral arms do not wind up', level: 2, line: 'The arms are not things. They are traffic jams.', set: { type: 'spiral', arms: 2, pitch: 24, kind: 'wave', dark: true, sun: true, neb: true, n: 60000 },
    shots: [
      { title: 'A pinwheel', say: 'A spiral galaxy, a hundred billion stars or more. It looks as if it were spinning like a wheel. It is spinning, but not like a wheel.', cam: { az: 14, el: 40, dist: 1, turn: 2 }, show: ['v', 'P'] },
      { title: 'Suppose the arms were real', say: 'Let us paint the stars that are in the arms now and follow them. The inner ones need far less time for a lap than the outer ones.', set: { kind: 'material' }, reset: true, speed: 0.7, cam: { az: 0, el: 60, dist: 0.8, turn: 0.5 }, skip: 1, show: ['laps', 'P'], chart: 'rot' },
      { title: 'Wound to death', say: 'After only {laps:2} laps the arms are wrapped up tight. Our galaxy has turned more than fifty times since it formed. If arms were fixed groups of stars, none would be left.', cam: { az: 0, el: 74, dist: 0.95, turn: 0.5 }, skip: 10, show: ['laps'], holds: r => r.laps > 1 },
      { title: 'A pattern that moves', say: 'Now the arms are a wave. Stars pass through and crowd together on the way, like cars near a slow lorry. The jam stays, though the cars in it change all the time.', set: { kind: 'wave' }, reset: true, cam: { az: 20, el: 50, dist: 0.9, turn: 1 }, skip: 45, show: ['laps'] },
      { title: 'Why they shine', say: 'Gas is squeezed in the jam and collapses into new stars. The brightest are blue and die before they can leave. That is why the arms glow, even though they hold only a few more stars than the gaps.', cam: { az: 40, el: 18, dist: 0.42, turn: 2 } },
    ],
    yours: { text: 'Switch between stuff and wave with different angles. How long does an arm of stuff last?', keys: ['kind', 'pitch', 'arms'], set: { kind: 'material' } },
    deep: `Stars at different distances have nearly the same speed, about 230 kilometres per second near us. The outer ones have farther to go. The time for one lap at radius $R$ is

$$P=\\frac{2\\pi R}{v}$$

At the Sun's distance it is about 220 million years. The Sun has made some twenty laps since it was born. This "winding problem" was clear by the 1920s.

C. C. Lin and Frank Shu proposed in 1964 that the arms are waves of density. Each star moves on a slightly oval path. If the ovals of neighbouring stars are turned a little against each other, they crowd along a spiral. The laboratory simplifies this: its stars run on circles and only light up in the arm.

How long one pattern lasts is still debated. Computer models often show arms that form, wind up and are replaced by new ones after a few laps. Others seem to be stirred by a passing neighbour, as in the Whirlpool Galaxy, or by a central bar like the one in our own galaxy. The simple picture of one eternal wave is probably too neat.

The model here computes the paths of the stars from the total pull of bulge, disc and dark matter. The shape of the wave is given by hand, not produced by gravity between the stars.`,
    ask: { q: 'The Sun is at the edge of a small arm now. Where will it be in 100 million years?', a: ['In the same arm, since it belongs to it', 'Shifted against the arms, because stars and pattern do not move at the same speed', 'At the centre of the galaxy', 'Outside the galaxy'], right: 1, why: 'Stars and pattern move at different speeds. The Sun moves almost as fast as the pattern, so it drifts only slowly. Stars further in overtake the arms again and again.' },
    src: [{ text: 'Lin and Shu 1964, On the spiral structure of disk galaxies, Astrophysical Journal 140, 646', url: 'https://doi.org/10.1086/147955' }, { text: 'Dobbs and Baba 2014, Dawes review 4: spiral structures in disc galaxies, PASA 31, e035', url: 'https://doi.org/10.1017/pasa.2014.31' }, BT], also: ['weight-nobody-sees', 'when-galaxies-meet'] },
  { id: 'weight-nobody-sees', lab: 'galaxy', title: 'The weight nobody can see', level: 2, line: 'The outer stars move so fast that they ought to fly away.', set: { type: 'barred', arms: 2, pitch: 15, kind: 'wave', dark: true, sun: true, neb: true, n: 60000 },
    shots: [
      { title: 'Weighing a galaxy', say: 'You can weigh a galaxy by watching how fast its stars go round. The faster they move at a given distance, the more mass must be pulling them inwards.', cam: { az: 14, el: 30, dist: 1, turn: 2 }, show: ['v', 'M'] },
      { title: 'What we expected', say: 'If only stars and gas had weight, speed should fall towards the edge, as the outer planets move more slowly around the Sun. Without anything else, stars at 18 thousand parsecs would do {v2:3} kilometres per second.', set: { dark: false }, cam: { az: 40, el: 24, dist: 0.8, turn: 2 }, show: ['v2'], chart: 'rot', holds: r => r.v2 < 190, secs: 15 },
      { title: 'What we see', say: 'But the measured speed hardly drops. It is about {v2:3} out there. Vera Rubin and Kent Ford found the same in one galaxy after another in the 1970s.', set: { dark: true }, cam: { az: 60, el: 16, dist: 0.7, turn: 2 }, show: ['v', 'v2'], chart: 'rot', holds: r => r.v2 > 195 },
      { title: 'A great dark ball', say: 'So there must be more mass, spread far beyond the visible disc. It gives no light and casts no shadow. We call it dark matter, which is a name and not an explanation.', cam: { az: 20, el: 40, dist: 1.5, turn: 2 }, show: ['v2'] },
      { title: 'And in clusters', say: 'This is a cluster of galaxies. Its members move so fast that it should have scattered long ago. Fritz Zwicky noticed this in 1933. Hardly anyone believed him.', set: { type: 'cluster' }, cam: { az: 14, el: 25, dist: 1, turn: 3 } },
    ],
    yours: { text: 'Take the dark matter away and put it back while watching the curve. Where does the difference begin?', keys: ['dark', 'type'], set: { type: 'spiral', dark: false } },
    deep: `For a star on a round path, the pull of the mass $M(R)$ inside its orbit must supply the turning:

$$v^2=\\frac{G\\,M(R)}{R}$$

If all the mass sat near the centre, $v$ would fall as $1/\\sqrt R$. A curve that stays flat means that $M(R)$ keeps growing in step with $R$, well beyond the last visible stars.

Three other kinds of evidence point the same way. Clusters of galaxies bend the light of objects behind them more strongly than their visible matter could. In the Bullet Cluster two clusters have passed through each other, and most of the mass went on ahead while the hot gas stayed behind. And the pattern in the oldest light of the universe fits only if there is about five times as much dark matter as ordinary matter.

What it is, nobody knows. Known particles have been ruled out, and detectors deep underground have waited for decades without a confirmed signal. A minority of researchers try instead to change the law of gravity. That works surprisingly well for single galaxies and poorly for clusters and for the oldest light.

Our own galaxy may be less simple than this model. Recent studies with the Gaia satellite suggest that its curve does fall in the outermost parts, which would mean less dark matter than was thought. The debate is open.`,
    ask: { q: 'In a galaxy, the speed of the stars is the same at 10 and at 20 thousand parsecs. How does the mass inside 20 compare with that inside 10?', a: ['It is the same', 'It is about twice as large', 'It is four times as large', 'It is half as large'], right: 1, why: 'From v² = GM/R, equal speed at twice the distance needs twice the mass, even if almost no stars are seen there.' },
    src: [{ text: 'Rubin, Ford and Thonnard 1980, Rotational properties of 21 SC galaxies, Astrophysical Journal 238, 471', url: 'https://doi.org/10.1086/158003' }, { text: 'Clowe et al. 2006, A direct empirical proof of the existence of dark matter, ApJ Letters 648, L109', url: 'https://doi.org/10.1086/508162' }, PLANCK], also: ['spiral-arms', 'universe-grew-a-web'] },
  { id: 'when-galaxies-meet', lab: 'collision', title: 'When galaxies meet', level: 1, line: 'Two hundred billion stars pass through each other, and not two of them touch.', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1, n: 9000, color: 'galaxy', paths: true },
    shots: [
      { title: 'Two neighbours', say: 'Two galaxies of equal weight fall towards each other. They are {sep:2} thousand parsecs apart, about a quarter of a million light-years.', reset: true, cam: { az: 19, el: 34, dist: 1, turn: 2 }, show: ['sep', 'v'], play: true, speed: 0.25, holds: r => r.vm > 0 },
      { title: 'The first pass', say: 'They sweep past each other. No stars collide. If a star were a cherry, the next one would be in another city. It is gravity that does the damage.', cam: { az: 30, el: 28, dist: 0.62, turn: 3 }, show: ['sep', 'v'], chart: 'sep', speed: 0.2 },
      { title: 'Tides', say: 'The near side of each disc is pulled harder than the far side. So both are stretched, just as the Moon stretches our oceans. Stars are flung out in long arcs.', cam: { az: 0, el: 60, dist: 0.85, turn: 2 }, show: ['lost', 'sep'], speed: 0.18 },
      { title: 'Two tails', say: 'Long tails trail behind them, thinner and thinner. Astronomers see exactly such pairs. The most famous is called the Antennae.', cam: { az: 40, el: 40, dist: 1.35, turn: 2 }, speed: 0.32, show: ['lost', 'sep'], holds: r => r.lost > 5 },
      { title: 'Our own future', say: 'The Andromeda galaxy is coming towards us at 110 kilometres per second. In some billions of years it may meet ours. No star would be likely to hit the Sun, but by then it may already have burned out.', cam: { az: 70, el: 30, dist: 1.8, turn: 3 }, speed: 0.25, show: ['sep'], chart: 'sep' },
    ],
    yours: { text: 'Make one disc turn the other way round. Which direction gives the longest tails?', keys: ['inc1', 'inc2', 'ratio'], set: { inc1: 180, inc2: 0 } },
    deep: `Alar and Juri Toomre did this experiment in 1972 with a few hundred points on an early computer. They showed that gravity alone makes bridges and tails, which had puzzled people since photographs of strange pairs were collected in the 1960s.

The key is resonance. If a disc turns in the same direction as the other galaxy passes, stars on the near side travel along with the intruder and feel its pull for a long time. If it turns the opposite way, each star is pulled briefly forwards and then backwards, and little happens.

The method here is the Toomres' own: two heavy centres move under their mutual pull, and light test stars respond to both. It gives the tails correctly and runs on any computer. It leaves out one important effect. In reality the dark halos drag on each other and take energy out of the orbit, so galaxies that pass closely fall back and merge. In this model they fly on, unless you give them a bound orbit.

Gas behaves differently from stars. Clouds do collide, are squeezed, and form new stars at a furious rate. After a merger the gas is used up, the discs are gone, and what remains is usually a round, reddish galaxy.

As for Andromeda, a study from 2025 with newer data finds that a collision with us in the next ten billion years is about as likely as not. Older textbooks give it as certain.`,
    ask: { q: 'Why do stars almost never hit each other when galaxies collide?', a: ['Their light pushes them apart', 'They are tiny compared with the gaps between them', 'Dark matter shields them', 'They steer around each other'], right: 1, why: 'Stars near us are about 30 million of their own widths apart. Even two galaxies on top of each other are almost entirely empty.' },
    src: [{ text: 'Toomre and Toomre 1972, Galactic bridges and tails, Astrophysical Journal 178, 623', url: 'https://doi.org/10.1086/151823' }, { text: 'Sawala et al. 2025, No certainty of a Milky Way–Andromeda collision, Nature Astronomy 9, 1206', url: 'https://doi.org/10.1038/s41550-025-02563-1' }], also: ['spiral-arms', 'two-tides-a-day'] },
  { id: 'black-hole-looks', lab: 'blackhole', title: 'What a black hole looks like', level: 1, line: 'You see its front, its top and its underside at the same time.', set: { M: 6500000000, dist: 22, inc: 7, disc: true, inner: 3, outer: 12, dop: true, bend: true, grid: false },
    shots: [
      { title: 'A shadow with a crown', say: 'A black hole with a disc of glowing gas, seen almost from the side. Every ray of light in this picture was followed back along its curved path.', cam: { az: 16, el: 7, dist: 1, turn: 2 }, show: ['rs', 'sh'] },
      { title: 'Take gravity’s lens away', say: 'If light travelled straight, you would see this: a flat ring with its far half hidden behind the dark ball. Remember it.', set: { bend: false, dop: false }, cam: { az: 20, el: 7, dist: 0.9, turn: 2 } },
      { title: 'And back', say: 'With gravity, light from the far side is bent over the top and under the bottom. The arch above the hole is the back of the disc. You are looking round a corner.', set: { bend: true }, cam: { az: 24, el: 6, dist: 0.75, turn: 2 }, chart: 'def' },
      { title: 'One side brighter', say: 'The gas races round at up to half the speed of light. Where it comes towards you its light is stronger and bluer. Where it moves away it is dim. That is why the ring is lopsided.', set: { dop: true }, cam: { az: 30, el: 9, dist: 0.7, turn: 2 }, show: ['orb'] },
      { title: 'From above', say: 'Seen from above, the disc is a simple ring again. In the middle is the shadow. It is more than twice as wide as the hole itself, because rays that pass nearby are swallowed too.', cam: { az: 40, el: 70, dist: 1, turn: 2 }, show: ['sh', 'rs'], holds: r => Math.abs(r.sh - 2.598) < 0.01 },
    ],
    yours: { text: 'Move closer and lower. Then switch off the bending to see what each part of the picture owes to it.', keys: ['bend', 'dop', 'inner', 'outer'] },
    deep: `The size of a black hole without spin follows from its mass alone. The horizon, from which nothing returns, has the radius

$$r_s=\\frac{2GM}{c^2}$$

For the Sun this would be 3 kilometres, for the Earth 9 millimetres. The hole here has 6.5 billion Suns, like the one in the galaxy M87. Its horizon is larger than the orbit of Pluto.

The picture is made by following light backwards from your eye, one ray for each point of the screen, through the curved space around the hole. Rays that end in the horizon give black. Rays that cross the disc pick up its glow. The edge of the shadow lies at $\\sqrt{27}/2=2.6$ horizon radii.

Jean-Pierre Luminet made the first such picture in 1979. He used punch cards and drew the dots by hand. The film Interstellar showed a very similar disc in 2014, but left out the difference in brightness, because it looked confusing.

In April 2019 the Event Horizon Telescope, eight observatories linked across the Earth, published the first real image, of M87. It shows a blurred ring that is brighter at the bottom, with a shadow of the predicted size.

This model leaves out the spin of the hole, which would shift and flatten the shadow slightly, and it colours the disc as if it glowed like hot metal. Real discs of this kind shine mostly in X-rays or radio waves.`,
    ask: { q: 'The bright arch above the shadow is an image of which part of the disc?', a: ['The part in front of the hole', 'The part behind the hole', 'A second disc standing upright', 'The horizon itself'], right: 1, why: 'Light that starts upwards from the far side is bent down towards you. The brain, which expects straight rays, places it above the hole.' },
    src: [{ text: 'Luminet 1979, Image of a spherical black hole with thin accretion disk, A&A 75, 228' }, { text: 'Event Horizon Telescope Collaboration 2019, First M87 results I, ApJ Letters 875, L1', url: 'https://doi.org/10.3847/2041-8213/ab0ec7' }], also: ['light-goes-round', 'near-light-speed'] },
  { id: 'light-goes-round', lab: 'blackhole', title: 'Light that goes round and round', level: 3, line: 'Near a black hole you could see the back of your own head.', set: { M: 6500000000, dist: 14, inc: 12, disc: false, dop: true, bend: true, grid: true, inner: 3, outer: 12 },
    shots: [
      { title: 'A grid behind it', say: 'A black hole in front of a sky painted with lines. Far from the hole the lines are straight. Near it, space itself is curved, and light has no straight way to take.', cam: { az: 16, el: 12, dist: 1, turn: 3 }, show: ['sh'] },
      { title: 'A gentle bend', say: 'A ray that passes at a good distance is bent a little. Our Sun does this too: by about half a thousandth of a degree. In 1919 that tiny shift made Einstein famous.', cam: { az: 40, el: 10, dist: 0.9, turn: 3 }, chart: 'def', eq: '\\alpha\\approx\\frac{4GM}{c^2 b}' },
      { title: 'Half a turn, a full turn', say: 'Closer in, the bend grows without limit. Some rays turn back. Some make a full circle before they leave. Each time, the whole sky is repeated in a thinner ring.', cam: { az: 60, el: 8, dist: 0.6, turn: 3 }, chart: 'def' },
      { title: 'The circle of light', say: 'At one and a half horizon radii, light can run round in a circle. Stand there, look straight ahead, and you see the back of your own head. But the path is a knife edge: the slightest error, and the ray falls in or escapes.', cam: { az: 80, el: 6, dist: 0.5, turn: 3 }, show: ['rs', 'sh'], secs: 15 },
      { title: 'A ring you could photograph', say: 'With glowing gas, these looping rays pile up into a thin bright line around the shadow. Nobody has resolved it yet. Its shape would be a new and sharp test of Einstein’s theory.', set: { disc: true, grid: false }, cam: { az: 30, el: 20, dist: 0.8, turn: 2 }, show: ['sh'] },
    ],
    yours: { text: 'Read the graph: how close must a ray pass to be bent by 90 degrees?', keys: ['grid', 'disc', 'bend'], set: { grid: true, disc: false } },
    deep: `Light around a black hole without spin obeys a surprisingly short equation. With $u=1/r$ and lengths measured in horizon radii,

$$\\frac{d^2u}{d\\varphi^2}+u=\\frac32u^2$$

The left side alone gives a straight line. The right side is Einstein's addition. It is tiny far away and takes over near the hole. The laboratory solves this equation for every point of the picture.

A circle means that $u$ stays constant, so $u=\\tfrac32u^2$ and $r=1.5$. This is the photon sphere. A ray that would pass at a distance of $\\sqrt{27}/2=2.6$ if it went straight spirals towards it. A little farther out it escapes after some loops, a little closer it falls in. Each extra half turn needs the aim to be about 23 times more exact ($e^\\pi$). So the rings get thinner by that factor every time.

In 1919 two British expeditions photographed stars near the eclipsed Sun and compared their places. Einstein had predicted a shift of 1.75 seconds of arc at the edge, twice what Newton's law would give for particles of light. The plates agreed with Einstein. Radio telescopes have since confirmed it to about one part in ten thousand.

Whole galaxies bend light too. They turn more distant ones into arcs and rings, and astronomers use them as natural telescopes.`,
    ask: { q: 'You stand far away from a black hole. You send a flash towards the hole at different distances. What can come back to you directly from the hole?', a: ['Nothing, since black holes swallow everything', 'Light that was bent by half a turn', 'Only light reflected at the horizon', 'Only slower light'], right: 1, why: 'A ray that passes at just the right distance is bent by 180 degrees and returns. A black hole is, in a thin ring, a mirror.' },
    src: [{ text: 'Will 2014, The confrontation between general relativity and experiment, Living Reviews in Relativity 17, 4', url: 'https://doi.org/10.12942/lrr-2014-4' }, { text: 'Johnson et al. 2020, Universal interferometric signatures of a black hole’s photon ring, Science Advances 6, eaaz1310', url: 'https://doi.org/10.1126/sciadv.aaz1310' }], also: ['black-hole-looks'] },
  { id: 'life-of-the-sun', lab: 'starlife', title: 'The life of the Sun', level: 1, line: 'It is halfway through. The end will be quiet, but not for us.', set: { view: 'life', m: 1, f: 0, orb: true },
    shots: [
      { title: 'A cloud falls together', say: 'It began as a cold cloud of gas and dust. Gravity pulled it together, and as it shrank it grew hot. After some tens of millions of years the centre reached ten million degrees.', set: { f: 0.02 }, play: false, cam: { az: 14, el: 22, dist: 1, turn: 3 }, show: ['st'] },
      { title: 'The long day', say: 'Then hydrogen began to turn into helium, and the shrinking stopped. The Sun has shone like this for 4.6 billion years and will do so for about five billion more.', set: { f: 0.3 }, play: false, cam: { az: 30, el: 16, dist: 0.8, turn: 3 }, show: ['st', 'L', 'T'], chart: 'L', holds: r => r.st === 'Main sequence' },
      { title: 'It swells', say: 'When the hydrogen in the centre is gone, the core shrinks and the outside swells. The Sun becomes a red giant, more than a hundred times as wide as today, and swallows Mercury and Venus.', ramp: { f: [0.45, 0.72] }, play: false, cam: { az: 40, el: 24, dist: 1.1, turn: 2 }, show: ['R', 'au', 'T'], chart: 'R', secs: 15 },
      { title: 'The shell', say: 'It becomes unstable and puffs its outer layers into space. For a few thousand years they glow as a coloured shell. Every carbon atom in your body was once inside a star.', ramp: { f: [0.76, 0.88] }, play: false, cam: { az: 20, el: 14, dist: 1.1, turn: 3 }, show: ['st', 'T'], secs: 12 },
      { title: 'An ember', say: 'What is left is a white dwarf, half the mass of the Sun packed into a ball the size of the Earth. It makes no more energy. It only cools, for longer than the universe has existed.', set: { f: 1 }, play: false, cam: { az: 50, el: 18, dist: 0.9, turn: 4 }, show: ['st', 'R', 'T'], holds: r => /[Dd]warf/.test(r.st) },
    ],
    yours: { text: 'Take a star of a fifth of the Sun’s mass, then one of three. Which lives longer?', keys: ['m', 'f'], set: { m: 0.2, f: 0.3 } },
    deep: `A star is a contest between weight, which pulls inwards, and pressure, which pushes out. As long as there is fuel, the two balance. If the centre burned a little too fast, it would expand, cool and slow down. This thermostat keeps the Sun steady.

Four hydrogen nuclei weigh 0.7 percent more than the helium nucleus they become. The missing mass leaves as energy:

$$E=\\Delta m\\,c^2$$

The Sun loses 4.3 million tonnes in this way every second. It has enough hydrogen at its centre for ten billion years in all.

It does not shine perfectly evenly. It is now about 40 percent brighter than at the beginning, and it goes on brightening by roughly one percent every hundred million years. Long before the red giant, in about one billion years, the Earth will be too hot for oceans.

Whether the Earth itself is swallowed is a close call. The giant Sun loses mass, so the orbits of the planets grow. But drag in its outer layers pulls inwards. A detailed study in 2008 concluded that the Earth will not escape.

The steps in this laboratory follow simple formulas fitted to published models, with the stages stretched so that you can see the short ones. On a true time line, nine tenths of the film would show the same yellow ball.

The Sun is too light to explode. That needs at least about eight times its mass.`,
    ask: { q: 'A star has ten times the mass of the Sun and shines three thousand times as brightly. Compared with the Sun, how long does its fuel last?', a: ['Ten times longer', 'About the same', 'About three hundred times shorter', 'Three thousand times shorter'], right: 2, why: 'It has ten times the fuel and burns it three thousand times as fast. Heavy stars live briefly.' },
    src: [CARROLL, { text: 'Schröder and Smith 2008, Distant future of the Sun and Earth revisited, MNRAS 386, 155', url: 'https://doi.org/10.1111/j.1365-2966.2008.13022.x' }], also: ['how-a-star-explodes', 'why-stars-shine'] },
  { id: 'how-a-star-explodes', lab: 'starlife', title: 'How a star explodes', level: 2, line: 'A core the size of the Earth falls in within a second.', set: { view: 'life', m: 15, f: 0.4, orb: true },
    shots: [
      { title: 'Big and brief', say: 'A star with fifteen times the mass of the Sun. It shines {L:2} times as brightly and burns through its fuel in {life}. Dinosaurs lived for longer than that.', set: { f: 0.3 }, play: false, cam: { az: 14, el: 18, dist: 1, turn: 3 }, show: ['L', 'T', 'life'], chart: 'L', holds: r => r.L > 15000 && parseFloat(String(r.life)) < 15 },
      { title: 'Shells like an onion', say: 'When hydrogen runs out it burns helium, then carbon, neon, oxygen and silicon, each hotter and faster than the last. It swells into a red supergiant.', ramp: { f: [0.5, 0.74] }, play: false, cam: { az: 30, el: 24, dist: 1.1, turn: 2 }, show: ['st', 'R'], chart: 'R', secs: 12 },
      { title: 'Iron, the end', say: 'The last fire makes iron, and iron gives no energy when it fuses. The core has nothing left to hold it up. In less than a second it falls in, at a quarter of the speed of light.', set: { f: 0.755 }, play: false, cam: { az: 45, el: 14, dist: 0.7, turn: 3 }, show: ['st'] },
      { title: 'The blast', say: 'The core stops as a ball twenty kilometres wide. The matter falling onto it bounces, and a flood of neutrinos drives it outwards. For weeks the star shines like a small galaxy.', ramp: { f: [0.76, 0.83] }, play: false, cam: { az: 20, el: 20, dist: 1.2, turn: 2 }, show: ['st', 'L'], secs: 13 },
      { title: 'What is left', say: 'This is a real one, Cassiopeia A, whose light reached us about 350 years ago. The model was made from X-rays, infrared and visible light. The blast still runs outwards at {v}.', set: { view: 'cas' }, cam: { az: 14, el: 20, dist: 1, turn: 6 }, show: ['d', 'v'] },
    ],
    yours: { text: 'Find the mass above which a black hole is left instead of a neutron star, in this model.', keys: ['view', 'm', 'f'], set: { view: 'life', m: 20, f: 1 } },
    deep: `The stages speed up dramatically. A star of about 20 Suns burns hydrogen for eight million years, helium for one million, carbon for about a thousand, oxygen for about a year and silicon for days.

Iron and nickel hold their nucleons most tightly. Fusing them costs energy. When the iron core exceeds about 1.4 times the mass of the Sun, the pressure of its electrons can no longer support it. This limit was found by Subrahmanyan Chandrasekhar in 1930, on the ship from India to England.

In the collapse electrons are pressed into protons, which makes neutrons and neutrinos. About $3\\times10^{46}$ joules are set free. That is a hundred times what the Sun radiates in its whole life. Ninety-nine percent leaves as neutrinos, one percent as the blast, and only a hundredth of that as light. In 1987, detectors on Earth caught about two dozen neutrinos from such an event, hours before the light was seen.

How exactly the stalled shock is revived has kept computers busy for fifty years. Only recent simulations in three dimensions explode by themselves.

The explosion spreads oxygen, silicon and iron through the galaxy. The heaviest elements, such as gold, are made where two neutron stars merge, as was observed in 2017. Whether there are other important sources is still open.

The border between neutron stars and black holes is not sharp in nature. The single value used in this model is a simplification.`,
    ask: { q: 'Why does a star not gain energy from fusing iron?', a: ['Iron is a metal', 'Iron nuclei are already bound most tightly', 'There is too little iron in a star', 'Iron cannot get hot enough'], right: 1, why: 'Fusion sets energy free only if the product is held more tightly than the parts. Iron and nickel sit at the top of that scale.' },
    src: [CARROLL, { text: 'Janka 2012, Explosion mechanisms of core-collapse supernovae, Annual Review of Nuclear and Particle Science 62, 407', url: 'https://doi.org/10.1146/annurev-nucl-102711-094901' }, { text: 'NASA, Chandra X-ray Observatory: Cassiopeia A in 3D', url: 'https://chandra.si.edu/deadstar/cassa.html' }], also: ['why-stars-shine', 'life-of-the-sun'] },
  { id: 'sorting-the-stars', lab: 'stars', title: 'Sorting the stars', level: 2, line: 'Plot heat against brightness, and the sky falls into order.', set: { dist: 3260, naked: false, mass: 1, radii: true, names: true, real: true },
    shots: [
      { title: 'Not a map', say: 'This is not a map of the sky. Each of these {n:3} real stars is placed by two things: hot ones to the left, bright ones to the top. Depth is their distance from us.', cam: { az: 9, el: 7, dist: 1, turn: 1.5 }, show: ['n'], holds: r => r.n > 20000 },
      { title: 'A long band', say: 'They could lie anywhere. Instead most fall on one band, from hot and bright to cool and faint. All these stars do the same thing: they turn hydrogen into helium. Where one sits depends on its mass.', cam: { az: 0, el: 2, dist: 0.8, turn: 0.4 }, tags: [['The Sun', 'The Sun']], secs: 14 },
      { title: 'Slide along it', say: 'Here a model star grows from a third of the Sun’s mass to twenty times as much. It climbs the band and turns from red through yellow to blue. Its life shrinks to {life}.', ramp: { mass: [0.3, 20] }, cam: { az: 6, el: 4, dist: 0.9, turn: 0.5 }, show: ['cl', 'T', 'life'], secs: 14, holds: r => /million/.test(r.life) },
      { title: 'Cool and yet bright', say: 'At the upper right are stars that are cool but bright. That is only possible if they are enormous. They are giants, old stars that have swollen up.', cam: { at: 'Arcturus', az: 20, el: 6, dist: 0.5, turn: 2 }, tags: [['Arcturus, a giant', 'Arcturus']] },
      { title: 'What your eyes miss', say: 'Now only the stars you can see without a telescope. Almost all are brighter than the Sun. The faint red dwarfs, three quarters of all stars, are missing. The night sky is a very biased sample.', set: { naked: true, mass: 3 }, cam: { az: 9, el: 7, dist: 1, turn: 1.5 }, show: ['n'], holds: r => r.n < 12000 },
    ],
    yours: { text: 'Look only at stars within 50 light-years. What kind is most common there?', keys: ['dist', 'naked', 'mass'], set: { dist: 50, naked: false } },
    deep: `Ejnar Hertzsprung and Henry Norris Russell drew the first of these diagrams around 1911, independently of each other. It has been the most useful picture in the study of stars ever since.

Brightness, size and temperature are linked. Each square metre of a hot surface radiates in proportion to the fourth power of its temperature, so

$$L=4\\pi R^2\\sigma T^4$$

Lines of equal radius run diagonally through the diagram. A star at the upper right is cool per square metre, so it needs a huge surface.

On the band, called the main sequence, brightness rises roughly as mass to the power 3.5. Since the fuel grows only in step with the mass, a star's life is about

$$t\\approx10\\ \\text{billion years}\\times m^{-2.5}$$

The laboratory uses a more exact formula. The heaviest stars live longer than this rule says, because they can burn a larger share of their gas.

This gives a clock. In a cluster all stars were born together. The hot, bright end of the band empties first. Find the brightest star that is still on it, and you know the age of the cluster. The oldest ones in our galaxy are about 13 billion years old.

At the lower left lie white dwarfs, hot but tiny. They are rare in this catalogue because they are so faint.

Catalogues by brightness favour the bright. Among the nearest stars, where we see everything, red dwarfs dominate. Not a single one of them is visible to the naked eye.`,
    ask: { q: 'Two stars have the same surface temperature. One shines 10 000 times as brightly. What is different?', a: ['It is 100 times as wide', 'It is 10 000 times as wide', 'It is much closer', 'It burns another fuel'], right: 0, why: 'At equal temperature, brightness grows with the surface, which grows with the square of the radius. A hundred squared is ten thousand.' },
    src: [CARROLL, { text: 'HYG star database', url: 'https://github.com/astronexus/HYG-Database' }], also: ['life-of-the-sun', 'orion-is-not-a-picture'] },
  { id: 'falling-round-earth', lab: 'orbits', title: 'Falling round the Earth', level: 1, line: 'Astronauts do not float because there is no gravity. They are falling.', set: { body: 'earth', h: 400, v: 0.7, gamma: 0, inc: 0, j2: false, warp: '600', dv: 100 },
    shots: [
      { title: 'Newton’s cannon', say: 'Newton imagined a cannon on a very high mountain. Fire the ball sideways. It falls in a curve and lands some way off.', reset: true, cam: { az: 19, el: 24, dist: 0.8, turn: 2 }, show: ['state', 'v'], play: true, skip: 1, holds: r => r.state !== 'escaping' },
      { title: 'A little faster', say: 'Fire it faster and it lands farther away. The ground curves down beneath it, so it has to fall farther to reach it.', set: { v: 0.93 }, reset: true, cam: { az: 40, el: 16, dist: 0.75, turn: 2 }, show: ['state', 'v'], skip: 1.5 },
      { title: 'Fast enough', say: 'At {v:3} kilometres per second the ground curves away just as fast as the ball falls. It never lands. It is in orbit, falling all the way.', set: { v: 1 }, reset: true, cam: { az: 30, el: 28, dist: 0.75, turn: 2 }, show: ['v', 'h', 'T'], skip: 0.6, eq: 'v=\\sqrt{\\frac{GM}{r}}', holds: r => r.state === 'in orbit' && Math.abs(r.v - 7.67) < 0.05 },
      { title: 'Why they float', say: 'The space station does this in {T}. Gravity up there is still almost nine tenths as strong as on the ground. But the station and the people in it fall together, so nothing presses them to the floor.', cam: { at: 'Satellite', az: -20, el: 14, dist: 0.45, turn: 2 }, show: ['T', 'h'], secs: 14, holds: r => (6371 / (6371 + r.h)) ** 2 > 0.86 && r.state === 'in orbit' },
      { title: 'Too fast', say: 'At 1.42 times that speed it climbs and never comes back. The way out of any gravity costs exactly the square root of two times the speed of the circle.', set: { v: 1.42 }, reset: true, cam: { az: 20, el: 30, dist: 1.6, turn: 1 }, show: ['state', 'esc', 'ecc'], skip: 4, holds: r => r.ecc > 1 },
    ],
    yours: { text: 'Try the same on the Moon. What speed does a circle need there, and how long does one lap take?', keys: ['body', 'v', 'h'], set: { body: 'moon', v: 1, h: 100 } },
    deep: `Set the pull of gravity equal to what a circle needs:

$$\\frac{GMm}{r^2}=\\frac{mv^2}{r}\\quad\\Rightarrow\\quad v=\\sqrt{\\frac{GM}{r}}$$

The mass $m$ of the satellite drops out. A screw and a space station at the same height have the same speed. For a height of 400 kilometres it is 7.67 kilometres per second, and one lap takes 92 minutes. The crew sees sixteen sunrises a day.

At that height gravity is about 8.7 metres per second squared, 89 percent of the value on the ground. "Zero gravity" is a poor name. Free fall is a better one. You can have it for a moment on a trampoline.

Low orbits are not empty enough to last. Traces of air slow the space station, and it sinks by about two kilometres a month until engines lift it again. Oddly, drag makes a satellite faster: it drops to a lower orbit, where the speed for a circle is higher.

Newton drew his cannon around 1685. It took until 1957 for people to do it, with Sputnik 1.

The laboratory integrates the path step by step, including the bulge of the Earth if you switch it on. That bulge makes real orbits swing slowly round. The mountain in the story does not exist, of course. Without air, a cannon on a hill would do as well.`,
    ask: { q: 'An astronaut outside the station lets go of a wrench without pushing it. What happens?', a: ['It falls to the Earth at once', 'It stays close to the astronaut and orbits too', 'It flies off into space', 'It stops while the station moves on'], right: 1, why: 'The wrench has the same speed and the same height, so it follows the same path. Several tools lost this way have circled the Earth for months.' },
    src: [BMW, { text: 'NASA, International Space Station facts and figures', url: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/' }], also: ['satellite-hangs-still', 'orbits-are-ellipses'] },
  { id: 'satellite-hangs-still', lab: 'orbits', title: 'The satellite that hangs still', level: 1, line: 'It races at three kilometres per second and never leaves its place in the sky.', set: { body: 'earth', h: 420, v: 1, gamma: 0, inc: 0, j2: true, warp: '3600', dv: 100 },
    shots: [
      { title: 'Low and quick', say: 'A satellite at 420 kilometres. It goes round in {T}, while the Earth below turns only a little. From the ground you see it cross the sky in minutes.', reset: true, cam: { az: 19, el: 26, dist: 0.8, turn: 1 }, show: ['T', 'v', 'h'], skip: 1, holds: r => parseFloat(String(r.T)) > 1.5 && parseFloat(String(r.T)) < 1.6 },
      { title: 'Higher is slower', say: 'Lift it to 20 000 kilometres. The pull is weaker and the way longer. One lap now takes {T}. Navigation satellites live about here.', set: { h: 20200 }, reset: true, cam: { az: 30, el: 30, dist: 1, turn: 1 }, show: ['T', 'v'], skip: 1.5, holds: r => /1[12]/.test(String(r.T)) },
      { title: 'The special height', say: 'At 35 786 kilometres one lap takes exactly as long as one turn of the Earth. Seen from the ground, the satellite stands still. A dish can be bolted to the wall and never moved.', set: { h: 35786 }, reset: true, cam: { az: 10, el: 40, dist: 1, turn: 1 }, show: ['T', 'h', 'v'], skip: 3, holds: r => /23\.9/.test(String(r.T)), secs: 14 },
      { title: 'Only one ring', say: 'It works at one height, and only above the equator. All such satellites share this one ring around the Earth. Places on it are handed out by an international office.', cam: { az: 40, el: 70, dist: 1.1, turn: 2 }, show: ['h'] },
      { title: 'When you live far north', say: 'From Siberia that ring lies too low on the horizon. This stretched path solves it. The satellite dives past the south and then hangs over the north for eight of its twelve hours.', set: { h: 600, v: 1.317, inc: 63.4 }, reset: true, cam: { az: 20, el: 14, dist: 1.1, turn: 2 }, show: ['lo', 'T', 'ecc'], skip: 4, holds: r => r.ecc > 0.7, secs: 13 },
    ],
    yours: { text: 'Find the height at which a satellite of Mars would hang still. A day there lasts 24.6 hours.', keys: ['body', 'h', 'warp'], set: { body: 'mars', h: 17000, v: 1, inc: 0 } },
    deep: `Kepler's third law links the size of an orbit with its period:

$$T^2=\\frac{4\\pi^2}{GM}\\,a^3$$

Put in one turn of the Earth, and the radius follows: 42 164 kilometres from the centre, or 35 786 above the ground. One turn is not 24 hours but 23 hours, 56 minutes and 4 seconds. In 24 hours the Earth turns a little more than once, because it has also moved along its path around the Sun.

Arthur C. Clarke described in 1945 how three such stations could connect the whole world. The first to stand still was Syncom 3, which carried pictures of the Tokyo Olympics in 1964.

The distance has a price. A signal needs a quarter of a second to go up and down again. You notice it in telephone calls. That is one reason why new internet satellites fly low, and why thousands of them are needed: each one is in view for only a few minutes.

The pull of the Moon and Sun slowly tilts these orbits, so engines have to correct them. When the fuel is nearly used up, a satellite is lifted by about 300 kilometres into a graveyard orbit, to keep the ring free.

The stretched orbit is called Molniya, "lightning" in Russian. Its tilt of 63.4 degrees is no accident. At this angle the Earth's bulge does not turn the long axis, so the high point stays over the north.`,
    ask: { q: 'Can a satellite hang still in the sky over London?', a: ['Yes, at 35 786 kilometres', 'Yes, but it must fly faster', 'No, because every orbit must circle the centre of the Earth', 'No, because London is too cold'], right: 2, why: 'Every orbit lies in a plane through the centre of the Earth. A satellite over London must also cross the southern half, so it seems to swing north and south.' },
    src: [BMW, { text: 'Clarke 1945, Extra-terrestrial relays, Wireless World 51, 305' }], also: ['falling-round-earth', 'why-mars-has-to-wait'] },
  { id: 'why-mars-has-to-wait', lab: 'transfer', title: 'Why Mars has to wait', level: 2, line: 'The road to Mars opens for a few weeks, every 26 months.', set: { from: 'earth', to: 'mars', launch: 7516, days: 203, orbits: true },
    shots: [
      { title: 'Aim ahead', say: 'On 30 July 2020 the rover Perseverance left the Earth. Mars was not where the rocket pointed. The aim was the place where Mars would be on 18 February 2021.', reset: true, cam: { az: 0, el: 40, dist: 1, turn: 1.5 }, show: ['arr', 'C3'], play: true },
      { title: 'Coasting', say: 'The engine burns for less than an hour. For the next 203 days the craft simply falls around the Sun, on a path that touches both orbits. It slows down as it climbs.', cam: { at: 'Spacecraft', az: 20, el: 34, dist: 0.6, turn: 2 }, skip: 4, show: ['v'], chart: 'v' },
      { title: 'A meeting', say: 'It arrives just as Mars does. The craft is the slower one, so Mars catches it up from behind, at {v2:2} kilometres per second, before its gravity adds more.', cam: { at: 'Mars', az: -20, el: 30, dist: 0.5, turn: 2 }, skip: 8, show: ['v2', 'arr'], holds: r => r.v2 < 3.5 },
      { title: 'Leave a year later', say: 'Now the same trip, started about one year later. Mars is on the wrong side. To get there in 203 days you would need an engine push of {dv:3} kilometres per second instead of 3.9.', set: { launch: 7883 }, reset: true, cam: { az: 0, el: 55, dist: 1.05, turn: 1 }, show: ['dv', 'C3'], skip: 3, holds: r => r.dv > 8 },
      { title: 'Two years and two months', say: 'The Earth runs on the inside track and laps Mars every 26 months. Only then does the short road open. A crew that lands must wait about 500 days for the way home.', set: { launch: 7516 }, cam: { az: 30, el: 44, dist: 1.1, turn: 2 }, show: ['dv', 'lag'], holds: r => r.dv < 4.2 },
    ],
    yours: { text: 'Move the launch by a few weeks and change the travel time. How far can you go before the push becomes too large?', keys: ['launch', 'days', 'to'] },
    deep: `The cheapest path between two circular orbits is half an ellipse that touches both, found by Walter Hohmann in 1925. For Mars it takes

$$t=\\pi\\sqrt{\\frac{(r_1+r_2)^3}{8GM_\\odot}}\\approx259\\ \\text{days}$$

During this time Mars moves 136 degrees. So at launch it must be 44 degrees ahead of the Earth. The angle comes round again after the synodic period:

$$\\frac1S=\\frac1{1.00}-\\frac1{1.88}\\quad\\Rightarrow\\quad S=2.14\\ \\text{years}$$

Real missions trade a bit of fuel for time. This laboratory solves the general question: given two places and a time, which path connects them? The mathematics is due to Johann Heinrich Lambert, in 1761. Every point of a mission planner's "porkchop plot" is one such solution.

The fuel matters because of the rocket equation. For engines with an exhaust speed of 4.4 kilometres per second, each additional 3 kilometres per second doubles the mass you must lift.

The positions of the planets are computed for the true dates. The real Perseverance flew almost this path. A few small corrections on the way are not shown.

The delay in the last reading is the time a signal needs at arrival. Landing takes seven minutes, less than the message about it needs to reach us. When the first signal arrives, the rover has already been on the ground for minutes, whole or in pieces.`,
    ask: { q: 'Venus is closer to the Sun and moves faster than the Earth. How often does the road to Venus open?', a: ['Never', 'Every 19 months', 'Every 26 months, as for Mars', 'Every 225 days, once for each year of Venus'], right: 1, why: 'One over 0.615 years minus one over one year gives a rate of 0.63 per year: once in 1.6 years, or 19 months.' },
    src: [HOR, BMW, { text: 'NASA, Mars 2020: Perseverance rover', url: 'https://science.nasa.gov/mission/mars-2020-perseverance/' }], also: ['grand-tour', 'flying-on-mars'] },
  { id: 'grand-tour', lab: 'voyages', title: 'The grand tour', level: 1, line: 'Once in 176 years the giants line up. Voyager 2 was ready.', set: { craft: 'voyager2', view: 'path', fly: '1', pull: true, orbits: true, others: false },
    shots: [
      { title: 'August 1977', say: 'Voyager 2 leaves the Earth. This is its real path, taken from the tracking records of NASA. In the late 1970s four giant planets stood so that one craft could reach them all.', reset: true, cam: { az: 5, el: 44, dist: 0.6, turn: 1.5 }, show: ['when', 'v'], play: true, speed: 0.35 },
      { title: 'A free push from Jupiter', say: 'In 1979 it passes Jupiter. It falls towards the planet, swings round behind it, and leaves faster than it came. Look at the jump in the curve. No fuel was used.', cam: { at: 'Voyager 2', az: 20, el: 38, dist: 0.5, turn: 1.5 }, skip: 1.4, speed: 0.3, show: ['when', 'v', 'free'], chart: 'v' },
      { title: 'Stolen from a planet', say: 'Up close at Jupiter. Seen from the planet, the craft leaves as fast as it arrived. But Jupiter itself is moving, and it drags the craft along. Jupiter slows down by less than the width of an atom each year.', set: { view: 'flyby', fly: '1' }, cam: { turn: 2, dist: 0.8 }, show: ['v', 'rel'], chart: 'f', speed: 0.8, secs: 15 },
      { title: 'Neptune, 1989', say: 'Uranus in 1986, Neptune in 1989. It skims less than 5000 kilometres above the clouds of Neptune. No other craft has ever visited these two worlds.', set: { fly: '4' }, cam: { turn: 2, dist: 1 }, show: ['when', 'v'], skip: 8, speed: 0.8 },
      { title: 'Still talking', say: 'Since then it has been leaving the Sun for good. In 2018 it entered the space between the stars. Its transmitter has the power of a refrigerator lamp, and we can still hear it.', set: { view: 'path' }, cam: { az: 40, el: 26, dist: 1.4, turn: 2 }, skip: 30, show: ['when', 'r', 'light'], chart: 'r', holds: r => r.free !== 'no' },
    ],
    yours: { text: 'Look at the other encounters, then follow Voyager 1, which gave up the outer planets for a close look at Titan.', keys: ['craft', 'view', 'fly'], set: { craft: 'voyager1', view: 'flyby', fly: '2' } },
    deep: `In 1965 a student on a summer job at the Jet Propulsion Laboratory, Gary Flandro, noticed that Jupiter, Saturn, Uranus and Neptune would be on the same side of the Sun around 1980. The next chance comes in the 2150s. With pushes from each planet the trip to Neptune would take twelve years instead of thirty.

The trick works like a ball thrown at an approaching train. Relative to the train it bounces off as fast as it came. Seen from the platform it leaves with up to twice the speed of the train added:

$$v_{\\text{out}}\\le v_{\\text{in}}+2\\,v_{\\text{planet}}$$

Gravity takes the place of the bounce. The energy comes from the planet's motion, and because the planet is so heavy, nobody notices.

The two Voyagers found volcanoes on Io, the cracked ice of Europa, thin rings around Jupiter, winds of 2000 kilometres per hour on Neptune, and geysers on its moon Triton. Each carries a golden record with greetings in 55 languages and music from Bach to Chuck Berry.

They run on the heat of decaying plutonium, which weakens a little every year. Instruments are being switched off one by one. The signals that arrive are billions of times weaker than what a digital watch needs.

The path here was reduced from the reconstructed trajectory of JPL. The label tells you when a part is a prediction.`,
    ask: { q: 'A spacecraft passes behind Jupiter, as seen along Jupiter’s motion, and gains speed. What if it passes in front?', a: ['It gains even more', 'It loses speed', 'Nothing changes', 'It is captured by the planet'], right: 1, why: 'Then the planet pulls it backwards along its motion. Craft on their way to Mercury or the Sun use this to slow down.' },
    src: [VOY, HOR, { text: 'Flandro 1966, Fast reconnaissance missions to the outer solar system utilizing energy derived from the gravitational field of Jupiter, Astronautica Acta 12, 329' }], also: ['falling-to-the-sun', 'why-mars-has-to-wait'] },
  { id: 'falling-to-the-sun', lab: 'voyages', title: 'Falling to the Sun', level: 2, line: 'The Sun is the hardest place in the Solar System to reach.', set: { craft: 'parker', view: 'path', fly: '1', pull: true, orbits: true, others: false },
    shots: [
      { title: 'Why not just drop it', say: 'You might think that falling into the Sun is easy. But we all start with the speed of the Earth, 30 kilometres per second sideways. To drop, you must first get rid of nearly all of it.', reset: true, cam: { az: 5, el: 46, dist: 1, turn: 1.5 }, show: ['when', 'v'], play: true, speed: 0.4, secs: 14 },
      { title: 'Braking at Venus', say: 'No rocket can do that. So the Parker Solar Probe, launched in 2018, passed Venus seven times. Each time the planet took a little of its sideways speed, and the low point sank.', cam: { at: 'Venus', az: 30, el: 40, dist: 0.8, turn: 2 }, skip: 2, speed: 0.6, show: ['r', 'v'], chart: 'r' },
      { title: 'Closer and closer', say: 'Watch the path tighten, loop after loop. The nearer it dives, the faster it moves past the Sun. Each time the loop got tighter, it broke its own speed record for anything built by people.', cam: { at: [0, 0, 0], az: 10, el: 60, dist: 0.7, turn: 2 }, skip: 1.4, speed: 0.5, show: ['when', 'v', 'r'], chart: 'v' },
      { title: 'Christmas Eve 2024', say: 'On 24 December 2024 it passed 6.1 million kilometres above the surface at 191 kilometres per second. At that speed you would cross the Atlantic in half a minute.', cam: { at: [0, 0, 0], az: 40, el: 40, dist: 0.45, turn: 2 }, reset: true, skip: 28, speed: 0.05, show: ['when', 'v'], holds: r => /^2024-12|^2025-01/.test(r.when) },
      { title: 'A shield of carbon', say: 'Its shield glows at about a thousand degrees, eleven centimetres of carbon foam. Behind it the instruments sit at room temperature and taste the outer air of a star.', cam: { az: 0, el: 40, dist: 0.9, turn: 2 }, show: ['r', 'v'] },
    ],
    yours: { text: 'Compare with Ulysses, which used Jupiter to climb over the poles of the Sun.', keys: ['craft', 'pull'], set: { craft: 'ulysses', pull: false } },
    deep: `The Earth circles the Sun at 29.8 kilometres per second. To fall straight into the Sun a craft must lose all of it. To leave the Solar System it only has to gain 12.3. So it is easier to reach another star, given patience, than our own.

Speed at any point of an orbit follows from its energy:

$$v^2=GM_\\odot\\left(\\frac2r-\\frac1a\\right)$$

For Parker's final orbit the nearest point lies at $r=0.0459$ astronomical units, 9.9 solar radii from the centre, and the farthest near Venus. The formula gives 191 kilometres per second, which is what was measured.

The probe wanted to answer an old riddle. The surface of the Sun has 5500 degrees, but the thin gas far above it, the corona, more than a million. It is as if the air got hotter as you walk away from a fire. Already on its first pass in 2018 the craft found sudden zigzags in the magnetic field, called switchbacks, that may carry some of the heat. In April 2021 it flew through a part of the corona for the first time. The question is not settled.

Why does it not melt? The corona is very hot but extremely thin. Few particles hit the shield. What heats it is the sunlight, about 500 times stronger than at the Earth.

The path was reduced from JPL's published trajectory. Points are close together near the Sun and wide apart elsewhere, so the speed between them is interpolated.`,
    ask: { q: 'A probe should fly to Mercury. What must passing Venus do for it?', a: ['Speed it up', 'Slow it down relative to the Sun', 'Cool it', 'Turn it round'], right: 1, why: 'To reach an inner planet the craft must lose sideways speed. BepiColombo flew past Earth, Venus and Mercury nine times for that before it entered orbit in November 2026.' },
    src: [HOR, { text: 'NASA, Parker Solar Probe', url: 'https://science.nasa.gov/mission/parker-solar-probe/' }, { text: 'Kasper et al. 2021, Parker Solar Probe enters the magnetically dominated solar corona, Physical Review Letters 127, 255101', url: 'https://doi.org/10.1103/PhysRevLett.127.255101' }], also: ['grand-tour', 'falling-round-earth'] },
  { id: 'golden-mirror', lab: 'missions', title: 'The golden mirror', level: 1, line: 'A telescope folded like paper, unfolded a million miles from any repair shop.', set: { craft: 'jwst', explode: 0, person: true, sun: 40, spin: false },
    shots: [
      { title: 'Webb', say: 'The James Webb Space Telescope, launched on Christmas Day 2021. The small figure beside it is a person. The sunshield is as large as a tennis court.', cam: { az: 25, el: 16, dist: 1, turn: 4 }, show: ['w'], tags: [['Person', 'Person, 1.75 m']] },
      { title: 'Eighteen pieces', say: 'No rocket is wide enough for a mirror of six and a half metres. So it is made of eighteen six-sided pieces. Motors shift each one until they act as one, within a fraction of a wave of light.', cam: { az: 10, el: 30, dist: 0.5, turn: 4 }, secs: 12 },
      { title: 'Why gold', say: 'Gold is poor at reflecting blue but almost perfect for heat rays, and those are what Webb collects. All the gold on it, a layer thinner than a soap film, weighs about as much as a golf ball.', cam: { az: -20, el: 24, dist: 0.4, turn: 4 } },
      { title: 'Shade', say: 'A warm telescope would be blinded by its own glow. Five thin sheets keep the Sun out. On one side it is hot enough to boil water, on the other colder than frozen air.', cam: { az: 150, el: 8, dist: 0.8, turn: 4 }, set: { sun: 150 } },
      { title: 'Hubble', say: 'Compare it with Hubble, launched in 1990. That one is a closed tube in low orbit and sees mostly light like our eyes. Astronauts repaired it five times. Webb is too far away for that.', set: { craft: 'hubble', sun: 40 }, cam: { az: 25, el: 16, dist: 1, turn: 4 }, show: ['years'] },
    ],
    yours: { text: 'Pull the telescope apart and see how it is built. Then move the Sun around it.', keys: ['craft', 'explode', 'sun'], set: { craft: 'jwst', explode: 0.4 } },
    deep: `Two things decide what a telescope can do. A wide mirror collects more light, and it shows finer detail. The smallest angle it can separate is about

$$\\theta\\approx1.22\\,\\frac{\\lambda}{D}$$

Webb looks at waves of 0.6 to 28 micrometres, mostly longer than visible light. That is why it needs a mirror so much larger than Hubble's 2.4 metres to see equally sharply.

Why heat rays? First, dust that hides newborn stars lets them through. Second, space has been stretching while light from the first galaxies was on its way. What left them as ultraviolet arrives as infrared. Third, planets around other stars glow in the infrared, and the gases of their air leave their marks there.

Webb circles a point 1.5 million kilometres from the Earth, on the side away from the Sun. There Sun, Earth and Moon always lie in the same direction, behind the shield. The unfolding took two weeks. Webb had 344 weak points where one failure could have ended the mission, most of them in the unfolding. All worked.

It has found bright galaxies that existed less than 300 million years after the beginning, earlier than many models had expected. How they grew so fast is one of the open questions of these years.

The models in this hangar are simplified versions published by NASA. The sizes are right, the colours partly guesses. The light in this scene is a studio light, not a view from space.`,
    ask: { q: 'You want a radio telescope that sees as sharply as your eye. Radio waves are a hundred thousand times longer than light. How wide must it be?', a: ['As wide as the pupil of your eye', 'A hundred thousand times as wide as the pupil, some hundreds of metres', 'It cannot be done', 'Twice as wide as Webb'], right: 1, why: 'Sharpness depends on the wave divided by the width. With longer waves, the dish has to grow in step.' },
    src: [{ text: 'NASA, James Webb Space Telescope', url: 'https://science.nasa.gov/mission/webb/' }, { text: 'Gardner et al. 2023, The James Webb Space Telescope mission, PASP 135, 068001', url: 'https://doi.org/10.1088/1538-3873/acd1b5' }, { text: 'NASA 3D Resources', url: 'https://science.nasa.gov/3d-resources/' }], also: ['everything-moves-away', 'lens-gathers-light'] },
  { id: 'flying-on-mars', lab: 'missions', title: 'Flying on Mars', level: 1, line: 'The air is as thin as thirty kilometres above the Earth. It flew anyway.', set: { craft: 'ingenuity', explode: 0, person: false, sun: 40, spin: false },
    shots: [
      { title: 'A small first', say: 'Ingenuity, the first aircraft to fly under its own power on another planet. It weighs 1.8 kilograms. On 19 April 2021 it rose three metres, hovered for half a minute and landed.', cam: { az: 25, el: 14, dist: 1, turn: 5 }, show: ['w'] },
      { title: 'Hardly any air', say: 'The air of Mars has about one percent of the density of ours. A helicopter from Earth would not lift off. So the blades are long for its weight and spin about 2400 times a minute.', cam: { az: 50, el: 34, dist: 0.5, turn: 5 }, eq: 'L\\propto\\rho\\,A\\,v^2' },
      { title: 'Two rotors', say: 'There are two sets of blades, one above the other, turning in opposite directions. With only one, the body would spin the other way. This saves a tail.', cam: { az: 80, el: 6, dist: 0.5, turn: 4 } },
      { title: 'It thinks for itself', say: 'A radio signal needs many minutes to Mars, so nobody can steer it. It carries a processor from a mobile phone, watches the ground with a camera and corrects itself hundreds of times a second.', cam: { az: 10, el: 4, dist: 0.6, turn: 4 }, secs: 12 },
      { title: 'Its partner', say: 'It came under the belly of this rover, Perseverance, as heavy as a small car. Five flights were planned. It made 72, until a blade broke in January 2024.', set: { craft: 'perseverance' }, cam: { az: 25, el: 16, dist: 1, turn: 5 }, show: ['w'] },
    ],
    yours: { text: 'Compare the size of the machines with the person. Then take them apart.', keys: ['craft', 'explode', 'person'], set: { craft: 'ingenuity', explode: 0.3 } },
    deep: `The lift of a blade is

$$L=\\tfrac12\\,\\rho\\,v^2\\,A\\,C_L$$

On Mars $\\rho$ is about 0.02 kilograms per cubic metre instead of 1.2. Weight helps, because gravity is only 38 percent of ours. Still, per kilogram the blades must move more than twenty times as much $v^2A$. Ingenuity's rotors are 1.2 metres wide. Their tips move at about two thirds of the speed of sound, and that speed is lower in the cold carbon dioxide of Mars. Going much faster is no way out, because near the speed of sound blades lose their lift.

The nights were harder than the flights. Temperatures fall to 90 degrees below zero. Most of the energy from the little solar panel went into heating.

The helicopter carried a stamp-sized piece of cloth from the Wright brothers' aeroplane of 1903. Its own longest flight covered 705 metres.

On the last flight, on 18 January 2024, it probably lost its orientation over smooth sand ripples without features for its camera to follow. The landing was hard, and at least one blade broke.

Dragonfly, a much larger craft with eight rotors, is being built for Saturn's moon Titan. There the air is four times as dense as ours and gravity is weak. A person with wings strapped to the arms could fly.

The shapes come from NASA's public models. The scene is a studio, not Mars.`,
    ask: { q: 'An aircraft just manages to hover on Mars at a certain rotor speed. You bring it to Earth and give it the same rotor speed. What happens?', a: ['It cannot lift off, because gravity is stronger here', 'It shoots upwards, because lift grows about sixty times and weight less than three times', 'It hovers just the same', 'The blades stop'], right: 1, why: 'Lift grows with the density of the air. Sixty times as much lift easily beats 2.6 times the weight, though the motor would need far more torque.' },
    src: [{ text: 'NASA, Ingenuity Mars helicopter', url: 'https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/' }, { text: 'Tzanetos et al. 2022, Ingenuity Mars Helicopter: from technology demonstration to extraterrestrial scout, IEEE Aerospace Conference', url: 'https://doi.org/10.1109/AERO53065.2022.9843428' }], also: ['how-a-wing-lifts', 'why-mars-has-to-wait'] },
  { id: 'other-worlds', lab: 'exoplanets', title: 'Five thousand other worlds', level: 1, line: 'In 1991 we knew of no planet around another star. Now we know most stars have them.', set: { x: 'period_days', y: 'mass_mjup', z: 'distance_pc', year: 1994, method: 'all', solar: true, size: 5 },
    shots: [
      { title: 'Almost nothing', say: 'Each dot is a planet around another star, the heavy ones higher up. This is all we knew in 1994. The first, found in 1992, circle the burnt-out core of an exploded star.', cam: { az: 29, el: 16, dist: 1, turn: 2 }, chart: 'yr', show: ['n'], holds: r => r.n > 2 && r.n < 10 },
      { title: 'And then', say: 'In 1995 came the first one around a star like the Sun. Now we draw those whose size was measured. From 2009 the Kepler telescope stared at 150 000 stars at once, and the dots poured in.', set: { y: 'radius_rjup', z: 'star_temperature_k' }, ramp: { year: [1995, 2023] }, cam: { az: 20, el: 20, dist: 0.95, turn: 1.5 }, chart: 'yr', show: ['n'], secs: 15, holds: r => r.n > 3000 },
      { title: 'A shadow of one percent', say: 'Most were found when they passed in front of their star and dimmed it. A Jupiter hides one percent of the light, an Earth less than a hundredth of a percent.', set: { method: 'transit' }, cam: { az: 40, el: 14, dist: 0.7, turn: 2 }, show: ['transit', 'n'], eq: '\\text{dip}=\\left(\\frac{R_{\\text{planet}}}{R_{\\text{star}}}\\right)^2' },
      { title: 'Worlds we do not have', say: 'Look at the crowd between the sizes of Earth and Neptune. It is the most common kind of planet we know, and there is none in our Solar System. We are not sure what they are made of.', set: { method: 'all' }, cam: { az: 15, el: 10, dist: 0.62, turn: 2 }, show: ['n'] },
      { title: 'What we cannot see yet', say: 'Find the labels of our own planets. The Earth stands in an almost empty corner. That does not mean such worlds are rare. Small planets with long years are the hardest to detect.', cam: { at: 'Earth', az: 25, el: 12, dist: 0.6, turn: 2 }, tags: [['Earth', 'Earth']], secs: 13 },
    ],
    yours: { text: 'Colour the picture by another method or put distance on an axis. What does each method miss?', keys: ['method', 'x', 'y'], set: { x: 'semi_major_axis_au', y: 'mass_mjup' } },
    deep: `Two methods found most planets. In a transit the planet crosses its star and the light drops by the ratio of the areas. That gives its size. In the other, the planet tugs the star to and fro, and the colours of the starlight shift slightly. That gives its mass, or at least a lower limit. The first planet around a Sun-like star, 51 Pegasi b, was found in this way by Michel Mayor and Didier Queloz in 1995. The star's speed changed by only 56 metres per second.

With both, you get the density, and with it a guess whether the planet is rock, ice or gas.

A transit needs luck, because the orbit must be seen edge-on. For a planet like ours around a star like ours the chance is 0.5 percent. So for every such planet found there are about two hundred that we miss. Corrected for this, there is on average at least one planet for every star.

The empty parts of the diagram are partly real and partly blindness. The gap around 1.8 Earth radii is real: planets there seem to lose their air and shrink. The empty corner at long years and small sizes is blindness.

The table in this laboratory comes from the Open Exoplanet Catalogue and ends in 2023. By now more than 6000 planets are confirmed. Many entries lack a mass or a size and cannot be drawn. The panel says how many.`,
    ask: { q: 'A survey finds hundreds of giant planets very close to their stars and hardly any far out. What can you conclude?', a: ['Giant planets form only close to stars', 'Little, until you know how easily the method detects each kind', 'Far-out planets do not exist', 'The telescope is broken'], right: 1, why: 'Close-in giants pass often and dim the star strongly, so they are found first. When the bias is removed, they turn out to be rare: about one star in a hundred has one.' },
    src: [{ text: 'Open Exoplanet Catalogue', url: 'https://github.com/OpenExoplanetCatalogue/open_exoplanet_catalogue' }, { text: 'NASA Exoplanet Archive', url: 'https://exoplanetarchive.ipac.caltech.edu/' }, { text: 'Mayor and Queloz 1995, A Jupiter-mass companion to a solar-type star, Nature 378, 355', url: 'https://doi.org/10.1038/378355a0' }], also: ['sorting-the-stars', 'planets-in-line'] },
  { id: 'why-seasons', lab: 'daylight', title: 'Why there are seasons', level: 1, line: 'It is not the distance to the Sun. It is the tilt.', set: { view: 'sun', year: 2027, day: 172, hour: 12, flow: 'hour', lat: 52, lon: 0 },
    shots: [
      { title: 'Midsummer', say: 'The Earth on 21 June. The axis stands upright here, so the sunlight comes in at a slant from above. The gold ring is the path of a place at 52 degrees north during one day.', cam: { az: 114, el: 10, dist: 1, turn: 0.5 }, show: ['long', 'noon'], play: true, holds: r => r.long > 16 },
      { title: 'A long day', say: 'Most of the ring lies in the light. The Sun is up for {long:3} hours and climbs to {noon:2} degrees at noon. Steep light also spreads over less ground, so it warms more.', cam: { at: 'Your place', az: 120, el: 30, dist: 1.4, turn: 0 }, show: ['long', 'noon', 'alt'], set: { hour: 11 } },
      { title: 'Half a year passes', say: 'Now half a year goes by. The Earth keeps its tilt and moves to the other side of the Sun, so the light now comes from below. Watch the bright part of the ring shrink.', ramp: { day: [172, 356] }, set: { hour: 12 }, play: false, cam: { az: 114, el: 8, dist: 1, turn: 12.86, move: 0.1 }, show: ['long', 'dec'], chart: 'year', secs: 14, holds: r => r.long < 8 },
      { title: 'Midwinter', say: 'On 22 December the same place gets {long:2} hours of low sun. In the south it is now summer. If distance were the cause, both halves would have summer together.', play: true, cam: { az: 294, el: 6, dist: 0.95, turn: 0.5, cut: true }, show: ['long', 'noon'], chart: 'year', holds: r => r.dec < -23 },
      { title: 'Closest in January', say: 'In fact we are nearest to the Sun in early January: {far:4} million kilometres, five million less than in July. For the northern half it is the coldest time of the year.', set: { day: 3 }, cam: { az: 306, el: 12, dist: 1.1, turn: 0.5 }, show: ['far', 'dec'], holds: r => r.far < 147.3 },
    ],
    yours: { text: 'Go to 80 degrees north and run through the year. When does the Sun rise and set there?', keys: ['lat', 'day'], set: { lat: 80, day: 81 } },
    deep: `The axis of the Earth is tilted by 23.4 degrees and keeps pointing to the same place among the stars, near the Pole Star. So for half of the year the northern half leans towards the Sun, for the other half away from it.

How long the day lasts at latitude $\\varphi$ depends on the height $\\delta$ of the Sun above the equator:

$$\\cos H=-\\tan\\varphi\\,\\tan\\delta,\\qquad\\text{day}=\\frac{2H}{15°}\\ \\text{hours}$$

The laboratory also counts the width of the Sun and the bending of light in the air, which add about ten minutes. That is why day and night are not quite equal at the equinox.

The second effect is the angle. When the Sun stands at 61 degrees, a beam one metre wide warms 1.14 metres of ground. At 15 degrees it is spread over nearly four.

The hottest weeks come a month or more after the longest day, because ground and sea take time to warm up. The coldest come after the shortest day for the same reason.

Distance does matter a little. Sunlight is about 7 percent stronger in January than in July. That should make southern summers hotter, but the south has more ocean, which evens things out. The tilt itself swings between 22.1 and 24.5 degrees over 41 000 years. Together with slow changes of the orbit, this sets the rhythm of the ice ages.`,
    ask: { q: 'Suppose the axis stood exactly upright to the path around the Sun. What would the year be like at 52 degrees north?', a: ['Always summer', 'Twelve hours of daylight every day and hardly any seasons', 'Always night', 'The same as now'], right: 1, why: 'The Sun would always stand above the equator. Only the slightly changing distance would be left, and that makes a small difference.' },
    src: [{ text: 'NOAA, Solar calculation details', url: 'https://gml.noaa.gov/grad/solcalc/calcdetails.html' }, { text: 'Astronomy Engine by Don Cross', url: 'https://github.com/cosinekitty/astronomy' }], also: ['moon-changes-shape', 'seventy-years-of-air'] },
  { id: 'moon-changes-shape', lab: 'daylight', title: 'Why the Moon changes shape', level: 1, line: 'Half of it is always lit. What changes is where we stand.', set: { view: 'moon', year: 2027, day: 7, hour: 20, flow: 'day', lat: 50, lon: 0 },
    shots: [
      { title: 'New Moon', say: 'The Earth in the middle, the Moon on its path. Sunlight comes from one side. On 7 January 2027 the Moon stands between us and the Sun, and its bright half faces away. We see nothing.', reset: true, cam: { az: 6, el: 46, dist: 1, turn: 0.5 }, show: ['date', 'phase', 'lit'], play: false, holds: r => r.lit < 2 },
      { title: 'Always half', say: 'Look closely at the Moon itself. One half is lit, the other dark, as on every ball in the Sun. That never changes. The large picture shows what we see from the Earth.', cam: { at: 'Moon', az: 30, el: 24, dist: 1.6, turn: 3 }, play: true, speed: 0.5 },
      { title: 'First quarter', say: 'A week later the Moon has gone a quarter of the way round. We look at it from the side: the right half is bright. You see it high in the evening.', reset: true, skip: 7.7, cam: { az: 6, el: 60, dist: 1, turn: 0.5 }, show: ['date', 'phase', 'lit', 'el'], play: false, holds: r => Math.abs(r.lit - 50) < 6 },
      { title: 'Full Moon', say: 'After two weeks it is opposite the Sun, and we face its bright side. It rises as the Sun sets. Its path is tilted by five degrees, so it usually misses the shadow of the Earth.', reset: true, skip: 14.7, cam: { az: 6, el: 30, dist: 1.05, turn: 0.5 }, show: ['date', 'phase', 'lit'], play: false, holds: r => r.lit > 98 },
      { title: 'A month', say: 'Then it all runs backwards. From new Moon to new Moon takes 29 and a half days. That is where our months come from, and the word itself.', cam: { az: 6, el: 74, dist: 1.05, turn: 1 }, play: true, speed: 1.6, show: ['date', 'phase', 'lit'], secs: 15 },
    ],
    yours: { text: 'Set the date to your birthday and see what the Moon was like that night.', keys: ['year', 'day', 'hour'], set: { day: 1 } },
    deep: `A common mistake is to think that the shadow of the Earth makes the phases. The shadow plays a part only during an eclipse of the Moon, which lasts a few hours. The dark part of a half Moon is simply its own night side.

The lit share of the disc depends on the angle $i$ at the Moon between Sun and Earth:

$$k=\\frac{1+\\cos i}{2}$$

The Moon needs 27.3 days for one lap against the stars. Meanwhile the Earth has moved on along its path by about 27 degrees, so the Moon needs two more days to line up with the Sun again. That gives 29.5 days.

We always see the same face, because the Moon turns once for every lap. Tides in its rock braked an earlier, faster spin. The far side was unknown until the Soviet craft Luna 3 photographed it in 1959. There is no "dark side": every place on the Moon has two weeks of day and two weeks of night.

When the Moon is a thin crescent you can often see the rest of the disc glow faintly. That light went from the Sun to the Earth, on to the Moon, and back to your eye. Leonardo da Vinci explained this around 1510.

In this view the Moon is drawn thirteen times too close, because at true distance it would be a speck thirty Earths away. South of the equator the picture of the Moon is upside down.`,
    ask: { q: 'You see a half Moon high in the south at sunset. Where will it be a week later at sunset?', a: ['In the same place, but full', 'Rising in the east, full', 'Setting in the west, as a thin crescent', 'It will not be visible'], right: 1, why: 'A week later it stands opposite the Sun. When the Sun sets in the west, the full Moon rises in the east.' },
    src: [{ text: 'NASA, Moon phases', url: 'https://science.nasa.gov/moon/moon-phases/' }, { text: 'Astronomy Engine by Don Cross', url: 'https://github.com/cosinekitty/astronomy' }], also: ['how-eclipses-happen', 'two-tides-a-day'] },
  { id: 'how-eclipses-happen', lab: 'daylight', title: 'How eclipses happen', level: 1, line: 'A shadow the width of a small country crosses the world several times faster than an airliner.', set: { view: 'shadow', year: 2027, day: 214, hour: 8.6, flow: 'slow', lat: 26, lon: 33 },
    shots: [
      { title: '2 August 2027', say: 'The shadow of the Moon touches the Earth. In the wide grey zone the Moon covers part of the Sun. Only in the small dark spot is the Sun gone completely.', cam: { at: 'Deepest shadow', az: 100, el: 24, dist: 1.5, turn: 0.4 }, show: ['date', 'cov'], play: false, holds: r => r.cov > 99 },
      { title: 'It runs east', say: 'The spot races across Spain and North Africa. The Moon moves along its path faster than the ground below turns, so the shadow overtakes us, nearly always from west to east.', cam: { at: 'Deepest shadow', dist: 0.8, el: 28, turn: 0.4 }, ramp: { hour: [8.6, 10.05] }, play: false, show: ['cov', 'here'], secs: 14 },
      { title: 'Six minutes of night', say: 'Now it stands over Luxor in Egypt. Your place is in the dark: {here:3} percent of the Sun is hidden. Here it will last more than six minutes, one of the longest eclipses of the century.', cam: { at: 'Your place', dist: 0.5, el: 34, turn: 0.6 }, play: false, show: ['here'], holds: r => r.here > 99 },
      { title: 'A lucky fit', say: 'The Sun is four hundred times as wide as the Moon, and four hundred times as far away. So both look equally large. No other planet has a large round moon that fits like this.', cam: { az: 100, el: 10, dist: 2.4, turn: 0.6 }, play: false, show: ['dm'] },
      { title: 'The other way round', say: 'When the Earth stands in between, its shadow falls on the Moon. This is New Year’s Eve 2028. The Moon does not go black. Light bent through our air turns it red: the glow of every sunset on Earth at once.', set: { day: 366, year: 2028, hour: 16.87, lat: 0, lon: 110 }, cam: { turn: 0.6, dist: 1, move: 0.1 }, play: false, show: ['date', 'cov'], holds: r => r.cov > 97, secs: 14 },
    ],
    yours: { text: 'Look at your own place during the eclipse of 12 August 2026, day 224, around 18.5 hours. How much of the Sun was hidden there?', keys: ['year', 'day', 'hour', 'lat', 'lon'], set: { year: 2026, day: 224, hour: 18.55, lat: 40, lon: -4 } },
    deep: `Why is there no eclipse every month? The path of the Moon is tilted by 5.1 degrees against the path of the Earth. At most new Moons its shadow passes above or below us. Only twice a year, for about five weeks, is the line-up good enough.

The full shadow is a cone. Its length is

$$L=\\frac{d_\\odot\\,R_{\\text{Moon}}}{R_\\odot-R_{\\text{Moon}}}\\approx375\\,000\\ \\text{km}$$

The Moon is between 357 000 and 407 000 kilometres away. When it is far, the tip of the cone does not reach the ground and a bright ring stays visible. That is an annular eclipse.

After 18 years, 11 days and 8 hours the Sun, the Moon and the crossing points of their paths return to almost the same places. The Babylonians knew this rhythm, the saros. The eclipse of 2027 is followed by a very similar one in 2045, one third of the way round the globe because of the extra eight hours.

The laboratory works out for every point of the globe what share of the Sun the Moon covers, from the computed positions of both. The path is right to a few dozen kilometres.

The fit of sizes is a coincidence of our time. The Moon moves away by 3.8 centimetres each year. In about 600 million years the last total eclipse will take place.

Never look at the Sun without a proper filter, not even when only a thin sliver is left.`,
    ask: { q: 'During a total eclipse of the Sun, what phase does the Moon have?', a: ['Full Moon', 'New Moon', 'First quarter', 'Any phase'], right: 1, why: 'The Moon must stand between Sun and Earth, with its dark side towards us. An eclipse of the Moon can only happen at full Moon.' },
    src: [{ text: 'NASA, Eclipse web site, predictions by Fred Espenak', url: 'https://eclipse.gsfc.nasa.gov/eclipse.html' }, { text: 'Astronomy Engine by Don Cross', url: 'https://github.com/cosinekitty/astronomy' }], also: ['moon-changes-shape', 'rainbow-at-42'] },
  { id: 'two-tides-a-day', lab: 'daylight', title: 'Two tides a day', level: 2, line: 'The Moon lifts the sea on the near side. So why is there a second bulge on the far side?', set: { view: 'tide', year: 2027, day: 81, hour: 0, flow: 'hour', lat: 50, lon: -5 },
    shots: [
      { title: 'A stretched ocean', say: 'The Earth covered by water, with the height of the tide enlarged about four million times. There is a bulge towards the Moon, and another on the opposite side.', cam: { az: 14, el: 34, dist: 1, turn: 1.5 }, show: ['phase', 'h'], play: true },
      { title: 'Why there are two', say: 'The near side is pulled more strongly than the middle, the far side less. So relative to the middle, near water is drawn towards the Moon and far water is left behind. The Earth is stretched.', cam: { az: 40, el: 14, dist: 0.8, turn: 1.5 }, eq: '\\text{stretch}\\propto\\frac{M}{d^3}', secs: 14 },
      { title: 'You turn through them', say: 'The bulges stay in line with the Moon while the Earth turns beneath. Your place passes through both every day. High water, low water, high water, low water.', cam: { at: 'Your place', az: 20, el: 40, dist: 1.6, turn: 0 }, show: ['h', 'hm', 'hs'], chart: 'tide', play: true, speed: 1.5 },
      { title: 'The Sun helps', say: 'Now Sun and Moon stand in one line, and their bulges add up. This is a spring tide. The Sun’s share is a little less than half of the Moon’s.', cam: { az: 0, el: 60, dist: 1, turn: 1 }, show: ['phase', 'hm', 'hs'], chart: 'tide' },
      { title: 'Or it works against', say: 'A week later they pull at right angles and partly cancel. This is a neap tide. High water is lower, low water is higher. Sailors have planned by this for thousands of years.', set: { day: 89 }, cam: { az: 20, el: 60, dist: 1, turn: 1 }, show: ['phase', 'h'], chart: 'tide' },
    ],
    yours: { text: 'Move your place to the pole and to the equator. Where is the difference between high and low water greatest?', keys: ['lat', 'day'], set: { lat: 0, day: 81 } },
    deep: `The pull of the Moon on a kilogram of water differs from its pull on a kilogram at the centre of the Earth by about

$$\\Delta g=\\frac{2GM_{\\text{Moon}}R}{d^3}\\approx1.1\\times10^{-6}\\ \\text{m/s}^2$$

That is a ten-millionth of our weight. No glass of water shows a tide. An ocean does, because a tiny slope over thousands of kilometres adds up. Still water would rise by about half a metre in all.

Why does the Sun, which pulls 180 times more strongly than the Moon, raise the smaller tide? Because what matters is the difference across the Earth, which falls with the cube of the distance. The Sun is 390 times farther away.

Real seas do something else. Continents are in the way, and the water cannot follow the Moon, which passes overhead at 1600 kilometres per hour. The tide travels as long waves that circle around fixed points, once or twice a day. In a bay whose water sloshes with the right rhythm it builds up. In the Bay of Fundy in Canada it reaches 16 metres, in the Mediterranean a few hands. This laboratory shows the driving force, not a forecast.

Tides also brake the Earth. The day grows by about two milliseconds per century, and the Moon moves away in return. Growth lines in fossil corals from 400 million years ago show about 400 days in a year.`,
    ask: { q: 'If the Moon were twice as far away, how large would its tide be?', a: ['Half as large', 'A quarter as large', 'An eighth as large', 'Unchanged'], right: 2, why: 'The stretching falls with the third power of the distance, because it depends on how the pull changes across the Earth and not on the pull itself.' },
    src: [{ text: 'NOAA, Tides and water levels', url: 'https://oceanservice.noaa.gov/education/tutorial_tides/tides01_intro.html' }, { text: 'Wells 1963, Coral growth and geochronometry, Nature 197, 948', url: 'https://doi.org/10.1038/197948a0' }], also: ['moon-changes-shape', 'when-galaxies-meet'] },
  { id: 'quakes-show-the-core', lab: 'quake', title: 'How earthquakes show the core', level: 2, line: 'A belt of silence around the world gave away what lies at the centre.', set: { wave: 'both', depth: 0, st: 60, rays: true, shade: false },
    shots: [
      { title: 'Two kinds of wave', say: 'An earthquake at the top of this cut through the Earth. It sends out two waves. The blue one pushes and pulls like sound. The orange one shakes sideways and is slower.', reset: true, cam: { az: 17, el: 7, dist: 1, turn: 0.8 }, play: true, speed: 0.8 },
      { title: 'How far away?', say: 'A station at {km:4} kilometres feels the first after {P} and the second after {S}. The gap between them tells how far away the earthquake was. Three stations give the place.', cam: { at: 'Station', az: 10, el: 6, dist: 0.6, turn: 0.8 }, show: ['P', 'S', 'gap'], chart: 'tt', holds: r => /^10 min/.test(r.P) },
      { title: 'Bent paths', say: 'The rays do not run straight. Deeper rock is stiffer, so waves are faster there and bend back up to the surface, like light above a hot road.', cam: { az: 0, el: 4, dist: 0.7, turn: 0.8 }, set: { wave: 'P' }, reset: true, skip: 4, chart: 'v' },
      { title: 'The silent belt', say: 'But beyond {from:2} degrees the direct wave is missing. It returns only at {to:3}. Something in the middle bends the waves away: a core in which they suddenly slow down.', set: { shade: true, st: 120 }, cam: { az: 10, el: 4, dist: 1, turn: 0.8 }, skip: 8, show: ['P', 'from', 'to'], chart: 'tt', holds: r => r.P === 'none' && r.to > 140 },
      { title: 'It must be liquid', say: 'The orange waves tell the rest. A liquid cannot be sheared, so they stop dead at the core. On the whole far side no direct one is ever felt. The heart of the Earth is molten.', set: { wave: 'S', st: 140 }, reset: true, cam: { at: 'Core', az: -10, el: 6, dist: 1, turn: 0.8 }, skip: 13, show: ['S', 'S0'], holds: r => r.S === 'none' },
    ],
    yours: { text: 'Move the station around the globe and note where each wave goes silent. Then make the earthquake deeper.', keys: ['st', 'wave', 'depth'], set: { wave: 'both', st: 100 } },
    deep: `In a solid the speeds of the two waves are

$$v_P=\\sqrt{\\frac{K+\\tfrac43\\mu}{\\rho}},\\qquad v_S=\\sqrt{\\frac{\\mu}{\\rho}}$$

$K$ says how hard the material resists squeezing and $\\mu$ how hard it resists shearing. In a liquid $\\mu$ is zero, so there is no S wave at all.

Rays bend by the same law as light in glass. In a sphere, the quantity $r\\sin i/v$ stays the same along a ray. This laboratory uses it to follow 300 rays through a published model of the Earth.

Richard Oldham found in 1906 that waves which should cross the centre arrive late, and concluded that there is a core. Beno Gutenberg put its edge at 2900 kilometres in 1913, only a few kilometres off. In 1936 Inge Lehmann studied weak signals inside the silent belt, from an earthquake in New Zealand. She saw that something must reflect them, and so discovered the solid inner core. She lived to be 104.

Exactly where the belt begins depends on the model. Waves that creep along the edge of the core blur it. Textbooks give values between 98 and 104 degrees.

The same method has been used elsewhere. Astronauts left recorders on the Moon, and the InSight lander listened on Mars from 2018 to 2022 and found that its core is liquid too, at least on the outside. A study from 2025 sees signs of a solid centre. Sound waves in the Sun reveal its inside in the same way.`,
    ask: { q: 'A station records an earthquake with a P wave followed by an S wave after a gap of 8 minutes. Another station has a gap of 3 minutes. What do you know?', a: ['The second is closer to the earthquake', 'The first is closer', 'The earthquake was stronger at the first', 'They recorded different earthquakes'], right: 0, why: 'P runs ahead of S, and the lead grows with distance, as between two runners. It works like counting the seconds between lightning and thunder.' },
    src: [PREM, { text: 'Oldham 1906, The constitution of the interior of the Earth, as revealed by earthquakes, Quarterly Journal of the Geological Society 62, 456', url: 'https://doi.org/10.1144/GSL.JGS.1906.062.01-04.21' }, { text: 'Lehmann 1936, P′, Publications du Bureau Central Séismologique International A14, 87' }, { text: 'Stähler et al. 2021, Seismic detection of the martian core, Science 373, 443', url: 'https://doi.org/10.1126/science.abi7730' }], also: ['inside-the-earth'] },
  { id: 'universe-grew-a-web', lab: 'cosmos', title: 'How the universe grew a web', level: 2, line: 'From nearly nothing to galaxies in threads, by gravity alone.', set: { age: 0.2, grow: false, mix: 'real', box: '100', slab: false, turn: 1 },
    shots: [
      { title: 'Almost even', say: 'A cube of the young universe, a few hundred million years old. Every dot stands for about as much mass as our Milky Way, dark matter included. It is nearly smooth, with only the faintest ripples.', reset: true, play: false, cam: { az: 32, el: 17, dist: 1, turn: 3 }, show: ['age', 'dense'], holds: r => r.dense < 3 },
      { title: 'The rich get richer', say: 'Where there is a little more matter, there is a little more pull. It draws in its surroundings and pulls still harder. Empty places grow emptier.', ramp: { age: [0.3, 4] }, play: false, cam: { az: 45, el: 14, dist: 0.8, turn: 2.5 }, show: ['age', 'dense'], chart: 'dense', secs: 13 },
      { title: 'Sheets, threads, knots', say: 'A cloud never shrinks evenly. It collapses first along its shortest side into a sheet, then into a thread, and then flows along the threads into knots.', ramp: { age: [4, 9] }, play: false, cam: { at: 'Knot', az: 60, el: 10, dist: 1.6, turn: 3 }, show: ['age', 'dense'], secs: 13 },
      { title: 'A cluster', say: 'Here several threads meet. Such knots are clusters, with thousands of galaxies held together by dark matter. They are the largest things in the universe that gravity has gathered.', ramp: { age: [9, 13.8] }, play: false, cam: { at: 'Knot', az: 90, el: 14, dist: 0.8, turn: 4 }, show: ['age', 'dense'], holds: r => r.dense > 10 },
      { title: 'The web today', say: 'This is what surveys of the real sky show: threads around great empty bubbles. {dense:2} percent of the matter now sits in dense places. We live in one of the threads.', set: { slab: true }, play: false, cam: { az: 8, el: 6, dist: 0.9, turn: 1.5 }, show: ['dense', 'size'], chart: 'dense', holds: r => r.dense > 10 },
    ],
    yours: { text: 'Build a universe with another content and compare it at the same age.', keys: ['mix', 'age', 'slab'], set: { mix: 'matter', slab: false } },
    deep: `The oldest light we can see left when the universe was 380 000 years old. It shows ripples of one part in a hundred thousand. Everything grew from these.

As long as ripples are small, they grow together, in step with the size $a$ of the universe while matter rules:

$$\\delta\\propto a$$

From then until now $a$ has grown 1100 times. Ripples of one part in a hundred thousand would have reached only one percent. There would be no galaxies. The way out is dark matter. It does not feel light, so its ripples could start growing earlier, while ordinary matter was still held smooth by radiation. When it was released it fell into hollows already prepared. The web is one of the strongest arguments for dark matter.

This laboratory starts with random ripples of the measured strength and follows 262 144 particles as gravity moves them in expanding space. It uses a method from the 1980s, which runs in seconds in your browser. Large research runs follow trillions of particles and include gas, stars and black holes. The web looks the same.

Growth is slowing down now. Dark energy makes space expand faster, and matter that is not already bound together will never meet.

The places of the ripples are random here. So this is a universe like ours, but not a map of ours. The view grows along with space, so that only the gathering is left to see.`,
    ask: { q: 'Why does matter form threads and sheets and not only round balls?', a: ['Because magnetic fields comb it', 'Because no cloud is perfectly round, and it collapses fastest along its shortest direction', 'Because light pushes it into lines', 'Because the universe rotates'], right: 1, why: 'Yakov Zel’dovich showed this in 1970. A slightly flattened cloud becomes flatter and flatter before the other directions follow.' },
    src: [PLANCK, { text: 'Zel’dovich 1970, Gravitational instability: an approximate theory for large density perturbations, A&A 5, 84' }, { text: 'Springel et al. 2005, Simulations of the formation, evolution and clustering of galaxies and quasars, Nature 435, 629', url: 'https://doi.org/10.1038/nature03597' }], also: ['everything-moves-away', 'weight-nobody-sees'] },
  { id: 'everything-moves-away', lab: 'cosmos', title: 'Everything is moving away', level: 2, line: 'The universe has no centre and no edge, and it is still getting larger.', set: { age: 13.8, grow: true, mix: 'real', box: '100', slab: false, turn: 1 },
    shots: [
      { title: 'Today', say: 'A cube of the universe, 480 million light-years wide. Edwin Hubble and Georges Lemaître found in the 1920s that distant galaxies move away from us, and the farther they are, the faster.', play: false, cam: { az: 32, el: 17, dist: 1, turn: 3 }, show: ['age', 'size'], secs: 13 },
      { title: 'Run it backwards', say: 'So let us go back in time. The same cube was smaller. At {age:2} billion years its sides had {size:2} percent of their present length. The matter in it was the same.', ramp: { age: [13.8, 1.5] }, play: false, cam: { az: 45, el: 16, dist: 1, turn: 2 }, show: ['age', 'size'], chart: 'size', secs: 14, holds: r => r.size < 30 },
      { title: 'No centre', say: 'It is not an explosion into empty space. Space itself is stretched, everywhere at once. From every single dot it looks as if all the others were running away.', ramp: { age: [1.5, 8] }, play: false, cam: { at: 'Knot', az: 70, el: 12, dist: 2.2, turn: 2 }, show: ['age', 'size'], secs: 12 },
      { title: 'Stretched light', say: 'Light on its way is stretched too, and turns redder. We call this the redshift. Light that left at this moment reaches us with waves twice as long: a direct measure of how much space has grown.', set: { age: 5.9 }, play: false, cam: { az: 90, el: 18, dist: 0.9, turn: 2 }, show: ['z', 'size'], eq: '1+z=\\frac{\\text{size now}}{\\text{size then}}', holds: r => Math.abs(r.z - 1) < 0.1, secs: 13 },
      { title: 'Faster and faster', say: 'Gravity should slow this down. For a long time it did. But about six billion years ago the expansion began to speed up. The cause has a name, dark energy, and nobody knows what it is.', ramp: { age: [5.9, 13.8] }, play: false, cam: { az: 60, el: 20, dist: 1.1, turn: 2 }, show: ['age', 'size'], chart: 'size', secs: 13 },
      { title: 'A clock that would not fit', say: 'With matter alone, enough to make space flat, a universe would reach today’s size after only {end:2} billion years. The oldest stars are about 13 billion years old. They cannot be older than the universe.', set: { mix: 'matter' }, play: false, cam: { az: 32, el: 17, dist: 1, turn: 2 }, show: ['end'], chart: 'size', holds: r => r.end < 10 },
    ],
    yours: { text: 'Build the universe with little matter. Is it older or younger than ours at the same size?', keys: ['mix', 'age', 'grow'], set: { mix: 'thin' } },
    deep: `The law is short. A galaxy at distance $d$ recedes with

$$v=H_0\\,d,\\qquad H_0\\approx70\\ \\text{km/s for each 3.26 million light-years}$$

How the size $a$ changes with time follows from Einstein's equations:

$$\\left(\\frac{\\dot a}{a}\\right)^2=H_0^2\\left(\\frac{\\Omega_m}{a^3}+\\Omega_\\Lambda\\right)$$

Matter thins out as space grows, dark energy does not. So matter ruled the past, and dark energy rules the future. With 31.5 percent matter this gives an age of 13.8 billion years.

The speeding up was discovered in 1998 by two teams who used exploding stars as standard lamps. The far ones were dimmer than expected.

One number is in dispute. The oldest light, analysed with this model, gives $H_0=67.4$. Measurements of nearby stars and supernovae give about 73. Both claim an error of about one unit or less. Either somebody has overlooked something, or the model needs a new ingredient. Surveys published in 2024 and 2025 also hint that dark energy may be weakening. That is not settled.

Things that are bound do not grow. Atoms, planets and galaxies keep their size, because the forces that hold them are far stronger than the stretching. In this film that is why the knots stay compact while the cube grows.

The laboratory follows matter only. The first 100 million years are left out, along with the light that then mattered.`,
    ask: { q: 'Observers in a galaxy a billion light-years away look around. What do they see?', a: ['All galaxies moving away from the Earth', 'All distant galaxies moving away from the observers', 'Nothing moving, since they are at the edge', 'Galaxies on our side coming closer'], right: 1, why: 'Even stretching looks the same from everywhere. Mark dots on a rubber band and pull it: each dot sees the others leave, the far ones faster.' },
    src: [PLANCK, { text: 'Hubble 1929, A relation between distance and radial velocity among extra-galactic nebulae, PNAS 15, 168', url: 'https://doi.org/10.1073/pnas.15.3.168' }, { text: 'Riess et al. 2022, A comprehensive measurement of the local value of the Hubble constant, ApJ Letters 934, L7', url: 'https://doi.org/10.3847/2041-8213/ac5c5b' }], also: ['universe-grew-a-web', 'atoms-glow'] },
] satisfies Topic[]
