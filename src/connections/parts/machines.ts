import * as K from '../constants'
import type { Connection } from '../types'
const bare = { skeletal: false, muscular: false, cardiovascular: false, nervous: false, respiratory: false, digestive: false, urogenital: false, skin: false, ghost: false, explode: 0, slice: 0 }
const electron = (V: number) => K.h / Math.sqrt(2 * K.me * K.e * V * (1 + (K.e * V) / (2 * K.me * K.c ** 2)))
export default [
  {
    id: 'throw-to-move', theme: 'machines', title: 'Throw something to move', level: 1,
    line: 'Nobody can pull themselves out of a swamp by their own hair. Whoever wants to get going must push something away.',
    thread: 'A child on ice, a wing and a rocket follow one rule: what you throw back carries you forward.',
    acts: [
      { lab: 'rink', set: { view: 'pair', m1: 40, m2: 80, J: 60 }, here: 'Push somebody away, and you move as well.', shots: [
        { title: 'Two on the ice', say: 'A child and an adult stand on smooth ice and push each other off. Both glide away, the child twice as fast. Nobody can push without being pushed.', reset: true, speed: 0.25, cam: { az: 0, el: 20, dist: 1.25 }, show: ['v1', 'v2'], holds: r => Math.abs(+r.v1) > 1.9 * Math.abs(+r.v2) },
        { title: 'The sum stays zero', say: 'Mass times speed is the same on both sides, only in opposite directions. Added up it makes {sum:1}. It was so before, and so it stays. Whoever wants to go forward must send something back.', reset: true, speed: 0.25, cam: { az: 8, el: 38, dist: 1.35 }, show: ['p1', 'p2', 'sum'], holds: r => Math.abs(+r.sum) < 1e-6 },
      ] },
      { lab: 'windtunnel', set: { shape: '2412', alpha: 8, c: 60, re: 2000, show: 'speed', smoke: true, force: true }, here: 'A wing throws air down and is carried up.', over: 'There is no ice in the sky, and nobody to push. But there is air.', shots: [
        { title: 'Throw air down', say: 'Look at the smoke behind the wing: it goes downwards. The wing throws air down, second after second, and the air pushes it up in return. A propeller does the same, only backwards.', reset: true, skip: 14, cam: { at: [1.6, 0, 0.2], az: -10, el: 6, dist: 0.6, turn: 1 }, show: ['cl'], holds: r => +r.cl > 0.1 },
      ] },
      { lab: 'transfer', set: { from: 'earth', to: 'mars', launch: 7516, days: 203, orbits: true }, here: 'A rocket brings along what it throws.', over: 'And where there is no air either? Then you must bring along what you throw.', shots: [
        { title: 'Throwing gas', say: 'A rocket burns fuel and throws the gas out behind, at up to four and a half kilometres per second. It does not push against the air or the ground. In empty space it works best of all.', reset: true, cam: { az: 0, el: 40, dist: 1, turn: 1.5 }, show: ['dv'], holds: r => +r.dv > 3.7 && +r.dv < 4 },
        { title: 'The price', say: 'To Mars it takes {dv:3} kilometres per second more, once you are in orbit. Everything for that must be carried along, and the fuel for the fuel too. That is why rockets are almost nothing but tank.', skip: 4, cam: { at: 'Spacecraft', az: 20, el: 34, dist: 0.6, turn: 2 }, show: ['dv', 'v'], chart: 'v', holds: r => +r.dv > 3.7 && +r.dv < 4 },
      ] },
    ],
    yours: { text: 'Choose a later launch day. How much more must the rocket throw out then?', keys: ['launch', 'days', 'to'] },
    deep: `The rule is called conservation of momentum. If nothing pushes from outside, the sum of mass times velocity does not change.

For a rocket that throws out gas at the speed $u$, Konstantin Tsiolkovsky published the result at the beginning of the twentieth century:

$$\\Delta v = u \\,\\ln\\frac{m_\\text{full}}{m_\\text{empty}}$$

The logarithm is cruel. To stay in a low orbit you need 7.7 kilometres per second. With the best common fuel, hydrogen and oxygen, the gas comes out at 4.4 kilometres per second. So a rocket would have to weigh almost six times as much at launch as it does empty. And that does not yet count the climb and the air. That is why stages that have done their work are dropped.

When you walk, you push the Earth back. It moves by an amount nobody could ever measure, because it is so heavy. A squid throws water, a fish pushes it aside with its fin. Even light has momentum: solar sails are pushed by nothing but sunlight.

In 1920 a newspaper made fun of the rocket pioneer Robert Goddard. In space, it wrote, there is nothing to push against. In July 1969, with three people on their way to the Moon, it printed a correction.`,
    ask: { q: 'Why does a rocket work in empty space?', a: ['It pushes against its own exhaust gas', 'It pushes against the launch pad', 'It does not, it only coasts there'], right: 0, why: 'It throws gas backwards and is itself pushed forwards. Air would only be in the way.' },
    src: ['phys1', 'goddard', 'rocket'],
    sums: [['4.4 kilometres', (452 * K.g) / 1e3], ['7.7 kilometres', Math.sqrt((K.G * K.earth.M) / (K.earth.R + 4e5)) / 1e3], ['almost six times', Math.exp(Math.sqrt((K.G * K.earth.M) / (K.earth.R + 4e5)) / (452 * K.g))], ['1920', 'goddard'], ['1969', 'goddard']],
    also: ['two-sledges', 'how-a-wing-lifts', 'why-mars-has-to-wait'],
  },
  {
    id: 'speed-from-jupiter', theme: 'machines', title: 'Stealing speed from Jupiter', level: 2,
    line: 'No rocket was strong enough to reach Neptune in a reasonable time. So they took the push from a planet.',
    thread: 'A ball bounces faster off a racket that comes towards it. With gravity the same works without touching.',
    acts: [
      { lab: 'solar', set: { focus: 'neptune', scale: 'readable', date: '1989-08-25', rate: 7, orbits: true, labels: true, small: false, craft: true, belt: false, stars: true }, here: 'Neptune is thirty times as far from the Sun as we are.', shots: [
        { title: 'Terribly far', say: 'Neptune. On the cheapest way a spacecraft would need about thirty years to get here. Nobody wants to wait that long. Voyager 2 did it in twelve.', cam: { az: 150, el: 12, dist: 1, turn: 3 }, show: ['where', 'dE'], holds: r => r.where === 'Neptune' && +r.dE > 28.5 && +r.dE < 31.5 },
      ] },
      { lab: 'collisions', set: { mode: 'two', m1: 10, m2: 0.1, v1: 3, v2: -1, b: 0, lift: 1, e: 1, cm: false }, here: 'Whoever hits something moving takes speed from it.', over: 'How? The trick is one that every tennis player knows.', shots: [
        { title: 'Ball meets lorry', say: 'A small ball rolls towards a heavy one that is coming at it. The small one is slow, one metre per second, the large one three times as fast. Watch the small one.', reset: true, speed: 0.06, cam: { az: 10, el: 24, dist: 1, turn: 1 }, show: ['v1', 'v2'], holds: (r, p) => +p.m1 === 10 && +p.v2 === -1 },
        { title: 'Off like a shot', say: 'It leaves at {v2:2} metres per second, almost seven times as fast as it came. The heavy one has hardly noticed. It gave away some of its own speed, but it has plenty.', speed: 0.15, cam: { az: 25, el: 24, dist: 1.4, turn: 1 }, show: ['v1', 'v2', 'hits'], chart: 'k', holds: r => Math.abs(Math.abs(+r.v2) - 6.92) < 0.05 && +r.hits >= 1 },
      ] },
      { lab: 'voyages', set: { craft: 'voyager2', view: 'flyby', fly: 1, pull: true, orbits: true, others: false }, here: 'Jupiter pulls, swings round and lets go.', over: 'Now put Jupiter in the place of the lorry. Its gravity is the racket.', shots: [
        { title: 'Without touching', say: 'July 1979. Voyager 2 falls towards Jupiter, swings around it and flies out again. Seen from Jupiter it leaves as fast as it came. But Jupiter itself is racing around the Sun, and takes it along.', reset: true, speed: 0.8, cam: { turn: 2, dist: 0.8 }, show: ['v', 'rel'], chart: 'f', secs: 14, holds: r => /^1979/.test(String(r.when)) },
        { title: 'On to the next', say: 'Four planets stood in such a way that each threw it on to the next: Jupiter, Saturn, Uranus, Neptune. This happens about every 175 years. Since Jupiter it is fast enough to leave the Sun for ever.', set: { view: 'path' }, reset: true, skip: 0.5, speed: 0.75, cam: { az: 5, el: 44, dist: 1.1, turn: 1.5 }, show: ['when', 'r', 'free'], chart: 'v', holds: r => r.free !== 'no' },
      ] },
    ],
    yours: { text: 'Choose other spacecraft and look for the kinks in their paths. Which planet did they borrow speed from?', keys: ['craft', 'view', 'fly'] },
    deep: `In the frame of the planet nothing is gained. The spacecraft falls in, speeds up, climbs out again and slows down by the same amount. Only the direction of its velocity has changed. But if you add the velocity of the planet around the Sun, 13 kilometres per second for Jupiter, then a changed direction means a changed speed. At best the gain is twice the planet’s speed, just as with the ball.

The energy does not come from nowhere. Jupiter loses a tiny bit of energy. Voyager weighed about 720 kilograms, Jupiter weighs a little more than that. Even in a trillion years its place in the orbit would shift by less than half a metre because of this.

It also works the other way round. Whoever passes in front of a planet is slowed down. This is how the Parker probe got so close to the Sun, with seven visits to Venus.

The young mathematician Michael Minovitch calculated in 1961 how useful such encounters can be. In 1965 Gary Flandro noticed that the four giant planets would soon stand favourably. Such an arrangement returns after about 175 years. The last time before that was around 1800, and nobody had a rocket.`,
    ask: { q: 'Where does the extra energy of the spacecraft come from?', a: ['From the heat inside Jupiter', 'From the motion of Jupiter around the Sun', 'From the engine, which works better there'], right: 1, why: 'Jupiter loses exactly the energy that the spacecraft gains. Because it is so heavy, nobody notices.' },
    src: ['voyager', 'flandro', 'planets', 'phys1', 'parker'],
    sums: [['about thirty years', 0.5 * ((1 + 30.07) / 2) ** 1.5], ['in twelve', 'voyager'], ['thirty times', 30.07], ['three times as fast', 3], ['almost seven times', 2 * ((10 * 3 - 0.1) / 10.1) + 1], ['1979', 'voyager'], ['about every 175', 'flandro'], ['13 kilometres', Math.sqrt((K.G * K.sun.M) / (5.2044 * K.AU)) / 1e3], ['about 720 kilograms', 'voyager'], ['a trillion years', 1e12], ['less than half a metre', 3 * ((720 * 1.1e4) / K.jupiter.M) * 1e12 * K.year], ['1961', 'flandro'], ['1965', 'flandro'], ['about 175 years. The', 'flandro'], ['1800', 'flandro']],
    also: ['grand-tour', 'crash-cannot-change', 'falling-to-the-sun'],
  },
  {
    id: 'wind-that-plays', theme: 'machines', title: 'The wind that plays', level: 1,
    line: 'Wires sing in the wind, flags flutter, and in 1940 a whole bridge began to dance.',
    thread: 'Steady wind can make things swing. Sometimes the wind brings the beat, sometimes the thing makes its own.',
    acts: [
      { lab: 'windtunnel', set: { shape: 'cyl', c: 20, re: 160, alpha: 0, show: 'vort', smoke: true, force: true }, here: 'Behind a wire whirls come off, left and right in turn.', shots: [
        { title: 'Even wind has a beat', say: 'Wind flows past a wire. Behind it whirls come off, first above, then below, as regular as a metronome. The wind itself blows quite steadily. The beat arises at the wire.', reset: true, skip: 26, cam: { az: 0, el: 20, dist: 0.95, turn: 0.6 }, chart: 'c', holds: (r, p) => p.shape === 'cyl' && +r.cd > 0.8 },
        { title: 'Shaken sideways', say: 'Each whirl gives the wire a small push, now up, now down. With a wire five millimetres thick and a wind of 10 metres per second that is 400 times a second. This is a tone, about the G above the middle of the piano.', cam: { az: -20, el: 10, dist: 0.6, turn: 1.2 }, show: ['cl'], chart: 'c', holds: (r, p) => p.shape === 'cyl' && +r.cd > 0.8 },
      ] },
      { lab: 'drum', set: { kind: 'string', how: 'one', m: 0, n: 1, at: 0.2, f0: 110, sand: false, slow: 100, fade: false }, here: 'A string has its own favourite beats.', over: 'What happens to a string that is pushed again and again in its own beat?', shots: [
        { title: 'Its own beats', say: 'A string can swing only in certain ways: as a whole, in halves, in thirds. Here as a whole, {f:3} times a second. Push it at just this beat, and each push adds to the last. The swing grows.', reset: true, cam: { az: 14, el: 14, dist: 1, turn: 1.5 }, show: ['f'], holds: r => Math.abs(+r.f - 110) < 0.5 },
        { title: 'The wind chooses', say: 'In stronger wind the whirls come faster and fit a higher pattern, here the one in thirds. So a harp that nobody plays sings its overtones in the wind. It is called an Aeolian harp, after Aeolus, the Greek god of the winds.', set: { n: 3 }, reset: true, cam: { az: 0, el: 10, dist: 0.95, turn: 1.5 }, show: ['f'], holds: r => Math.abs(+r.f - 330) < 2 },
      ] },
      { lab: 'bridge', set: { kind: 'pratt', span: 60, h: 6, panels: 8, mat: 'steel', A: 80, load: 40, pos: 0.5, ex: 60, break: true }, here: 'Triangles keep a bridge from twisting and swinging.', over: 'With a string it is music. With a bridge it can go wrong.', shots: [
        { title: 'Tacoma, 1940', say: 'The bridge at Tacoma was too slender and too soft. In a wind of 68 kilometres an hour it began to twist, more and more. The twisting itself steered the wind so that it kept pushing. After an hour it broke.', cam: { az: 24, el: 10, dist: 1, turn: 2 }, show: ['util', 'sag'], holds: r => +r.broken === 0 },
        { title: 'Stiff and open', say: 'Since then models of large bridges stand in the wind tunnel before they are built. Trusses like this one are stiff and let the wind through. Others are shaped like a wing, so that no whirls come off.', cam: { az: -30, el: 6, dist: 0.8, turn: 2 }, show: ['sag'], holds: r => +r.broken === 0 },
      ] },
    ],
    yours: { text: 'Change the shape in the wind tunnel. Which one makes the strongest whirls, which one hardly any?', keys: ['shape', 're', 'c', 'show'] },
    deep: `The beat of the whirls follows a simple rule that Vincenc Strouhal found in 1878 with singing wires:

$$f \\approx 0.2\\,\\frac{v}{d}$$

The faster the wind $v$ and the thinner the wire $d$, the higher the tone. The tension of the wire does not matter for this. But if one of its own frequencies lies nearby, it takes over, swings along and even forces the whirls into its beat.

For a long time textbooks said that the bridge at Tacoma was destroyed in just this way. That is not right. The whirls would have come about once a second, but the bridge twisted only every five seconds. The motion fed itself: when the deck tilted, the wind pushed it further, and because the push came at the right moment, each swing drew new energy from the wind. Engineers call this flutter. Aircraft wings can suffer from it too, and it is the reason why every new type must prove that it does not flutter.

There is good fluttering as well. Your vocal cords open and close in the stream of air from the lungs, a hundred to several hundred times a second. The reed of a clarinet does the same.`,
    ask: { q: 'You want the same wire to sing a higher tone in the wind. What helps?', a: ['A thicker wire', 'More wind', 'A longer wire'], right: 1, why: 'The whirls come off more often the faster the wind and the thinner the wire. Length plays no part in the beat of the whirls.' },
    src: ['strouhal', 'billah', 'phys1'],
    sums: [['10 metres', 10], ['in 1940', 'billah'], ['five millimetres', 5], ['400 times a second', (0.2 * 10) / 0.005], ['68 kilometres', 'billah'], ['an hour it', 'billah'], ['1940', 'billah'], ['1878', 'strouhal'], ['once a second', 'billah'], ['five seconds', 'billah'], ['a hundred to', 'phys1'], ['several hundred', 'phys1']],
    also: ['wires-sing', 'string-sounds', 'bridges-of-triangles'],
  },
  {
    id: 'flying-is-not-swimming', theme: 'machines', title: 'Flying and swimming are not alike', level: 2,
    line: 'A bacterium that stops paddling comes to rest within less than the width of an atom.',
    thread: 'For the large, inertia rules. For the tiny, water is like honey. One single number tells which.',
    acts: [
      { lab: 'windtunnel', set: { shape: '0012', alpha: 5, c: 60, re: 3000, show: 'vort', smoke: true, force: true }, here: 'For large and fast things only momentum counts.', shots: [
        { title: 'Large and fast', say: 'A wing in the wind. The air has momentum, it wants to keep going and breaks into whirls behind the wing. Friction only matters in a thin skin close to the surface.', reset: true, skip: 10, cam: { az: -14, el: 8, dist: 1, turn: 0.7 }, show: ['cl', 'cd'], holds: r => +r.cl > 0.1 },
        { title: 'One number', say: 'Multiply speed by size and divide by the toughness of the fluid. This is the Reynolds number. Here it is {p.re}, for an airliner some forty million. Large numbers mean whirls, small ones mean syrup.', cam: { at: [0.6, 0.1, 0.2], az: 14, el: 10, dist: 0.7, turn: -1 }, show: ['cd'], holds: (r, p) => +p.re === 3000 },
      ] },
      { lab: 'fluid', set: { scene: 'dam', len: 1.5, res: 'coarse', g: 9.81, mu: 40, tilt: 0, color: 'speed' }, here: 'Honey forgets a push at once.', over: 'Now make the fluid tougher and tougher.', shots: [
        { title: 'Honey', say: 'The same dam break as with water, only tough like honey. No splash, no wave runs back. Whatever moves is stopped by its neighbours at once. As soon as nothing pushes, everything stands still.', reset: true, speed: 0.2, cam: { az: 16, el: 12, dist: 0.9, turn: 1.5 }, show: ['x', 'K'], chart: 'x', holds: (r, p) => +p.mu === 40 },
      ] },
      { lab: 'microbe', set: { n: 400, v: 20, run: 0.86, sense: 1.5, food: 'side', trails: true, big: 4 }, here: 'Bacteria screw themselves through water that feels like syrup.', over: 'You do not need honey for that. It is enough to be very small.', shots: [
        { title: 'Water like syrup', say: 'Bacteria, two thousandths of a millimetre long, in ordinary water. For them it is as tough as syrup for us. If one stops its drive, it stands still at once, after less than the width of an atom.', reset: true, skip: 5, cam: { az: 60, el: 12, dist: 0.35, turn: 5 }, show: ['bl', 'run'], holds: r => Math.abs(+r.bl - 10) < 0.5 },
        { title: 'Turn a screw', say: 'Flapping to and fro gets them nowhere: every stroke back undoes the stroke forward. So they turn a stiff spiral like a corkscrew. With it they swim {bl:2} of their own lengths per second. A fast human manages one.', cam: { az: 40, el: 18, dist: 0.5, turn: 4 }, show: ['bl', 'len'], holds: r => Math.abs(+r.bl - 10) < 0.5 },
      ] },
    ],
    yours: { text: 'Pour water, oil and honey and compare the fronts. When does the splash disappear?', keys: ['mu', 'g', 'scene'] },
    deep: `Osborne Reynolds let coloured water run through glass tubes in 1883 and saw that the thread stays smooth or breaks up into whirls. What matters is only the combination

$$\\mathrm{Re} = \\frac{\\rho\\,v\\,L}{\\eta}$$

with density $\\rho$, speed $v$, size $L$ and viscosity $\\eta$. It compares inertia with friction. For an airliner it is about 40 million, for a swimmer about three million, for a goldfish about five thousand, for a bacterium 0.00004.

If two flows around the same shape have the same number, they look the same. This is why one may test a small model instead of a large aircraft.

In 1976 the physicist Edward Purcell gave a famous talk about life at small Reynolds numbers. In the world of bacteria there is no gliding on. If you push something, it moves, and if you stop, it stops. A scallop that slowly opens and quickly closes would only wobble on the spot, no matter how quickly it does it. Purcell called this the scallop theorem.

So life has invented screws, driven by one of the smallest electric motors in the world, and elastic hairs that bend differently on the way there and back. In our windpipe a whole carpet of them carries away the slime.`,
    ask: { q: 'Why do bacteria not swim like a fish with a stiff fin?', a: ['They have no muscles', 'Because in tough fluid each stroke back undoes the stroke forward', 'Because they are too light'], right: 1, why: 'Without inertia only the sequence of shapes counts, not the speed. A stiff fin runs through the same shapes there and back.' },
    src: ['purcell', 'reynolds', 'berg', 'phys1'],
    sums: [['some forty million', (250 * 5.5) / 3.5e-5], ['two thousandths', 'berg'], ['one.', 'phys1'], ['1883', 'reynolds'], ['about 40 million', (250 * 5.5) / 3.5e-5], ['about three million', (1.5 * 1.8) / 1e-6], ['about five thousand', (0.05 * 0.1) / 1e-6], ['0.00004', (20e-6 * 2e-6) / 1e-6], ['1976', 'purcell']],
    also: ['how-a-wing-lifts', 'breaking-a-dam', 'blind-cell-finds-food'],
  },
  {
    id: 'wheels-that-counted-the-sky', theme: 'machines', title: 'Wheels that counted the sky', level: 2,
    line: 'More than two thousand years ago a box of bronze wheels foretold eclipses. As far as we know, nobody built anything like it for over a thousand years.',
    thread: 'The sky repeats itself in whole numbers. And whole numbers can be cut into metal as teeth.',
    acts: [
      { lab: 'gears', set: { z1: 38, z2: 64, m: 2, pa: 20, w: 12, bore: 10, rpm: 10, tq: 10, lines: false }, here: 'The number of teeth is a fraction made of metal.', shots: [
        { title: 'Teeth are numbers', say: 'Two wheels, with {p.z1} and {p.z2} teeth. For each turn of the large one the small one makes {i:4}. It cannot be any other number, however long it runs. A gear is a fraction made of metal.', reset: true, cam: { az: 19, el: 15, dist: 1, turn: 1.5 }, show: ['i'], holds: r => Math.abs(+r.i - 64 / 38) < 0.001 },
        { title: 'Found in a wreck', say: 'In 1901 divers brought up a lump of bronze from a shipwreck near the Greek island of Antikythera. X-rays showed wheels in it, among them just these two. A hand crank drove a small model of the sky.', cam: { az: 40, el: 20, dist: 0.8, turn: 2 }, show: ['i'], holds: r => Math.abs(+r.i - 64 / 38) < 0.001 },
      ] },
      { lab: 'daylight', set: { view: 'shadow', year: 2009, day: 203, hour: 2.6, flow: 'slow', lat: 24, lon: 144 }, here: 'After 18 years and 11 days an eclipse returns.', over: 'What can one count in the sky with wheels? Eclipses, for example.', shots: [
        { title: 'July 2009', say: 'The shadow of the Moon falls on the Pacific. It is the {date}. Remember this day. After 223 moons Sun, Moon and Earth stand almost exactly like this again.', play: false, cam: { at: 'Deepest shadow', az: 30, el: 20, dist: 1.5, turn: 0.4 }, show: ['date', 'cov'], holds: r => /^2009-07-22/.test(String(r.date)) && +r.cov > 99 },
        { title: 'August 2027', say: 'Eighteen years, eleven days and eight hours later: again a total eclipse, almost as long and just as wide. Only the Earth has turned on by a third, so now the shadow falls on Egypt. The box had a dial with 223 fields for this.', set: { year: 2027, day: 214, hour: 10.1, lat: 25.5, lon: 33 }, play: false, cam: { at: 'Deepest shadow', az: 100, el: 24, dist: 1.5, turn: 0.4, cut: true }, show: ['date', 'cov'], holds: r => /^2027-08-02/.test(String(r.date)) && +r.cov > 99 },
      ] },
      { lab: 'gravity', set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 0.9725, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 }, here: 'The Moon is faster when it is near.', over: 'The most beautiful wheel in the box does something odd: it runs unevenly.', shots: [
        { title: 'An uneven Moon', say: 'The Moon does not move evenly. When it is near, it is faster. Here is an orbit as slightly drawn out as that of the Moon, with {e:2}. The builders of the box imitated this with a pin in a slot.', reset: true, cam: { az: 0, el: 62, dist: 0.95, turn: 0.6 }, show: ['r', 'v', 'e'], chart: 'sep', holds: r => Math.abs(+r.e - 0.055) < 0.004 },
        { title: 'Wheels without a why', say: 'They did not know why it is like that. Kepler found the ellipse only in 1609, Newton the reason in 1687. But they had observed so exactly that their wheels were right. You can predict without understanding.', cam: { at: 'Body A', az: -30, el: 22, dist: 0.6, turn: 2 }, show: ['r', 'v'], holds: r => Math.abs(+r.e - 0.055) < 0.004 },
      ] },
    ],
    yours: { text: 'Find two wheels that turn a year into twelve months. How close can you get to 12.37?', keys: ['z1', 'z2', 'rpm'] },
    deep: `The Moon goes around the sky 254 times in 19 years. To represent this fraction the makers used three pairs of wheels:

$$\\frac{64}{38}\\cdot\\frac{48}{24}\\cdot\\frac{127}{32} = \\frac{254}{19} = 13.368$$

So one turn of the year wheel makes the Moon pointer go round 13.368 times. For the real Moon it is the same, down to this digit.

The 223 months are called the Saros cycle. The Babylonians had found it in their lists of eclipses. It comes to 6,585.3 days. Because of the third of a day the Earth has turned on by about 120 degrees the next time, and the eclipse is seen elsewhere. After three cycles it returns to nearly the same region.

Thirty wheels are preserved, in 82 fragments. Computer tomography made it possible in 2005 to read even inscriptions inside. How the display of the planets worked is still being debated, because this part is lost. Nor do we know who made it. The device was probably built in the second or early first century before our era.

Similar clockworks with so many wheels appeared again only with the astronomical clocks of the fourteenth century.`,
    ask: { q: 'Why is the eclipse of 2027 not seen at the same place as that of 2009?', a: ['Because the Moon has moved further away', 'Because the cycle does not last a whole number of days', 'Because the continents drift'], right: 1, why: 'A third of a day is left over. During this time the Earth turns on by a third, about 120 degrees.' },
    src: ['freeth', 'freeth21', 'nasasaros', 'planets', 'astro'],
    sums: [['July 2009', 'nasasaros'], ['August 2027', 'nasasaros'], ['More than two thousand', 'freeth'], ['over a thousand years', 'freeth'], ['18 years', (223 * 29.530589) / 365.2425], ['11 days', 'nasasaros'], ['1901', 'freeth'], ['223 moons', 'nasasaros'], ['Eighteen years', (223 * 29.530589) / 365.2425], ['eleven days', 'nasasaros'], ['a third, so', 0.32], ['223 fields', 'freeth'], ['1609', 'astro'], ['1687', 'astro'], ['12.37', 365.2422 / 29.530589], ['254 times', 'freeth'], ['19 years', 'freeth'], ['13.368 times', 254 / 19], ['223 months', 'nasasaros'], ['6,585.3', 223 * 29.530589], ['third of a day', 'nasasaros'], ['about 120 degrees', ((223 * 29.530589) % 1) * 360], ['Thirty wheels', 'freeth'], ['82 fragments', 'freeth'], ['2005', 'freeth'], ['fourteenth', 'freeth'], ['of 2027', 'nasasaros'], ['of 2009', 'nasasaros'], ['A third of', 0.32], ['by a third', 0.32], ['about 120 degrees.', ((223 * 29.530589) % 1) * 360]],
    also: ['speed-for-strength', 'how-eclipses-happen', 'orbits-are-ellipses'],
  },
  {
    id: 'sand-to-computer', theme: 'machines', title: 'How sand became a computer', level: 2,
    line: 'A quarter of the Earth’s crust is silicon. Clean it, spoil it a little on purpose, and it begins to calculate.',
    thread: 'From a grain of sand to a network that learns: at each step something simple becomes something surprising.',
    acts: [
      { lab: 'crystal', set: { c: 'quartz', n: 3, size: 0.35, cell: true, plane: 'none', beam: false }, here: 'Sand is silicon and oxygen.', shots: [
        { title: 'A grain of sand', say: 'Quartz, the stuff of beach sand. Silicon and oxygen, nothing else. Take away the oxygen in a very hot furnace and clean what is left until only one foreign atom remains among a billion.', cam: { az: 32, el: 20, dist: 1, turn: 4 }, show: ['rho'], holds: (r, p) => p.c === 'quartz' && +r.rho > 2.5 && +r.rho < 2.8 },
        { title: 'Four arms each', say: 'Pure silicon sets in a crystal built exactly like this one, diamond: every atom holds four others. Each electron has its place in a bond. So nothing can flow, almost as in glass.', set: { c: 'diamond', size: 0.4 }, cam: { az: 60, el: 10, dist: 0.45, turn: 5 }, show: ['n'], holds: r => +r.n === 4 },
      ] },
      { lab: 'well', set: { view: 'row', cells: 8, shape: 'box', w: 1, n: 1 }, here: 'Between two bands there is a gap where no electron can be.', over: 'What does such a crystal mean for an electron? Many equal boxes in a row.', shots: [
        { title: 'Bands and a gap', say: '{p.cells} boxes side by side. Their steps join into bands, with a gap between them. If the lower band is full, nothing moves. Add one foreign atom in a million, and there are free places or free electrons.', cam: { az: 15, el: 12, dist: 1 }, show: ['band', 'gap'], chart: 'E', holds: r => +r.band === 8 },
        { title: 'A switch', say: 'Now comes the trick: a small voltage from the side pushes these electrons in or out. Current on, current off, without any moving part. This is a transistor. On one chip there are now more than a hundred billion.', cam: { at: 'Level', az: 5, el: 6, dist: 2 }, show: ['gap'], holds: r => +r.band === 8 },
      ] },
      { lab: 'ml', set: { data: 'spiral', noise: 0.08, n: 260, layers: 2, units: 12, act: 'tanh', lr: 0.01, l2: 0, relief: 1 }, here: 'Adding and multiplying is enough to learn.', over: 'One switch can do nothing. But two make an “and”, a few dozen can add.', shots: [
        { title: 'Only adding', say: 'This network has {par} numbers. It multiplies them, adds them up and improves them a little, again and again. Your computer is doing that right now, with nothing but switches going on and off.', reset: true, cam: { az: 40, el: 34, dist: 0.9, turn: 2 }, show: ['par', 'tr'], chart: 'loss', holds: r => +r.par === 205 },
        { title: 'Sand that learns', say: 'And after a few seconds it can tell the two spirals apart, {te:2} percent right, on points it has never seen. Nobody told it how. All of it is sand in the right order, plus electric current.', skip: 24, cam: { az: 80, el: 30, dist: 0.85, turn: 2 }, show: ['te', 'tr'], chart: 'loss', holds: r => +r.te > 88 },
      ] },
    ],
    yours: { text: 'Join one box after another into a row. How does the gap between the bands change?', keys: ['cells', 'w', 'V0'] },
    deep: `Silicon makes up about 28 percent of the weight of the Earth’s crust, only oxygen is more common. For chips it is melted, and a large crystal is slowly drawn from the melt. It is sawn into thin discs that are polished more evenly than any mirror.

At room temperature hardly any electron makes it across the gap of 1.1 electronvolts. That is why the conductivity can be set as one likes by adding a little phosphorus, which brings one electron too many, or boron, which lacks one. Where both kinds meet, current flows only in one direction.

The first transistor was built at the end of 1947 by John Bardeen, Walter Brattain and William Shockley’s group at Bell Laboratories, still of germanium. In 1958 and 1959 Jack Kilby and Robert Noyce put several parts onto one piece. Since then the number per chip has doubled about every two years, for half a century.

Today the smallest layers are only a few atoms thick. There electrons simply tunnel through. What lets nuclei fuse in the Sun is a nuisance here: a switch that never quite closes. That is why the next steps go upwards, layer on layer.`,
    ask: { q: 'Why is a little foreign matter added to pure silicon?', a: ['To make it harder', 'So that there are free electrons or free places and current can flow', 'To give it a colour'], right: 1, why: 'In pure silicon nearly all electrons are tied up in bonds. A few foreign atoms are enough to increase the conductivity millions of times.' },
    src: ['chm', 'usgssi', 'blackwell', 'chem', 'phys3'],
    sums: [['A quarter of', 'usgssi'], ['a billion', 'chm'], ['one foreign atom in a million', 'chm'], ['more than a hundred billion', 'blackwell'], ['a few dozen', 'chm'], ['about 28 percent', 'usgssi'], ['1.1 electronvolts', 'phys3'], ['1947', 'chm'], ['1958', 'chm'], ['1959', 'chm'], ['doubled about every two years', 'chm'], ['half a century', 'chm'], ['millions of times', 5e22 / 1e6 / 1e10]],
    also: ['levels-become-bands', 'network-learns', 'diamond-and-graphite'],
  },
  {
    id: 'two-ways-uphill', theme: 'machines', title: 'Two ways to climb a hill', level: 2,
    line: 'Living things and learning machines both climb a mountain that they cannot see. They do it in different ways.',
    thread: 'One tries everything and keeps what is good. The other feels the slope under its feet.',
    acts: [
      { lab: 'evolve', set: { land: 'one', n: 400, s: 3, mu: 0.02, x0: -0.7, y0: 0.7, kin: 'line' }, here: 'Many try at random, the better ones leave more children.', shots: [
        { title: 'Try and keep', say: 'Each dot is a living being, the height tells how well it copes. No one knows where the top is. The children are a little different at random, and those standing higher have more children themselves.', reset: true, speed: 0.1, cam: { az: -25, el: 36, dist: 1, turn: 2 }, show: ['gen', 'h'], holds: r => +r.gen >= 0 && +r.lines > 1 },
        { title: 'Up without wanting', say: 'After {gen:2} generations nearly all are at the top. Nobody climbed, and nobody had a goal. Those that stood lower are simply no longer there. This is how nature found the eye and the wing.', skip: 40, speed: 1, cam: { at: 'Highest point', az: 20, el: 26, dist: 0.6, turn: 3 }, show: ['gen', 'h'], chart: 'h', holds: r => +r.h > 0.8 },
      ] },
      { lab: 'surface', set: { mode: 'z', f: '2 exp(−((x − 1)^2 + (y − 1)^2) / 4) + exp(−((x + 2)^2 + (y + 1.5)^2))', a: 1, b: 1, c: 1, R: 4, mesh: true, ramp: 'ice', px: -0.4, py: -0.4 }, here: 'Whoever knows the slope needs only one walker.', over: 'Now a walker in thick fog, all alone. Is there a way to find the top as well?', shots: [
        { title: 'Feel the slope', say: 'In the fog you see nothing. But your feet feel where it goes up. That is what the derivative tells: how steep it is, and in which direction. One step that way, and feel again.', cam: { az: 35, el: 34, dist: 1, turn: 3 }, show: ['z', 'g'], holds: r => +r.g > 0.3 },
        { title: 'Until it is flat', say: 'Step by step upwards, until the ground is flat on all sides. Here the slope is zero. One single walker was enough, because each step used what the ground revealed. But there is a second, lower hill as well.', ramp: { px: [-0.4, 1], py: [-0.4, 1] }, cam: { az: 60, el: 28, dist: 0.95, turn: 2 }, show: ['z', 'g'], secs: 12, holds: r => +r.g < 0.05 },
      ] },
      { lab: 'ml', set: { data: 'moons', noise: 0.12, n: 260, layers: 2, units: 12, act: 'tanh', lr: 0.01, l2: 0, relief: 1 }, here: 'A machine learns by walking downhill in hundreds of directions.', over: 'Learning machines use the second way. Only that their mountain has many more directions.', shots: [
        { title: 'Down in fog', say: 'Here the height is the error, so it goes downhill. The network has {par} numbers, so its fog has that many directions. It calculates the slope in all of them at once and takes a small step.', reset: true, cam: { az: 40, el: 34, dist: 0.9, turn: 2 }, show: ['par', 'la'], chart: 'loss', holds: r => +r.par === 205 },
        { title: 'Both have limits', say: 'It gets {te:2} percent right. Both ways lead upwards, and neither sees beyond the next valley. Evolution needs no formula, but countless lives. The slope is quick, but somebody has to define what is good.', skip: 14, cam: { az: 80, el: 30, dist: 0.85, turn: 2 }, show: ['te', 'la'], chart: 'loss', holds: r => +r.te > 90 },
      ] },
    ],
    yours: { text: 'Set the walker at another place on the surface. From where does the slope lead to the lower hill?', keys: ['px', 'py', 'f'] },
    deep: `The slope of a landscape with many directions is a list of numbers, one for each direction. It is called the gradient and points where it rises most steeply. The rule for walking downhill is as short as this:

$$w \\leftarrow w - \\eta\\,\\nabla L(w)$$

Here $w$ are the numbers of the network, $L$ is the error and $\\eta$ the length of the step. Augustin-Louis Cauchy described the method in 1847.

Modern networks have hundreds of billions of numbers. That the slope can be calculated in all directions almost as quickly as the error itself is the actual miracle behind them. The trick is called backpropagation and became famous in 1986.

Blind trying does not get far with so many directions: nearly every random step leads almost sideways and gains next to nothing. Evolution manages because it had billions of years and huge numbers of living things working at the same time. Besides, it does not climb one fixed hill. The landscape changes with every other living being on it.

Computers use both. Where no slope can be calculated, for example in the shape of an antenna, engineers let designs mutate and compete.`,
    ask: { q: 'What can both ways not do?', a: ['Improve step by step', 'Be sure to find the highest of several mountains', 'Work without a plan'], right: 1, why: 'Both go up from where they stand. If the nearest hill is a low one, they can get stuck on it.' },
    src: ['cauchy', 'rumelhart', 'bio', 'antenna', 'blackwell'],
    sums: [['in hundreds of', 'rumelhart'], ['countless', 'bio'], ['1847', 'cauchy'], ['hundreds of billions', 'blackwell'], ['1986', 'rumelhart'], ['billions of years', 'bio']],
    also: ['selection-climbs', 'stuck-on-the-lower-hill', 'network-learns'],
  },
  {
    id: 'borrowed-from-the-brain', theme: 'machines', title: 'What machines borrowed from the brain', level: 1,
    line: 'Artificial networks are named after nerve cells. How much do the two really have in common?',
    thread: 'One idea was taken over: many simple parts, connected with different strengths. The rest is different.',
    acts: [
      { lab: 'anatomy', set: { ...bare, nervous: true }, here: '86 billion nerve cells on 20 watts.', shots: [
        { title: 'The original', say: 'A brain. Not quite one and a half kilograms, 86 billion nerve cells, many of them connected to thousands of others. It runs on about 20 watts, less than an old light bulb.', cam: { at: 'corpus callosum', az: 60, el: 10, dist: 2, turn: 6 }, show: ['nervous'], holds: r => +r.nervous === 97 },
        { title: 'Folded', say: 'What thinks is mainly the outer layer, two to four millimetres thick. It is folded so that it fits into the skull. Spread out it would be as large as a small tablecloth.', cam: { at: 'left superior frontal gyrus', az: 30, el: 40, dist: 1.6, turn: 6 }, holds: r => +r.nervous === 97 },
      ] },
      { lab: 'nerve', set: { fibre: 'bare', d: 476, T: 18.5, na: 100, k: 100, push: 6, every: 14 }, here: 'A nerve cell says yes or nothing at all.', over: 'What does one of these cells do? Listen at a nerve fibre.', shots: [
        { title: 'Too little', say: 'A small push. The voltage rises a little and sinks again. Nothing is passed on. A nerve cell waits until the signals of its neighbours together are strong enough.', reset: true, skip: 0.3, speed: 0.5, cam: { az: -20, el: 18, dist: 0.8, turn: 2 }, show: ['peak', 'state'], chart: 'v', holds: r => +r.peak < 0 },
        { title: 'Yes', say: 'A stronger push, and it fires: a full pulse, always of the same size, racing along the fibre. All or nothing. This is what the inventors of the first artificial nerve cell copied in 1943.', set: { push: 100 }, reset: true, skip: 1.2, speed: 0.22, cam: { az: -14, el: 12, dist: 0.7, turn: 2 }, show: ['V1', 'peak'], chart: 'v', holds: r => +r.peak > 20 },
      ] },
      { lab: 'ml', set: { data: 'rings', noise: 0.08, n: 260, layers: 2, units: 12, act: 'tanh', lr: 0.01, l2: 0, relief: 1 }, here: 'Learning means: changing the strength of connections.', over: 'Reduce that to one line: add up the inputs, each with its own weight, and decide.', shots: [
        { title: 'The copy', say: 'Two dozen artificial cells. Each adds up what it gets and passes on a number. To learn means to change the strength of the {par} connections and thresholds. This idea does come from the brain.', reset: true, cam: { az: 40, el: 34, dist: 0.9, turn: 2 }, show: ['par', 'tr'], chart: 'loss', holds: r => +r.par === 205 },
        { title: 'And the differences', say: 'It has now found the ring, {te:2} percent right. But it had to see all the examples again and again. A child sees a giraffe once. How the brain learns from so little is still largely unknown.', skip: 14, cam: { az: 80, el: 30, dist: 0.85, turn: 2 }, show: ['te', 'tr'], chart: 'loss', holds: r => +r.te > 90 },
      ] },
    ],
    yours: { text: 'Take away cells and layers. How small may the network be and still find the ring?', keys: ['units', 'layers', 'data'] },
    deep: `Warren McCulloch and Walter Pitts described in 1943 a nerve cell as a small calculating device: if the sum of the inputs exceeds a threshold, it says yes. In 1958 Frank Rosenblatt built the perceptron, which could adjust its weights itself. An artificial cell calculates

$$y = f\\!\\left(\\sum_i w_i x_i + b\\right)$$

That is all. Real cells do far more. They have a tree of branches that already calculates by itself, they work with timing, and they swim in dozens of messenger substances.

The training is different as well. Networks learn by sending the error backwards through all layers. Whether the brain does something similar is being argued about, so far nobody has clearly found it there.

And the energy: training the largest language models takes hundreds of gigawatt hours. A brain needs about 20 watts, which makes some 3.5 megawatt hours in twenty years.

The inspiration also went back. Networks for images developed layers that react to edges, much like cells in the visual cortex. This was not built in, it arose by learning. So the copies have become a tool for asking questions about the original.`,
    ask: { q: 'What do artificial and real networks have in common?', a: ['They work with chemical messengers', 'They learn by changing the strength of connections', 'They need equally much energy'], right: 1, why: 'The basic idea was taken over: knowledge sits in the strength of the connections. Structure, energy and learning are very different.' },
    src: ['azevedo', 'mcculloch', 'rosenblatt', 'body', 'bio', 'epoch'],
    sums: [['Two dozen', 2 * 12], ['86 billion nerve cells on', 'azevedo'], ['one and a half kilograms', 'azevedo'], ['86 billion nerve cells, many', 'azevedo'], ['thousands of others', 'bio'], ['about 20 watts, less', 'body'], ['20 watts.', 'body'], ['two to', 'body'], ['four millimetres', 'body'], ['1943', 'mcculloch'], ['1943 a', 'mcculloch'], ['1958', 'rosenblatt'], ['dozens of messenger', 'bio'], ['hundreds of gigawatt', 'epoch'], ['about 20 watts, which', 'body'], ['some 3.5 megawatt', (20 * 20 * 8766) / 1e6], ['twenty years', 20]],
    also: ['nerve-fires', 'network-learns', 'brain-taken-apart'],
  },
  {
    id: 'seeing-with-electrons', theme: 'machines', title: 'Seeing with electrons', level: 2,
    line: 'No ordinary light microscope can tell two neighbouring atoms apart, however good its lenses. So people took something else.',
    thread: 'You cannot feel something fine with thick fingers. The wavelength is the thickness of the finger.',
    acts: [
      { lab: 'emwave', set: { view: 'wave', lam: 5.5e-7, pol: 0, mag: true }, here: 'Light is thousands of times coarser than an atom.', shots: [
        { title: 'Too coarse', say: 'Green light. From crest to crest it is {len}. An atom is only about 0.1 nanometres wide. The wave simply runs past it, like a sea swell past a blade of grass.', cam: { turn: 1.5 }, show: ['band', 'len'], holds: r => /visible/.test(String(r.band)) },
        { title: 'The limit', say: 'Ernst Abbe showed in 1873 that an ordinary microscope shows nothing much finer than half a wave. So you need shorter waves. X-rays would be short enough, but nobody can grind a good lens for them.', ramp: { lam: [5.5e-7, 1e-10] }, cam: { az: 20, el: 14, dist: 0.95 }, show: ['band', 'len'], secs: 13, holds: r => /X-ray/i.test(String(r.band)) },
      ] },
      { lab: 'dots', set: { what: 'electron', rate: 900, slits: 'both', know: 0, d: 1 }, here: 'Electrons are waves too, and very short ones.', over: 'In 1924 a student claimed that electrons are waves as well. Was he right?', shots: [
        { title: 'Electrons are waves', say: 'Electrons fly through two slits, one at a time. On the screen stripes appear, as only waves can make them. From their distance follows the wavelength: {lam:3} picometres, ten thousand times shorter than light.', reset: true, skip: 5, cam: { az: 62, el: 14, dist: 0.95 }, show: ['lam', 'n'], chart: 'hist', holds: r => /^50\.1/.test(String(r.lam)) || Math.abs(+r.lam - 50.1) < 0.5 },
        { title: 'A lens of magnets', say: 'And electrons can be steered: they are charged, so a magnet bends their path. A ring-shaped one works like a lens. Ernst Ruska and Max Knoll built the first microscope of this kind in 1931.', cam: { at: 'Slits', az: 30, el: 18, dist: 1.6 }, show: ['lam'], holds: r => +r.n > 1000 },
      ] },
      { lab: 'protein', set: { id: '4hhb', style: 'ribbon', color: 'chain', water: false, spin: false }, here: 'Now we see how the machines of life are built.', over: 'So what does the world look like when you see it with such fine fingers?', shots: [
        { title: 'Machines of life', say: 'A protein from your blood. This picture was still made with X-rays from crystals, down to {res}. Today such things are frozen in a flash and looked at directly with electrons.', cam: { az: 10, el: 15, dist: 1, turn: 5 }, show: ['what', 'res'], holds: r => +r.ch === 4 },
        { title: 'Down to single atoms', say: 'You need hundreds of thousands of faint pictures and a computer that lays them on top of each other. In 2020 single atoms could be made out this way for the first time. Many medicines are designed after such pictures.', set: { style: 'ball', color: 'element' }, cam: { at: 'HEM', az: 20, el: 10, dist: 0.9, turn: 5 }, holds: r => +r.ch === 4 },
      ] },
    ],
    yours: { text: 'Send larger things through the slits. When do the waves become too short to notice?', keys: ['what', 'd', 'know'] },
    deep: `Louis de Broglie assigned a wavelength to every moving thing in his thesis of 1924:

$$\\lambda = \\frac{h}{p}$$

The faster, the shorter. In a microscope electrons are driven with 100,000 volts and more. Their wavelength is then 3.7 picometres, much finer than an atom. That one still cannot see atoms at once is due to the lenses: magnetic lenses have errors that can only be corrected since the 1990s.

There is a second kind that works without lenses. A needle with a tip of a single atom is moved over a surface, and a current of tunnelling electrons tells the height. It was invented in 1981 and soon made atoms visible one by one.

Living things are difficult: in the vacuum water would evaporate, and electrons destroy what they hit. Jacques Dubochet froze samples so quickly that the water had no time to form crystals. Joachim Frank showed how to combine many poor pictures into one good one, and Richard Henderson reached atomic detail. They received the Nobel Prize in Chemistry in 2017.

One thing remains: these are not photographs in the usual sense. The colours are added afterwards, because at this size there is no colour.`,
    ask: { q: 'Why can an electron microscope show finer things than a light microscope?', a: ['Because electrons are smaller than light', 'Because their wavelength is much shorter', 'Because it magnifies more strongly'], right: 1, why: 'Magnification alone only makes blur larger. What decides is the wavelength.' },
    src: ['abbe', 'debroglie', 'ruska', 'cryo17', 'yip', 'stm', 'fermi'],
    sums: [['thousands of times coarser', 550 / 0.1], ['about 0.1 nanometres', 0.1], ['1873', 'abbe'], ['1924 a', 'debroglie'], ['ten thousand times shorter', 550e-9 / 50.1e-12], ['1931', 'ruska'], ['hundreds of thousands', 'yip'], ['2020', 'yip'], ['of 1924', 'debroglie'], ['100,000 volts', 1e5], ['3.7 picometres', electron(1e5) * 1e12], ['1990s', 'cryo17'], ['1981', 'stm'], ['2017', 'cryo17']],
    also: ['light-two-fields', 'dot-by-dot', 'blood-carries-oxygen'],
  },
  {
    id: 'no-perfect-engine', theme: 'machines', title: 'Why no engine is perfect', level: 2,
    line: 'Even the best power station throws away a third of its heat. Part of this loss no engineer can ever avoid.',
    thread: 'Heat only does work on its way from hot to cold. And part of it has to arrive in the cold.',
    acts: [
      { lab: 'gas', set: { gas: 'ar', n: 500, T: 600, x: 0.5, iso: false, start: 'equil' }, here: 'Hot gas pushes the piston and cools down doing so.', shots: [
        { title: 'Heat that pushes', say: 'Hot gas behind a movable wall. The atoms drum against it and could push it away. That is every engine there is: something hot pushes something.', reset: true, skip: 4, cam: { az: 14, el: 17, dist: 0.95, turn: 3 }, show: ['T', 'P'], holds: r => +r.T > 540 && +r.T < 660 },
        { title: 'It becomes colder', say: 'Now the wall gives way. Each atom that hits it comes back a little slower. The gas does work and pays for it with its own heat. Now it has only {T:3} kelvin.', ramp: { x: [0.5, 1] }, cam: { az: 40, el: 16, dist: 0.95, turn: 2 }, show: ['T', 'P'], chart: 'T', secs: 12, holds: r => +r.T < 520 },
      ] },
      { lab: 'heat', set: { mat: 'copper', mat2: 'same', init: 'cold', hot: 400, left: 'hot', right: 'cool', power: 0 }, here: 'Without a difference in temperature nothing goes.', over: 'But an engine has to go on. The piston must come back, and for that the gas has to get rid of heat.', shots: [
        { title: 'From hot to cold', say: 'Left hot, right cool. The heat flows, and it flows only this way. On its way one can branch off part of it as work, like a mill on a stream. Without a slope there is no mill.', reset: true, skip: 1, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: (r, p) => p.left === 'hot' && p.right === 'cool' && +r.max > 150 },
        { title: 'The toll', say: 'And the mill cannot use up all the water. Part of the heat has to reach the cold side. That there is such a limit was shown by the young engineer Sadi Carnot in 1824. Only the two temperatures count, not the machine.', cam: { az: 50, el: 24, dist: 0.85, turn: 2 }, show: ['max', 'mean'], chart: 'cut', holds: (r, p) => p.left === 'hot' && +r.max > 150 },
      ] },
      { lab: 'glow', set: { view: 'body', T: 5772, old: false }, here: 'The hotter the source, the more of it can be used.', over: 'So look for the hottest source and the coldest place you can find.', shots: [
        { title: 'The best stove', say: 'The best stove we know is the Sun, with a surface of {T:4} kelvin. Of its light about 93 percent could be turned into work on Earth, in theory. The best solar cells today reach about half of that.', cam: { az: -12, el: 8, dist: 1 }, show: ['T', 'P'], holds: r => Math.abs(+r.peak - 502) < 2 },
        { title: 'The coldest place', say: 'In the end everything becomes heat at about 288 kelvin, and the Earth sends it out into cold space, invisibly. All life, all weather and almost all engines are mills on this stream from the hot Sun to the cold night.', ramp: { T: [5772, 300] }, cam: { az: 5, el: 10, dist: 1 }, show: ['T', 'peak'], secs: 12, holds: r => +r.T < 310 },
      ] },
    ],
    yours: { text: 'Let the gas expand from different temperatures. How much does it cool down each time?', keys: ['T', 'x', 'iso'] },
    deep: `The share of heat that can at most become work depends on only two temperatures, counted from absolute zero:

$$\\eta_\\text{max} = 1 - \\frac{T_\\text{cold}}{T_\\text{hot}}$$

Steam of 600 degrees Celsius and a river of 20 degrees give some 66 percent at most. Real coal power stations reach up to about 45. The best plants with a gas turbine and a steam turbine behind it work at around 1,600 degrees and reach about 64 percent. A petrol engine in a car manages 25 to 40.

Why must there be a loss? Behind it is counting. In heat the atoms move about at random, and there are immensely many ways to do that. A wheel that turns is orderly motion, all atoms in step. To turn disorder completely into order would be like shuffled cards sorting themselves. If part of the heat goes to the cold side, more disorder arises there than vanishes on the hot side, and the books balance.

This is not a gap in our technology. It is the second law of thermodynamics, and nobody has ever found an exception. But waste heat need not be wasted: it can heat houses.

Muscles, by the way, are not heat engines. They turn chemical energy into motion directly.`,
    ask: { q: 'What raises the upper limit of a heat engine?', a: ['Better oil in the bearings', 'A larger difference between hot and cold', 'A larger engine'], right: 1, why: 'The upper limit depends only on the two temperatures. Hotter steam or colder cooling water raises it.' },
    src: ['carnot', 'phys2', 'iea', 'nrel', 'landsberg'],
    sums: [['a third of its heat', 'iea'], ['1824', 'carnot'], ['about 93 percent', (1 - (4 / 3) * (288 / 5772) + (1 / 3) * (288 / 5772) ** 4) * 100], ['about half of that', 'nrel'], ['about 288 kelvin', 288], ['600 degrees', 600], ['20 degrees', 20], ['some 66 percent', (1 - 293.15 / 873.15) * 100], ['about 45', 'iea'], ['around 1,600', 'iea'], ['about 64 percent', 'iea'], ['25 to', 'phys2'], ['to 40', 'phys2']],
    also: ['what-is-pressure', 'metal-feels-cold', 'past-looks-different', 'colour-of-heat'],
  },
] satisfies Connection[] as Connection[]
