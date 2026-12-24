import type { Topic } from './types'
export default [
  { id: 'orbits-are-ellipses', lab: 'gravity', title: 'Why orbits are ellipses', level: 1, line: 'A planet is always falling towards its star, and always missing.',
    set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 1, g: 1, vec: true, well: true, scheme: 'yoshida4', dt: 0.0005 },
    shots: [
      { title: 'A circle', say: 'A heavy star and a light planet. The planet was launched sideways at exactly the right speed, and gravity bends its path into a circle.', cam: { az: 20, el: 34, dist: 1.05, turn: 2 }, show: ['r', 'v'], holds: r => r.e < 0.01 },
      { title: 'Falling sideways', say: 'Nothing holds the planet up. The white arrow is the pull of the star, always inwards. The planet falls all the time, but it also moves sideways, so it keeps missing.', cam: { at: 'Body B', az: 40, el: 28, dist: 0.42, turn: 3 }, holds: r => Math.abs(r.r - 1) < 0.02 },
      { title: 'A little too slow', say: 'Now launch it at seven tenths of that speed. It drops inwards, picks up speed, swings past the star and climbs out again. The circle has become an ellipse.', set: { v: 0.7 }, reset: true, cam: { az: 0, el: 62, dist: 0.92, turn: 0.6 }, show: ['r', 'v', 'e'], chart: 'sep', holds: r => r.e > 0.45 && r.e < 0.56 },
      { title: 'Fast when close', say: 'Watch the speed as it rounds the star. It moves fastest where it is nearest and slowest where it is farthest. Kepler found this in 1609, long before anyone knew why.', cam: { at: 'Body A', az: -30, el: 22, dist: 0.5, turn: 2 }, show: ['r', 'v'], eq: '\\tfrac12\\,r^2\\,\\dot\\theta=\\text{constant}' },
      { title: 'Too fast to come back', say: 'Launch at 1.45 times the circular speed and the curve never closes. The eccentricity is {e:3}. Anything above one is a farewell.', set: { v: 1.45 }, reset: true, cam: { az: 25, el: 40, dist: 0.6, push: 1.3, turn: 1 }, speed: 0.4, show: ['e', 'T'], holds: r => r.e > 1 && r.a === 'unbound' },
    ],
    yours: { text: 'Find the lowest launch speed at which the planet still escapes. Theory says the square root of two, 1.414.', keys: ['v'], set: { v: 1.3 } },
    deep: `Newton showed in 1687 that one law, a pull that weakens with the square of the distance, gives exactly four kinds of path: a circle, an ellipse, a parabola and a hyperbola. They are the curves you get by slicing a cone.

Which one you get depends only on the energy. Per kilogram of planet it is

$$\\varepsilon=\\frac{v^2}{2}-\\frac{GM}{r}$$

If $\\varepsilon$ is negative the planet is bound and the path is an ellipse with half-width $a=-GM/2\\varepsilon$. If it is zero or positive, the planet leaves. That is why escape speed is $\\sqrt2$ times the circular speed at the same distance, whatever the planet weighs.

The second quantity that never changes is angular momentum. It keeps the path in one plane, and it is the reason for Kepler's equal areas: when $r$ shrinks, the angle must sweep faster.

Real orbits are nearly, but not exactly, ellipses. Other planets tug, stars are slightly flattened, and close to a heavy mass Newton's law itself needs Einstein's correction. Mercury's ellipse turns by 43 seconds of arc per century more than Newton allows, and that small number was the first evidence for general relativity.`,
    ask: { q: 'A planet on an ellipse passes its closest point to the star. What is true at that moment?', a: ['The pull of the star is weakest there', 'It is moving faster than anywhere else on its orbit', 'It is moving at exactly the speed for a circle', 'It has the least energy of the whole orbit'], right: 1, why: 'Angular momentum is conserved, so the smaller the distance, the greater the sideways speed. The total energy is the same everywhere on the orbit.' },
    src: [{ text: 'NASA Earth Observatory, Planetary motion: the history of an idea that launched the Scientific Revolution', url: 'https://science.nasa.gov/solar-system/planetary-motion/' }, { text: 'Will 2014, The confrontation between general relativity and experiment, Living Reviews in Relativity 17, 4 (Mercury’s perihelion)', url: 'https://doi.org/10.12942/lrr-2014-4' }], also: ['falling-round-earth', 'three-bodies'] },
  { id: 'three-bodies', lab: 'gravity', title: 'Three bodies and no formula', level: 2, line: 'Two stars dance for ever in a known pattern. With three, nobody can write down the answer.',
    set: { setup: 'orbit', third: false, m1: 1, m2: 0.3, m3: 0.4, d: 1.5, v: 0.85, tilt: 25, g: 1, scheme: 'yoshida4', dt: 0.0005, vec: true, well: true },
    shots: [
      { title: 'Two are easy', say: 'Two stars that pull on each other. Their paths close and repeat for ever. Newton solved this in 1687, and one short equation tells you where they will be in a million years.', cam: { az: 19, el: 34, dist: 1, turn: 2 }, show: ['e', 'T'], chart: 'sep' },
      { title: 'A perfect triangle', say: 'Now three equal stars at the corners of a triangle. Joseph-Louis Lagrange found in 1772 that this works too. They circle for ever and keep their distance. On paper.', set: { setup: 'lagrange', m1: 1, m2: 1, m3: 1 }, reset: true, cam: { az: 40, el: 50, dist: 1.1, turn: 2 }, show: ['r'], chart: 'sep', secs: 11 },
      { title: 'Nobody touched it', say: 'Watch what happens after some rounds. The computer calculates with sixteen digits. The error in the last of them has doubled and doubled, and now the triangle falls apart.', cam: { az: 70, el: 44, dist: 1.5, turn: 2 }, skip: 15, speed: 0.6, show: ['r', 'dE'], chart: 'sep', secs: 14 },
      { title: 'There is no formula', say: 'They swing round each other, change partners, and never repeat. In 1890 Henri Poincaré showed why no one had ever found the general formula: the smallest change at the start leads to a different future.', cam: { at: 'Body A', az: 100, el: 40, dist: 2, turn: 2 }, show: ['r'], chart: 'sep', secs: 14 },
      { title: 'A few happy exceptions', say: 'Some special arrangements do repeat. In this one, three equal stars chase each other along a figure of eight. It was found on a computer in 1993.', set: { setup: 'figure8', m1: 1, g: 1 }, reset: true, cam: { az: 0, el: 62, dist: 1, turn: 1 }, skip: 3, holds: r => Math.abs(r.dE) < 1e-6 },
      { title: 'So we compute', say: 'Everything else is done step by step: work out the pull, move a little, repeat. The laboratory does it thousands of times a second. This is how spacecraft are sent to other planets.', cam: { az: 30, el: 30, dist: 0.95, turn: 3 }, show: ['dE'], eq: '\\ddot{\\vec r}_i=\\sum_{j\\ne i}\\frac{Gm_j(\\vec r_j-\\vec r_i)}{|\\vec r_j-\\vec r_i|^3}' },
    ],
    yours: { text: 'Start the triangle again with one star very light. Lagrange’s triangle is steady if one star has more than about 96 percent of the mass.', keys: ['m2', 'm3', 'm1'], set: { setup: 'lagrange', m1: 1, m2: 0.01, m3: 0.001, d: 1.5 } },
    deep: `With two bodies there are enough quantities that never change, such as energy and angular momentum, to fix the path completely. With three there are too few. Poincaré proved this while competing for a prize offered by King Oscar II of Sweden. He first claimed that the system was stable, found his own error after the paper was printed, and paid for the reprint. The corrected version is where the study of chaos begins.

"No formula" needs care. Karl Sundman found a series in 1912 that solves the general case in principle. But it converges so slowly that you would have to add up more terms than there are atoms in the universe. It is of no use.

Is our own Solar System safe? Its planets are far apart and light, so they disturb each other only a little. Still, Jacques Laskar showed in 1989 that it is chaotic. An error of 15 metres in the place of the Earth grows to 150 million kilometres in 100 million years. In a small share of computed futures, about one percent, Mercury's path becomes so stretched that it hits Venus or the Sun within five billion years.

A step-by-step calculation makes a small error each time. The method used here is built so that the energy error does not pile up. The panel shows it. Try the simple Euler method and watch the orbit spiral outwards, which no real planet does.`,
    ask: { q: 'You compute the future of three stars twice, with starting places that differ by a millimetre. What do you expect?', a: ['The same result for ever', 'Two results that agree for a while and then have nothing in common', 'Two results that differ by a millimetre for ever', 'An error message'], right: 1, why: 'Small differences grow by equal factors in equal times. For a while they are invisible, and then they are everything.' },
    src: [{ text: 'Chenciner and Montgomery 2000, A remarkable periodic solution of the three-body problem in the case of equal masses, Annals of Mathematics 152, 881', url: 'https://doi.org/10.2307/2661357' }, { text: 'Laskar and Gastineau 2009, Existence of collisional trajectories of Mercury, Mars and Venus with the Earth, Nature 459, 817', url: 'https://doi.org/10.1038/nature08096' }], also: ['order-then-chaos', 'orbits-are-ellipses'] },
  { id: 'order-then-chaos', lab: 'pendulum', title: 'Order, then chaos', level: 2, line: 'The same start, the same laws, and in a few seconds a completely different end.',
    set: { kind: 'double', n: 1, eps: 0.0005, a1: 118, a2: 95, l1: 1, l2: 1, m2: 1, g: 9.81 },
    shots: [
      { title: 'A pendulum on a pendulum', say: 'Hang one pendulum from another. There is nothing random in it. Two weights, two rods, gravity. And yet you cannot guess what it will do next.', reset: true, cam: { az: 32, el: 11, dist: 1, turn: 2 }, show: ['E'] },
      { title: 'One hundred and sixty twins', say: 'Now 160 of them, all started together. Each differs from the next by half of a thousandth of a degree. You see only one, because they move as one.', set: { n: 160 }, reset: true, cam: { az: 10, el: 14, dist: 0.95, turn: 3 }, speed: 0.4, show: ['sep'], secs: 11, holds: r => r.sep < 0.4 },
      { title: 'The ribbon tears', say: 'Then the row begins to twist, and within a second or two it is in shreds. Every one obeys the same law. The tiny difference has been multiplied again and again.', cam: { az: -20, el: 10, dist: 0.85, turn: 3 }, show: ['sep'], chart: 'sep', skip: 1.5, secs: 13, holds: r => r.sep > 0.3 },
      { title: 'Not always', say: 'Start low, and all stay together, though they differ forty times as much. The same machine can be as regular as a clock or perfectly wild. It depends on how much energy it has.', set: { a1: 12, a2: 12, eps: 0.02 }, reset: true, cam: { az: 20, el: 6, dist: 0.8, turn: 2 }, skip: 6, show: ['sep', 'E'], chart: 'sep', holds: r => r.sep < 0.3 },
    ],
    yours: { text: 'Find the starting angle at which the row begins to tear within twenty seconds.', keys: ['a1', 'a2', 'eps'], set: { a1: 60, a2: 60, eps: 0.0005 } },
    deep: `Chaos has a precise meaning. Two starts that differ by $\\delta_0$ move apart, on average, like

$$\\delta(t)=\\delta_0\\,e^{\\lambda t}$$

The number $\\lambda$ is the Lyapunov exponent. For this pendulum at high energy it is about one per second, so an error doubles in roughly half a second. Knowing the start ten times better buys you about two seconds of extra forecast. It is a hard limit, not a matter of better computers.

That is why weather forecasts end after about two weeks. The air has the same property, with errors in the largest patterns doubling in a couple of days.

Chaos is not the same as chance. Start this model twice with exactly the same numbers, and it does exactly the same thing. It is the world, where numbers are never exactly the same, that makes chaotic things unpredictable.

It is also not disorder everywhere. At low energy the double pendulum swings in two simple patterns, both weights together or against each other, and every small motion is a mix of these two. Between calm and wild lies a region where both occur side by side, depending on the exact start.

The laboratory solves the equations with a method of fourth order and steps of one millisecond. After some time its own rounding errors grow as well. The picture remains typical, but it is then no longer the exact future of that start. The panel shows how well the energy is kept.`,
    ask: { q: 'You measure the start of a chaotic pendulum a million times more precisely. How much longer can you predict it?', a: ['A million times longer', 'For ever', 'Some seconds longer', 'Not at all longer'], right: 2, why: 'If errors double every half second, a million (about twenty doublings) is used up in ten seconds.' },
    src: [{ text: 'Shinbrot, Grebogi, Wisdom and Yorke 1992, Chaos in a double pendulum, American Journal of Physics 60, 491', url: 'https://doi.org/10.1119/1.16860' }, { text: 'Strogatz, Nonlinear Dynamics and Chaos, 2nd edition, Westview Press' }], also: ['three-bodies', 'butterfly'] },
  { id: 'pendulum-keeps-time', lab: 'pendulum', title: 'Does a pendulum keep time?', level: 1, line: 'Galileo thought that every swing takes equally long. He was almost right.',
    set: { kind: 'simple', n: 1, eps: 0.5, a1: 6, l1: 1, g: 9.81 },
    shots: [
      { title: 'A quiet swing', say: 'A weight on a rod one metre long. A full swing there and back takes {T:3} seconds. How heavy the weight is makes no difference at all.', reset: true, cam: { az: 20, el: 8, dist: 0.9, turn: 2 }, show: ['T', 'T0'], eq: 'T_0=2\\pi\\sqrt{\\frac{l}{g}}', holds: r => Math.abs(r.T - 2.0075) < 0.01 },
      { title: 'Swing wider', say: 'Now it starts at 90 degrees. It has much farther to go, but it is also faster. The two almost cancel, yet not quite: one swing now takes {T:3} seconds.', set: { a1: 90 }, reset: true, cam: { az: 30, el: 10, dist: 1, turn: 2 }, show: ['T', 'ratio'], chart: 'per', holds: r => Math.abs(r.ratio - 1.18) < 0.01 },
      { title: 'Nearly upside down', say: 'At 170 degrees it hangs at the top, as if it could not decide. It needs {ratio:3} times as long as the quiet swing. Start it exactly upright, and in theory it would never fall.', set: { a1: 170 }, reset: true, cam: { az: 10, el: 6, dist: 1, turn: 2 }, show: ['T', 'ratio'], chart: 'per', holds: r => r.ratio > 2.3 },
      { title: 'Two hundred at once', say: 'Here are two hundred pendulums, each started a little higher than the one before. At first they swing together. Then the wide ones fall behind, and a wave runs along the row.', set: { a1: 20, n: 200, eps: 0.6 }, reset: true, cam: { az: 55, el: 14, dist: 0.95, turn: 1.5 }, skip: 4, speed: 0.8, secs: 14 },
      { title: 'Why clocks swing little', say: 'So a good clock keeps its swing small. At three degrees the error is fifteen seconds a day, and it hardly changes as long as the swing stays the same.', set: { n: 1, a1: 3 }, reset: true, cam: { az: 20, el: 6, dist: 0.8, turn: 2 }, show: ['T', 'ratio'], chart: 'per', holds: r => r.ratio < 1.0003 },
    ],
    yours: { text: 'Take the pendulum to the Moon, where gravity is 1.62. How long must it be to swing once in two seconds?', keys: ['g', 'l1', 'a1'], set: { g: 1.62, a1: 10, n: 1 } },
    deep: `The force that pulls the weight back is proportional to the sine of the angle. For small angles the sine is almost equal to the angle itself, and then the time does not depend on the size of the swing. For larger ones the pull is weaker than that, and the swing takes longer:

$$T=T_0\\left(1+\\tfrac1{16}\\theta^2+\\tfrac{11}{3072}\\theta^4+\\dots\\right)$$

with the angle in radians. The exact answer is an elliptic integral, which the laboratory evaluates.

Christiaan Huygens built the first pendulum clock in 1656, and clocks became a hundred times better at a stroke, from a quarter of an hour a day to some ten seconds. He also found a curve, the cycloid, along which every swing would take exactly the same time.

Because $T$ depends on $g$, a pendulum is a gravity meter. In 1672 Jean Richer took a clock from Paris to Cayenne, near the equator. It lost two and a half minutes a day. This was the first sign that gravity is weaker there and that the Earth bulges.

In 1851 Léon Foucault hung a weight on a 67-metre wire in the Panthéon in Paris. Its swing slowly turned over the hours. In truth it was the floor that turned, along with the Earth.

The model has no friction. A real pendulum loses a little with each swing, and a clock gives it back with a tiny push.`,
    ask: { q: 'You want a pendulum to swing half as fast, taking twice as long for each swing. What do you do?', a: ['Make it twice as heavy', 'Make it twice as long', 'Make it four times as long', 'Push it half as hard'], right: 2, why: 'The time grows with the square root of the length. To double the time, the length must be four times as large.' },
    src: [{ text: 'Baker and Blackburn, The Pendulum: A Case Study in Physics, Oxford University Press' }, { text: 'NIST Digital Library of Mathematical Functions, section 22.19: the pendulum', url: 'https://dlmf.nist.gov/22.19' }], also: ['order-then-chaos', 'string-sounds'] },
  { id: 'air-and-the-ball', lab: 'projectile', title: 'What the air takes from a ball', level: 1, line: 'Without air, a home run would leave the stadium and land in the next street.',
    set: { ball: 'baseball', v: 45, a: 40, h: 1, world: 'earth', drag: false, wind: 0, keep: true },
    shots: [
      { title: 'The perfect curve', say: 'A baseball leaves the bat at 45 metres per second. Without air it follows a parabola, the same on the way up as on the way down, and lands {R:3} metres away.', reset: true, cam: { az: -12, el: 12, dist: 1.1, turn: 1.5 }, show: ['R', 'ap'], play: true, holds: r => Math.abs(r.R - r.R0) < 1 },
      { title: 'And in real air', say: 'Now with air. It lands at {R:3} metres. The air has taken almost half of the distance and {loss} of the energy. Notice that it falls more steeply than it rose.', set: { drag: true }, reset: true, cam: { az: -25, el: 10, dist: 1, turn: 1.5 }, show: ['R', 'R0', 'loss'], chart: 'v', holds: r => r.R < 0.62 * r.R0 },
      { title: 'Light and fast', say: 'A table tennis ball weighs less than three grams. Smash it at 60 metres per second, and it is out of breath after a few metres. Light things lose to the air.', set: { ball: 'table', v: 60, a: 20 }, reset: true, cam: { az: -20, el: 10, dist: 0.8, turn: 2 }, show: ['R', 'R0', 'loss'], chart: 'v', holds: r => r.R < 0.15 * r.R0 },
      { title: 'The best angle', say: 'In school the best angle is 45 degrees. With air, it is lower. For a hard-hit baseball it is about {best:2} degrees, because time in the air costs speed.', set: { ball: 'baseball', v: 45, a: 40 }, reset: true, cam: { az: -10, el: 16, dist: 1, turn: 1.5 }, show: ['best'], chart: 'ang', holds: r => r.best < 43 },
      { title: 'Golf on the Moon', say: 'On the Moon there is no air and little weight. A gentle golf stroke of 30 metres per second carries {R:3} metres. In 1971 Alan Shepard tried it, with one hand and in a stiff suit.', set: { ball: 'golf', v: 30, a: 40, h: 0, world: 'moon' }, reset: true, cam: { az: -15, el: 12, dist: 1, turn: 1.5 }, show: ['R', 'tf', 'ap'], holds: r => r.R > 500 },
    ],
    yours: { text: 'Throw the same ball on Titan, where the air is four times as dense and gravity is weak. Which of the two wins?', keys: ['world', 'ball', 'a'], set: { world: 'titan', ball: 'baseball', v: 40 } },
    deep: `At such speeds the force of the air grows with the square of the speed:

$$F=\\tfrac12\\,\\rho\\,C_d\\,A\\,v^2$$

What matters is this force divided by the mass. A ball of double width has four times the area but eight times the mass, so large, heavy things are slowed less. Drop a cannonball and a feather, and the air decides. Drop them on the Moon, as David Scott did with a hammer and a falcon feather in 1971, and they land together.

Every falling thing in air ends at a steady speed, where drag equals weight. For a baseball it is about 40 metres per second, for a table tennis ball 9, for a person falling flat about 55.

Two effects are left out here. A spinning ball drags air around with it and is pushed sideways. This Magnus force makes curveballs and long golf drives. And the drag coefficient itself drops suddenly when the thin layer around the ball becomes turbulent. The dimples of a golf ball bring this about on purpose, and a good drive goes about twice as far as it would with a smooth ball.

Galileo described the parabola in 1638. Gunners knew that their cannonballs came down more steeply. It took ballistics of the eighteenth century, with Benjamin Robins and Leonhard Euler, to put the air into the equations.`,
    ask: { q: 'Two balls have the same size and speed, but one is lead and one is foam. Which flies farther in air, and why?', a: ['Foam, because it is lighter', 'Lead, because the same drag slows a larger mass less', 'Both the same, as Galileo showed', 'Lead, because the air pushes it less'], right: 1, why: 'At equal size and speed the force is the same. But force divided by mass gives the slowing, and lead has far more mass.' },
    src: [{ text: 'Adair, The Physics of Baseball, 3rd edition, Harper Perennial' }, { text: 'NASA Glenn Research Center, Drag of a sphere', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/' }], also: ['falling-round-earth', 'how-a-wing-lifts'] },
  { id: 'crash-cannot-change', lab: 'collisions', title: 'What a crash cannot change', level: 1, line: 'Speed, shape and energy may go. One quantity survives every impact.',
    set: { mode: 'two', m1: 1, m2: 1, v1: 2, v2: 0, b: 0, e: 1, cm: false },
    shots: [
      { title: 'A perfect swap', say: 'A moving ball hits an equal ball at rest, dead centre. The first stops. The second leaves with the full speed. They have simply traded.', reset: true, cam: { az: 6, el: 40, dist: 1, turn: 2 }, show: ['v1', 'v2', 'P'], play: true, speed: 0.25, holds: r => r.hits >= 1 && r.v1 < 0.01 && Math.abs(r.v2 - 2) < 0.01 },
      { title: 'Make them clay', say: 'Now they are clay and stick together. {lost:2} percent of the energy of motion has gone into bending and heat. But look at the momentum: it has not changed by the smallest amount.', set: { e: 0, v2: -1 }, reset: true, cam: { az: 20, el: 34, dist: 0.9, turn: 2 }, show: ['P', 'lost', 'dP'], chart: 'p', speed: 0.25, holds: r => r.lost > 85 && Math.abs(r.dP) < 1e-6 },
      { title: 'A glancing hit', say: 'Hit an equal ball off centre, without loss, and the two always part at a right angle. Every billiard player knows it by feel. The angle here is {ang:3} degrees.', set: { e: 1, v2: 0, b: 0.45 }, reset: true, cam: { az: 0, el: 62, dist: 1, turn: 1 }, show: ['ang', 'P'], speed: 0.25, holds: r => Math.abs(r.ang - 90) < 1.5 },
      { title: 'Fifteen at a time', say: 'A break at billiards. Dozens of hits in a moment, and nobody could follow them all. Yet the sum of all momenta, taken with direction, stays what it was, until the first ball hits a cushion and the table takes a share.', set: { mode: 'rack', v1: 5, b: 0.03, e: 0.96 }, reset: true, cam: { az: 10, el: 50, dist: 1.05, turn: 2 }, show: ['hits', 'P'], chart: 'k', speed: 0.3, holds: r => r.hits > 10 },
      { title: 'Two in, two out', say: 'Newton’s cradle. Lift two balls, and two fly off on the other side, never one with double speed. Momentum alone would allow that. Energy forbids it.', set: { mode: 'cradle', lift: 2, e: 1 }, reset: true, cam: { az: 14, el: 12, dist: 0.9, turn: 2 }, show: ['P', 'K'] },
    ],
    yours: { text: 'Let a light ball hit a heavy one. At what ratio of masses does the light one bounce back with half its speed?', keys: ['m1', 'm2', 'e'], set: { mode: 'two', m1: 1, m2: 1.5, v1: 2, v2: 0, b: 0, e: 1 } },
    deep: `Momentum is mass times velocity, and velocity has a direction. While two bodies touch, each pushes on the other equally hard and for equally long, in opposite directions. So whatever one gains, the other loses:

$$m_1\\vec v_1+m_2\\vec v_2=\\text{constant}$$

This holds for clay, for steel, for exploding shells and for colliding protons. In 1918 Emmy Noether showed where it comes from: the laws of physics are the same here as over there. Every symmetry of that kind brings a quantity that cannot change.

Energy cannot change either, but energy of motion can turn into heat, sound and bent metal. How much is lost is described by the bounciness $e$, the ratio of the speeds of parting and of meeting. A steel ball on steel has about 0.9, a basketball 0.8, clay 0.

The right angle follows from both laws together. For equal masses, $\\vec v=\\vec v_1'+\\vec v_2'$ and $v^2=v_1'^2+v_2'^2$. That is Pythagoras' theorem, so the two paths form a right angle.

Car makers use the first law. In a crash the change of momentum is given. What engineers can choose is the time it takes. A crumple zone and an airbag stretch it from a few milliseconds to a hundred, and the force falls in proportion.

This model treats the balls as smooth and without spin. On a real table spin and friction bend the paths.`,
    ask: { q: 'You stand on ice with a heavy ball and throw it forwards. What happens to you?', a: ['Nothing', 'You slide backwards', 'You slide forwards', 'You spin'], right: 1, why: 'The sum was zero before the throw and must stay zero. The ball takes momentum forwards, so you get the same amount backwards. Rockets work this way.' },
    src: [{ text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume I, chapter 10: Conservation of momentum', url: 'https://www.feynmanlectures.caltech.edu/I_10.html' }], also: ['what-is-pressure', 'top-stays-up'] },
  { id: 'top-stays-up', lab: 'spin', title: 'Why a spinning top stays up', level: 2, line: 'Gravity pulls it down. It moves sideways instead.',
    set: { body: 'top', spin: 0, kick: 0, tilt: 25, L: true },
    shots: [
      { title: 'Without spin', say: 'A top that does not spin does what everything does: it falls over. Its weight pulls at its middle, the ground pushes at its tip, and together they tip it.', reset: true, cam: { az: 27, el: 14, dist: 1, turn: 2 }, show: ['tilt', 'state'], speed: 0.4, secs: 9 },
      { title: 'Now spin it', say: 'The same top at 25 turns a second. The same weight, the same tilt. It does not fall. Its axis walks slowly round in a circle.', set: { spin: 25 }, reset: true, cam: { az: 40, el: 18, dist: 0.95, turn: 1.5 }, show: ['spin', 'tilt', 'prec'], holds: r => Math.abs(r.tilt - 25) < 8 },
      { title: 'Where the push goes', say: 'The yellow arrow is its spin. The weight does not pull this arrow down. It twists, and the twist points sideways. So the arrow moves sideways, always, and never gets lower.', cam: { az: 0, el: 34, dist: 0.8, turn: 2 }, tags: [['Its spin', 'Angular momentum'], ['The twist', 'Twist of the weight']], eq: '\\vec\\tau=\\frac{d\\vec L}{dt}', secs: 14 },
      { title: 'Slower spin, faster walk', say: 'Now the same top with less spin. The same twist swings it round faster. A real top loses spin by friction, so it reels in ever wider circles before it drops.', set: { spin: 16 }, reset: true, cam: { az: 60, el: 20, dist: 0.95, turn: 1.5 }, show: ['spin', 'prec', 'pred'], chart: 'tilt' },
      { title: 'A wheel in the air', say: 'The most surprising version. A spinning wheel, held by a cord at one end of its axle. It ought to drop. It circles, with its axle in the air.', set: { body: 'wheel', spin: 6, tilt: 90 }, reset: true, cam: { az: 27, el: 16, dist: 1, turn: 2 }, show: ['prec', 'tilt'] },
    ],
    yours: { text: 'Find the lowest spin at which the top still stays up for ten seconds.', keys: ['spin', 'tilt'], set: { body: 'top', spin: 9, tilt: 20 } },
    deep: `Spin is described by an arrow along the axis, the angular momentum $\\vec L$. A force that tries to tip the body supplies a torque $\\vec\\tau$, and the rule is that the arrow changes in the direction of the torque. For a top the torque is horizontal and at a right angle to the axis. So the tip of the arrow moves horizontally, round and round.

For a fast top the rate is

$$\\Omega=\\frac{m\\,g\\,r}{I\\,\\omega}$$

The heavier the head and the farther from the tip, the faster it circles. The faster it spins, the slower. The laboratory shows this prediction next to what the full equations give.

A real top also nods up and down a little. When you let go of it, it does fall a tiny bit at first. That motion is what starts the circling. The film starts with the top already circling, so you do not see this here.

A real top slowly loses its spin by friction, and a rounded tip lets it climb upright for a while. This model has a sharp tip and no friction.

The Earth is a top as well. Sun and Moon pull at its bulge and try to set its axis upright. Instead, the axis draws a circle in 26 000 years. In 12 000 years the Pole Star will not be Polaris but the region near Vega. Hipparchus noticed this shift around 130 BC, by comparing his star list with one 150 years older.

The compasses of ships and planes used to be spinning wheels that keep their direction. Today many use light instead, sent both ways round a ring of mirrors or a coil of glass fibre.`,
    ask: { q: 'You double the spin of a fast top. How does its slow circling change?', a: ['It becomes twice as fast', 'It takes twice as long for each circle', 'It stops', 'It turns the other way'], right: 1, why: 'The arrow of angular momentum is twice as long, but the twist of the weight is unchanged. So the arrow needs twice the time to go round.' },
    src: [{ text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume I, chapter 20: Rotation in space', url: 'https://www.feynmanlectures.caltech.edu/I_20.html' }, { text: 'Goldstein, Poole and Safko, Classical Mechanics, 3rd edition, chapter 5' }], also: ['wingnut-flips', 'why-seasons'] },
  { id: 'wingnut-flips', lab: 'spin', title: 'The wingnut that flips in space', level: 2, line: 'In 1985 a cosmonaut watched a spinning nut turn over by itself, again and again.',
    set: { body: 'handle', axis: 'long', spin: 2, kick: 1, L: true },
    shots: [
      { title: 'Steady', say: 'A T-shaped handle floats in space, with nothing touching it. Here it spins about the easiest axis. It turns and turns, and nothing else happens.', reset: true, cam: { az: 27, el: 17, dist: 1, turn: 2 }, show: ['spin', 'flips'], skip: 1, holds: r => r.flips === 0 },
      { title: 'Also steady', say: 'Now about the axis for which it is hardest to turn. This is steady too. Give it a small push, and it wobbles a little and carries on.', set: { axis: 'short' }, reset: true, cam: { az: 50, el: 20, dist: 0.95, turn: 2 }, skip: 1, show: ['flips'], holds: r => r.flips === 0 },
      { title: 'And the one in between', say: 'Now the third axis, the middle one. It spins quietly for a while, and then it turns head over heels. And back. And again. Nobody touches it.', set: { axis: 'mid' }, reset: true, cam: { az: 27, el: 17, dist: 0.95, turn: 1 }, show: ['flips'], chart: 'flip', secs: 15, holds: r => r.flips >= 1 },
      { title: 'What does not flip', say: 'The arrow of its total spin never moves. It cannot, because nothing pushes from outside. The body turns over around an arrow that stands still.', cam: { az: 70, el: 12, dist: 0.8, turn: 3 }, tags: [['It stands still', 'Angular momentum']], show: ['dE'] },
      { title: 'Try it with a book', say: 'Put a rubber band round a book and throw it up, spinning about its middle side. It always comes down with a half twist. The other two axes are easy.', set: { body: 'book', axis: 'mid', spin: 1.5, kick: 2 }, reset: true, cam: { az: 20, el: 20, dist: 1, turn: 2 }, chart: 'flip', show: ['flips'] },
    ],
    yours: { text: 'Make the first push smaller and smaller. Does the flip ever stay away?', keys: ['kick', 'axis', 'spin'], set: { body: 'handle', axis: 'mid', kick: 0.1 } },
    deep: `Every rigid body has three natural axes with three moments of inertia, $I_1<I_2<I_3$. Leonhard Euler wrote down in 1758 how the turning about them is linked:

$$I_1\\dot\\omega_1=(I_2-I_3)\\,\\omega_2\\,\\omega_3$$

and two more like it. Suppose the body turns almost entirely about axis 2, with small errors in 1 and 3. The equations then say that the errors feed each other and grow exponentially. For axes 1 and 3 one sign is reversed, and the errors only swing to and fro.

You can picture it. Energy and angular momentum both stay fixed. Each confines the motion to a surface, and the body moves along the line where the two surfaces cut. Around the easy and the hard axis this line is a small loop. At the middle axis it runs all the way to the opposite side.

The flips come at regular intervals. The smaller the first error, the longer the wait. But the wait grows only slowly, with the logarithm of the error, and in practice there is always an error.

Vladimir Dzhanibekov noticed it aboard the Salyut 7 station, when a wingnut flew off a bolt. The effect had been known since the nineteenth century. Louis Poinsot described its geometry in 1834.

People have asked whether the Earth could turn over like this. It cannot. It spins about its axis of greatest inertia, which is the most stable of all, since it bulges at the equator.`,
    ask: { q: 'A satellite is to be kept steady by spinning. About which axis should it turn, if fuel sloshes inside and costs energy?', a: ['The one with the smallest inertia', 'The middle one', 'The one with the largest inertia', 'Any of them'], right: 2, why: 'With loss of energy only the largest inertia is stable in the long run. The first American satellite, long and thin, spun about its smallest axis in 1958 and soon tumbled.' },
    src: [{ text: 'Ashbaugh, Chicone and Cushman 1991, The twisting tennis racket, Journal of Dynamics and Differential Equations 3, 67', url: 'https://doi.org/10.1007/BF01049489' }, { text: 'Goldstein, Poole and Safko, Classical Mechanics, 3rd edition, chapter 5' }], also: ['top-stays-up', 'crash-cannot-change'] },
  { id: 'read-electric-field', lab: 'charges', title: 'How to read an electric field', level: 1, line: 'Michael Faraday drew lines around charges. We have never stopped.',
    set: { set: 'single', q: 1, lines: 26, surf: true, flow: true, test: false, damp: 0.4 },
    shots: [
      { title: 'One charge', say: 'A single charge fills the space around it. The lines show which way a small positive charge would be pushed, everywhere, even where there is none.', reset: true, cam: { az: 19, el: 30, dist: 1, turn: 3 }, show: ['net'] },
      { title: 'Close together means strong', say: 'Here is how to read it. Where the lines are close together, the push is strong. Where they spread out, it is weak. Twice as far away it is only a quarter.', cam: { az: 30, el: 40, dist: 0.55, turn: 3 }, eq: 'E=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}' },
      { title: 'A pair', say: 'Plus and minus. Each line starts at the positive charge and ends at the negative one. None begins or ends in empty space, and no two ever cross.', set: { set: 'dipole' }, reset: true, cam: { az: 10, el: 40, dist: 0.95, turn: 2 }, show: ['E', 'net'], chart: 'v', holds: r => Math.abs(r.net) < 1e-9 },
      { title: 'Two of a kind', say: 'Two positive charges. The lines avoid each other, and exactly in the middle there is a point where nothing pushes at all.', set: { set: 'like' }, reset: true, cam: { az: -10, el: 44, dist: 0.95, turn: 2 }, show: ['E'], chart: 'v', holds: r => r.E < 0.01 },
      { title: 'Two plates', say: 'Rows of charges facing each other. Between them the field is even and straight. Such pairs store the energy for a camera flash and hold each bit of memory in your phone.', set: { set: 'plates', lines: 14 }, reset: true, cam: { az: 14, el: 34, dist: 0.95, turn: 2 }, show: ['E', 'U'], chart: 'v' },
    ],
    yours: { text: 'Release the test charge near a dipole and let it run without friction. Does it follow the lines?', keys: ['set', 'test', 'damp'], set: { set: 'dipole', test: true, damp: 0 } },
    deep: `Charles-Augustin de Coulomb measured the law in 1785 with a fine thread that twisted. The force between two charges falls with the square of the distance, just like gravity. The difference is the strength. Between the proton and the electron of a hydrogen atom the electric force is $2\\times10^{39}$ times the gravitational one. We notice so little of it because plus and minus almost always balance.

The coloured surface shows the potential, the energy per unit of charge. It is a landscape: positive charges make hills, negative ones valleys. The field points downhill, and its strength is the slope,

$$\\vec E=-\\nabla V$$

A test charge is pushed along the field, but it does not run along the lines. It has inertia and flies wide in every bend, like a car that is too fast. Only with strong friction does it follow them.

Gauss's law sums up the rule of lines: the number that leave a closed surface depends only on the charge inside. In metal, charges are also free to move, and they move until no field is left. So the inside of a metal box is free of field, whatever happens outside. That is why you are safe in a car during a thunderstorm.

Lines are a way of drawing, not things. Their number is chosen by the artist. And in a flat drawing, the spacing of lines cannot show the strength exactly, because the real field spreads in three dimensions.

James Clerk Maxwell turned Faraday's pictures into equations in the 1860s, and out of them came light.`,
    ask: { q: 'Why can two field lines never cross?', a: ['Because they repel each other', 'Because at the crossing the push would have two directions at once', 'Because they carry the same charge', 'They can, if the field is strong'], right: 1, why: 'At each point the forces of all charges add up to one total with one direction. The line follows that direction.' },
    src: [{ text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume II, chapter 4: Electrostatics', url: 'https://www.feynmanlectures.caltech.edu/II_04.html' }, { text: 'Purcell and Morin, Electricity and Magnetism, 3rd edition, Cambridge University Press' }], also: ['radiation-belts', 'why-salt-is-square'] },
  { id: 'radiation-belts', lab: 'magnet', title: 'Earth’s radiation belts', level: 2, line: 'The Earth’s magnetic field keeps fast particles in a trap for years.',
    set: { part: 'proton', E: 30, L: 3, pitch: 42, n: 1, exag: 6, lines: true },
    shots: [
      { title: 'An invisible cage', say: 'The Earth is a magnet. Its field lines leave in the south, arch through space and return in the north. They look empty. They are not.', reset: true, cam: { az: 22, el: 16, dist: 1.05, turn: 3 }, show: ['v'], skip: 1 },
      { title: 'Round and round', say: 'This is one proton with {v:2} percent of the speed of light. The field cannot stop it. It can only bend its path, so the proton winds round a line like a vine.', cam: { az: 50, el: 10, dist: 0.7, turn: 3 }, show: ['rg', 'v'], skip: 2, eq: '\\vec F=q\\,\\vec v\\times\\vec B', holds: r => r.v > 20 && r.v < 30 && Math.abs(r.dv) < 1e-9 },
      { title: 'A mirror of field', say: 'Towards the pole the lines crowd together. The circles get tighter, the forward motion slower, and at last it turns back. It bounces from north to south and back about once a second.', cam: { az: 80, el: 4, dist: 0.65, turn: 2 }, show: ['mir', 'alt'], chart: 'lat', skip: 3, holds: r => r.mir > 10 && r.mir < 60 },
      { title: 'And drifting round', say: 'While it bounces it also drifts round the Earth, protons to the west, electrons to the east. So a whole belt fills up. James Van Allen’s instruments found it in 1958, on the first American satellite.', set: { n: 12 }, reset: true, cam: { az: 22, el: 58, dist: 1.05, turn: 3 }, skip: 10, show: ['dead'], secs: 14 },
      { title: 'Some are lost', say: 'A particle that flies too straight along its line is not turned back in time. It dives into the air and is gone. These twelve all start too straight. Lost so far: {dead}.', set: { L: 3, pitch: 5, exag: 1 }, reset: true, cam: { az: 10, el: 20, dist: 0.8, turn: 2 }, speed: 0.22, show: ['loss', 'dead'], holds: r => !/^0/.test(String(r.dead)) },
    ],
    yours: { text: 'Switch to electrons. Which way do they drift, and how large are their circles?', keys: ['part', 'E', 'L', 'pitch'], set: { part: 'electron', E: 2, pitch: 60, exag: 40 } },
    deep: `A magnetic field pushes a moving charge at a right angle to its motion. Such a force changes the direction but never the speed. The result is a circle with the radius

$$r=\\frac{p}{qB}$$

For a proton of 30 million electronvolts at three Earth radii this is several hundred kilometres. In the drawing the circles are enlarged so that you can see them, and the panel gives the true value.

The mirror works because one quantity stays almost constant while the particle moves into a stronger field: $\\sin^2\\alpha/B$, where $\\alpha$ is the angle between path and line. When $\\alpha$ reaches 90 degrees there is no forward motion left. Particles that start with less than a certain angle reach the air first. This is the loss cone.

There are two belts. The inner one, up to about two or three Earth radii, holds protons, many of them made when cosmic rays strike the air. The outer one holds electrons and changes from day to day with the solar wind.

The belts matter to engineers. Satellites are built to withstand them, and the Apollo crews crossed them quickly near the edge, within hours.

The northern lights are related but different. They are made mostly by slower electrons, which are accelerated further out and hit the air at 100 to 300 kilometres.

The model uses a simple bar-magnet field. The real field is pressed flat by the solar wind on the day side and drawn into a long tail on the night side.`,
    ask: { q: 'Can a magnetic field that does not change make a charged particle faster?', a: ['Yes, that is how the belts get their energy', 'No, it can only change its direction', 'Yes, but only for electrons', 'Only near the poles'], right: 1, why: 'The force always stands at a right angle to the motion and does no work. The particles got their energy elsewhere.' },
    src: [{ text: 'Van Allen, Ludwig, Ray and McIlwain 1958, Observation of high intensity radiation by satellites 1958 Alpha and Gamma, Jet Propulsion 28, 588', url: 'https://doi.org/10.2514/8.7396' }, { text: 'NASA, Van Allen Probes', url: 'https://science.nasa.gov/mission/van-allen-probes/' }], also: ['read-electric-field', 'inside-the-earth'] },
  { id: 'light-two-slits', lab: 'waves', title: 'One light, two slits', level: 1, line: 'Add light to light, and in some places you get darkness.',
    set: { scene: 'single', lambda: 14, w: 12, d: 46, src: 'plane', n: 1.5, show: 'field', relief: 0.35 },
    shots: [
      { title: 'One opening', say: 'Waves of light come from the left and meet a wall with one narrow opening. Behind it they do not go straight on. They spread out, like water behind a harbour gate.', reset: true, skip: 4, cam: { az: -19, el: 42, dist: 1, turn: 1.5 }, show: ['lam'] },
      { title: 'Two openings', say: 'Now two openings. Two sets of waves spread and run through each other. Along some directions crest meets crest. Along others crest meets trough, and nothing is left.', set: { scene: 'double' }, reset: true, skip: 4, cam: { az: 0, el: 58, dist: 0.9, turn: 1 }, show: ['th'] },
      { title: 'Stripes', say: 'On the far side this gives stripes, bright and dark. Not two bright patches, as you would get with bullets. In the years after 1801 Thomas Young used this to argue that light is a wave.', set: { show: 'mean' }, cam: { az: 20, el: 46, dist: 0.85, turn: 1.5 }, skip: 6, show: ['dy', 'th'], chart: 'screen', secs: 13, holds: r => r.ste > 100 },
      { title: 'A ruler for light', say: 'Move the openings closer together, and the stripes spread apart. From the distance of the stripes you can calculate the length of the wave: for visible light less than a thousandth of a millimetre.', set: { d: 30, show: 'field' }, reset: true, skip: 5, cam: { az: 0, el: 60, dist: 0.95, turn: 1 }, show: ['th', 'dy'], eq: 'd\\,\\sin\\theta=\\lambda', holds: r => r.th > 25 },
      { title: 'Colours without paint', say: 'The same thing paints soap bubbles, oil on a puddle and the wings of a morpho butterfly. Light from two surfaces adds up for one colour and cancels for another.', cam: { az: -30, el: 30, dist: 0.7, turn: 2 }, secs: 12 },
    ],
    yours: { text: 'Change the wavelength and predict the first bright angle before you read it.', keys: ['lambda', 'd', 'w'], set: { lambda: 20, d: 46 } },
    deep: `Two waves that meet simply add. At a point $P$ behind the wall, light from one opening has travelled a little farther than light from the other. If the difference is a whole number of waves, they strengthen each other. If it is a half, they cancel. For distant points

$$d\\,\\sin\\theta_m=m\\,\\lambda$$

Energy does not vanish in the dark stripes. It is moved into the bright ones, which are four times as bright as with one opening alone, not twice.

The width of each opening matters too. It gives its own, wider pattern that lies over the fine stripes. If an opening is much wider than a wave, light goes almost straight through, and that is why we do not see it bend around door frames. Sound, with waves of a metre, does so all the time.

The laboratory solves Maxwell's equations on a grid, for a flat world of two dimensions. Lengths are given in cells of the grid. Take one cell as 40 nanometres, and 14 cells become 560 nanometres, which is green light.

Interference is used wherever lengths must be measured precisely. The LIGO detectors compare two beams along arms of four kilometres and notice when the length changes by a thousandth of the width of a proton. That is how gravitational waves were first caught in 2015.

The story does not end here. In the film about the electron the same stripes appear one particle at a time.`,
    ask: { q: 'You cover one of the two openings. What happens at a place that was dark before?', a: ['It stays dark', 'It becomes brighter', 'It becomes darker still', 'It changes colour'], right: 1, why: 'It was dark because the two waves cancelled there. Take one away and the other is left. Less light in, more light there.' },
    src: [{ text: 'Young 1804, The Bakerian lecture: experiments and calculations relative to physical optics, Philosophical Transactions 94, 1', url: 'https://doi.org/10.1098/rstl.1804.0001' }, { text: 'Hecht, Optics, 5th edition, Pearson' }], also: ['one-electron-two-slits', 'lens-gathers-light'] },
  { id: 'lens-gathers-light', lab: 'waves', title: 'How a lens gathers light', level: 1, line: 'It does not attract light. It makes the middle wait.',
    set: { scene: 'prism', lambda: 14, src: 'plane', n: 1.6, show: 'field', relief: 0.3, w: 12, d: 46 },
    shots: [
      { title: 'Slower in glass', say: 'Light enters a piece of glass. Inside, its waves are closer together, because they move more slowly, at {p.n:2} times less than the speed in air. The rhythm stays the same.', reset: true, skip: 5, cam: { az: -19, el: 50, dist: 0.95, turn: 1.5 }, show: ['lam'] },
      { title: 'So it turns', say: 'The wave meets the slanted face with one side first. That side slows down while the other still runs, and the whole front swings round. Like a cart with one wheel in the mud.', cam: { az: 0, el: 62, dist: 0.7, turn: 1 }, eq: 'n_1\\sin\\theta_1=n_2\\sin\\theta_2', secs: 13 },
      { title: 'A clever shape', say: 'A lens is thick in the middle and thin at the edge. The middle of the wave has to wait longest. It leaves the glass as a hollow curve, and a hollow wave closes in on a point.', set: { scene: 'lens', lambda: 12, n: 1.5 }, reset: true, skip: 5, cam: { az: 0, el: 56, dist: 0.95, turn: 1 } },
      { title: 'The focus', say: 'Averaged over time you see where the light goes: into one bright spot. All paths to it take equally long. That is the whole secret of a camera, a telescope and your eye.', set: { show: 'mean' }, cam: { az: 15, el: 40, dist: 0.9, turn: 2 }, skip: 6, chart: 'screen', show: ['ste'] },
      { title: 'Never quite a point', say: 'Look closely. The spot is not a point. It is about as wide as a wave. No lens in the world can do better by much, however well it is polished. This limits every microscope.', cam: { az: 30, el: 50, dist: 0.55, turn: 2 }, eq: '\\Delta x\\approx\\frac{\\lambda}{2\\,n\\sin\\alpha}' },
    ],
    yours: { text: 'Use glass that slows light more. Does the focus move closer or farther away?', keys: ['n', 'lambda', 'show'], set: { scene: 'lens', n: 1.9, show: 'field' } },
    deep: `The number $n$, the refractive index, says how many times slower light is in a material than in empty space: 1.33 for water, 1.5 for window glass, 2.4 for diamond.

The law of bending is named after Willebrord Snell, who found it in 1621. Ibn Sahl in Baghdad had already used it around 984 to design lenses. Pierre de Fermat gave it a beautiful form in 1662: light takes the path that needs the least time. A lifeguard who runs along the beach before diving in solves the same problem.

For a thin lens with two curved faces the focal length is

$$\\frac1f=(n-1)\\left(\\frac1{R_1}-\\frac1{R_2}\\right)$$

Your eye does most of the bending at its front surface, the cornea, between air and tissue. Under water this step is almost gone, since the cornea has nearly the index of water. That is why everything is blurred without goggles. The lens inside the eye does the fine focusing. With age it stiffens, and people start to need reading glasses.

Ernst Abbe explained in 1873 why the focus has a width. A microscope with visible light cannot separate things closer than about 200 nanometres. For a long time this counted as final. Then Stefan Hell, Eric Betzig and William Moerner found ways to switch the glow of molecules on and off and reached 20 nanometres. They received the Nobel Prize in Chemistry in 2014.

The laboratory solves the wave equation on a grid. No rays are drawn or assumed.`,
    ask: { q: 'You put a glass lens into a liquid with exactly the same refractive index. What does it do?', a: ['It focuses more strongly', 'It focuses at the same place', 'Nothing: it is as good as invisible', 'It turns the image upside down'], right: 2, why: 'Bending needs a change of speed at the surface. Without it the wave passes straight through, and you cannot even see the lens.' },
    src: [{ text: 'Hecht, Optics, 5th edition, Pearson' }, { text: 'Rashed 1990, A pioneer in anaclastics: Ibn Sahl on burning mirrors and lenses, Isis 81, 464', url: 'https://doi.org/10.1086/355456' }], also: ['light-two-slits', 'golden-mirror'] },
  { id: 'rainbow-at-42', lab: 'rainbow', title: 'Why rainbows sit at 42 degrees', level: 1, line: 'Every raindrop sends light everywhere. One direction gets more than all the others.',
    set: { view: 'drop', light: 'white', b: 0.5, k: '1', liq: 'water', nm: 650, sun: 15, cone: true },
    shots: [
      { title: 'Inside one drop', say: 'A raindrop, cut open. Sunlight comes in from the left. It bends as it enters, bounces off the back wall, and bends again on the way out. It leaves almost the way it came.', cam: { az: 7, el: 6, dist: 1, turn: 1.5 }, show: ['red', 'violet'], tags: [['Bounces', 'Bounces here']] },
      { title: 'White light is a mixture', say: 'Water slows violet more than red, so it bends violet more. The colours part company. Newton understood in 1666 that they had been in the white light all along.', set: { b: 0.86 }, cam: { at: 'Red', az: 12, el: 8, dist: 0.42, turn: 1.5 }, show: ['red', 'violet', 'n'], holds: r => r.red > r.violet },
      { title: 'Slide the ray outwards', say: 'Red light only, sent in everywhere at once, from the middle of the drop to its edge. The graph shows where each ray leaves. The angle grows, reaches {bowR:3} degrees, stops, and turns back.', set: { light: 'one', nm: 650 }, cam: { az: 0, el: 6, dist: 1, turn: 0.6 }, chart: 'turn', show: ['bowR'], secs: 15, holds: r => Math.abs(r.bowR - 42.4) < 0.2 },
      { title: 'Where it stops, it piles up', say: 'Near this turning point many neighbouring rays leave in nearly the same direction. So the drop is much brighter there than anywhere else. That direction is the rainbow.', set: { b: 0.86 }, cam: { az: 14, el: 10, dist: 0.8, turn: 1.5 }, chart: 'sky', secs: 13 },
      { title: 'Millions of drops', say: 'Now stand in the rain with the Sun behind you. All drops at 42 degrees from the shadow of your head send you their red, those a little lower their violet. Together they form a circle.', set: { view: 'sky', light: 'white', sun: 15, cone: true }, cam: { az: 48, el: 20, dist: 1.05, turn: -3 }, show: ['top'], secs: 16 },
    ],
    yours: { text: 'Raise the Sun. At what height does the rainbow vanish below the horizon?', keys: ['view', 'sun', 'cone'], set: { view: 'sky', sun: 30 } },
    deep: `Follow a ray that hits the drop at a distance $b$ from the middle, measured in radii of the drop. It enters at the angle $i$ with $\\sin i=b$ and goes on at $r$ with $\\sin r=b/n$. In all it is turned by

$$D=180°+2i-4r$$

The turning is least where $\\cos i=\\sqrt{(n^2-1)/3}$. For red light in water, $n=1.331$, this gives $D=137.6°$, which is 42.4° from the point opposite the Sun. For violet it is about 40.6°. So the bow is two degrees wide, four times the width of the full Moon.

René Descartes worked this out in 1637 by calculating the path of one ray after another with a pen. Theodoric of Freiberg had found the path through the drop around 1307, using glass globes filled with water.

Two people never see the same rainbow. Each sees the drops that happen to stand at the right angle to their own eyes. You cannot walk under it or touch it, and it has no other side.

A rainbow is always part of a circle. The ground cuts off the lower part. From a plane you can sometimes see the whole ring.

When the Sun is higher than 42 degrees, no bow is seen from the ground. That is why you see rainbows in the morning and late afternoon, and in summer rarely at noon.

Light from within the bow is also a little brighter than outside. The film about the second rainbow shows why.`,
    ask: { q: 'You see a rainbow. Where is the Sun?', a: ['Beside the rainbow', 'Behind you', 'Straight above', 'Behind the rainbow'], right: 1, why: 'The light comes back out of the drop almost the way it went in. The centre of the bow lies exactly opposite the Sun, where the shadow of your head falls.' },
    src: [{ text: 'Nussenzveig 1977, The theory of the rainbow, Scientific American 236, 116', url: 'https://doi.org/10.1038/scientificamerican0477-116' }, { text: 'Lee and Fraser, The Rainbow Bridge: Rainbows in Art, Myth and Science, Penn State Press' }], also: ['second-rainbow', 'how-eclipses-happen'] },
  { id: 'second-rainbow', lab: 'rainbow', title: 'The second rainbow', level: 2, line: 'Fainter, higher, and with its colours the wrong way round.',
    set: { view: 'drop', light: 'white', b: 0.95, k: '2', liq: 'water', nm: 650, sun: 10, cone: true },
    shots: [
      { title: 'One bounce more', say: 'Some light bounces twice inside the drop before it leaves. It comes in near the bottom and goes out towards you from above. Each bounce loses most of the light through the wall.', cam: { az: 7, el: 6, dist: 1, turn: 1.5 }, show: ['red', 'violet', 'thru'] },
      { title: 'Turned round', say: 'The second bounce swaps the order. Now violet leaves at the larger angle, about {violet:2} degrees, and red at {red:2}. In the sky red is on the inside, facing the red of the first bow.', cam: { at: 'Red', az: 0, el: 10, dist: 0.6, turn: 1.5 }, show: ['red', 'violet'], holds: r => r.violet > r.red && r.red > 49 },
      { title: 'A dark band', say: 'Between the two bows, from 42 to 50 degrees, no drop can send you light by either way. The sky there is darker. Alexander of Aphrodisias described this band 1800 years ago.', set: { light: 'one' }, cam: { az: 14, el: 8, dist: 0.9, turn: 1.5 }, chart: 'sky', secs: 14 },
      { title: 'Both at once', say: 'Look for the second bow whenever the first is bright. It is always there, about ten degrees further out, but it has less than half the light and spreads it over a wider band.', set: { view: 'sky', light: 'white' }, cam: { az: 6, el: 9, dist: 0.95, turn: -1 }, secs: 14 },
      { title: 'If it rained glass', say: 'In glass the light bends more, and the bow shrinks to {bowR:2} degrees. Still denser glass sends light almost straight back. Beads of it make road signs shine in headlights.', set: { view: 'drop', k: '1', liq: 'glass', b: 0.7 }, cam: { az: 0, el: 6, dist: 1, turn: 1.5 }, show: ['bowR', 'n'], holds: r => r.bowR < 30 },
    ],
    yours: { text: 'Compare cold water with water at 80 degrees. Could you tell the temperature of rain from its rainbow?', keys: ['liq', 'k', 'b'], set: { liq: 'warm', k: '1' } },
    deep: `With $k$ bounces the ray is turned by

$$D_k=k\\cdot180°+2i-2(k+1)\\,r$$

and the bow sits where $D_k$ has its extreme value. For two bounces that is 50 to 53 degrees from the point opposite the Sun. Light with one bounce comes back only at angles up to 42 degrees, light with two bounces only at 50 or more. The gap between is Alexander's dark band. Inside the first bow the sky is brighter, because all the other rays with one bounce end up there.

Three and four bounces give bows too, but around the Sun, at about 40 and 45 degrees from it. There the bright sky drowns them. Until 2011 only a handful of reports existed in 250 years. Then the first photographs succeeded, after calculations had shown where to look.

Each time the light meets the wall from inside, only a few percent are reflected and the rest leaves. The laboratory uses Fresnel's formulas for this and shows how much is left.

At the angle of the bow, the light reflected at the back wall is almost completely polarised, which means that it swings in one direction only. Turn a pair of polarising sunglasses in front of a rainbow, and part of it disappears.

Under the main bow you can sometimes see extra pink and green stripes. Rays cannot explain them. Thomas Young did in 1804, with waves: two rays leave in the same direction and interfere. Small, equal drops show them best.`,
    ask: { q: 'You see two rainbows. How can you be sure which one is the second?', a: ['It is the lower one', 'Its red is on the inside', 'It is brighter', 'It has more colours'], right: 1, why: 'The extra bounce reverses the order. The two bows face each other with their red edges, and the sky between them is dark.' },
    src: [{ text: 'Grossmann, Schmidt and Haussmann 2011, Photographic evidence for the third-order rainbow, Applied Optics 50, F134', url: 'https://doi.org/10.1364/AO.50.00F134' }, { text: 'Nussenzveig 1977, The theory of the rainbow, Scientific American 236, 116', url: 'https://doi.org/10.1038/scientificamerican0477-116' }], also: ['rainbow-at-42', 'light-two-slits'] },
  { id: 'what-is-pressure', lab: 'gas', title: 'What pressure is', level: 1, line: 'The push of a gas is the drumming of billions of tiny hits.',
    set: { gas: 'ar', n: 500, T: 300, x: 1, iso: true, start: 'equil' },
    shots: [
      { title: 'A box of atoms', say: 'Five hundred atoms of argon at room temperature. They fly straight until they hit something. Their typical speed is {v:3} metres per second, faster than a passenger jet.', reset: true, cam: { az: 14, el: 17, dist: 1, turn: 3 }, show: ['v', 'T'], play: true, holds: r => r.v > 380 && r.v < 480 },
      { title: 'Drumming on the wall', say: 'Every atom that bounces off a wall gives it a tiny push. One is nothing. But on your fingernail about a hundred thousand billion billion arrive each second. You feel the sum as a steady pressure.', cam: { at: [3, 0, 0], az: 30, el: 8, dist: 0.5, turn: 3 }, show: ['P'], secs: 14 },
      { title: 'Half the room', say: 'Push the piston in until half the space is left. The atoms are no faster, but each finds the piston twice as often. The pressure doubles.', set: { x: 0.5 }, cam: { az: 10, el: 14, dist: 0.95, turn: 2 }, skip: 9, show: ['P', 'Pi', 'V'], chart: 'p', eq: 'PV=NkT', holds: r => r.Pi > 0.7 },
      { title: 'Heat it', say: 'Now heat the gas to 900 kelvin. The atoms fly faster, so they hit both harder and more often. That is why a spray can must not lie in the Sun.', set: { T: 900 }, cam: { az: 40, el: 16, dist: 0.9, turn: 2 }, skip: 5, show: ['P', 'T', 'v'], chart: 'mb', holds: r => r.T > 750 },
      { title: 'Not all are equal', say: 'At any moment some atoms crawl and some race. The graph shows how many have which speed. From this curve you can read the temperature, and it looks the same in every gas at rest.', cam: { az: 70, el: 20, dist: 0.95, turn: 2 }, chart: 'mb', show: ['T', 'Z'] },
    ],
    yours: { text: 'Swap argon for helium at the same temperature. What happens to the speed, and what to the pressure?', keys: ['gas', 'T', 'x'], set: { gas: 'he', T: 300, x: 1 } },
    deep: `Take one atom of mass $m$ in a box of length $L$. Each time it bounces off the right wall its momentum changes by $2mv_x$, and it returns after the time $2L/v_x$. The average force is therefore $mv_x^2/L$. Add up all $N$ atoms, share the motion equally among three directions, and you get

$$PV=\\tfrac13Nm\\,\\overline{v^2}=NkT$$

This is the gas law, derived from nothing but bouncing. Daniel Bernoulli had the idea in 1738. Few took it seriously for over a century.

The last step gives temperature a meaning. It is the average energy of motion of the atoms, $\\tfrac32kT$ for each. At absolute zero it would be as small as nature allows.

The distribution of speeds was found by James Clerk Maxwell in 1860. Nobody sorts the atoms. The collisions do it.

At equal temperature, light atoms are faster. In the upper air some helium and hydrogen atoms are fast enough to leave the Earth for good. That is why the air holds so little of them, although they are the most common elements in the universe.

The laboratory uses hard balls that really collide, at a density two to three times lower than in a balloon. Pressure is measured by adding up the hits on the walls, so it jitters. With only 500 atoms you see fluctuations of a few percent. With the $10^{22}$ in a glass of air they are far too small to notice.`,
    ask: { q: 'A closed bottle is moved from a cold cellar into the Sun. Why does the pressure inside rise?', a: ['More atoms get in', 'The atoms get larger', 'The atoms hit the walls harder and more often', 'The glass shrinks'], right: 2, why: 'The number of atoms and the space stay the same. Only the speed changes, and it counts twice: once for the force of each hit, once for how often they come.' },
    src: [{ text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume I, chapter 39: The kinetic theory of gases', url: 'https://www.feynmanlectures.caltech.edu/I_39.html' }], also: ['past-looks-different', 'what-melting-is', 'crash-cannot-change'] },
  { id: 'past-looks-different', lab: 'gas', title: 'Why the past looks different from the future', level: 2, line: 'No law of motion knows a direction of time. Yet you can tell a film played backwards.',
    set: { gas: 'he', n: 500, T: 300, x: 1, iso: false, start: 'corner' },
    shots: [
      { title: 'All in one half', say: 'Five hundred atoms, all packed into the left half of a box. We let go. You know what will happen.', reset: true, cam: { az: 14, el: 20, dist: 1, turn: 2 }, play: true, speed: 0.25, show: ['c'], secs: 9 },
      { title: 'They spread', say: 'They fill the box, and they stay spread. Nobody ordered them to. Nobody has ever seen a gas gather itself back into one half.', cam: { az: 40, el: 16, dist: 0.95, turn: 2 }, show: ['c'], skip: 2 },
      { title: 'But each hit runs both ways', say: 'Look at just one collision. Film it, play it backwards, and it is still a perfectly good collision. No law forbids any single step from running in reverse.', cam: { az: 60, el: 6, dist: 0.4, turn: 2 }, speed: 0.3, secs: 13 },
      { title: 'It is counting', say: 'The answer is numbers. There is hardly any way to be all in one half, and an enormous number of ways to be spread out. Mix them blindly, and you end up spread out.', cam: { az: 20, el: 24, dist: 1, turn: 2 }, eq: 'S=k\\ln W', secs: 13 },
      { title: 'Order forgets', say: 'Here all atoms start with the same speed. After a handful of hits for each, the speeds follow the usual curve. The start has been forgotten, and that is what we call the passing of time.', set: { gas: 'ar', start: 'same' }, reset: true, cam: { az: 30, el: 14, dist: 0.95, turn: 2 }, skip: 7, chart: 'mb', show: ['c', 'T'] },
    ],
    yours: { text: 'Start in one half again with only fifty atoms. Do they ever come close to gathering by chance?', keys: ['n', 'start', 'gas'], set: { n: 50, start: 'corner', gas: 'he' } },
    deep: `Take 500 atoms and ask only whether each is in the left or the right half. The chance that all are on the left at a given moment is

$$\\left(\\tfrac12\\right)^{500}\\approx3\\times10^{-151}$$

If you looked a billion times a second for the whole age of the universe, you would have about $10^{26}$ looks. It would not happen. With the $10^{22}$ atoms in a glass, the word "never" is perfectly safe.

Ludwig Boltzmann turned this counting into a law. Entropy is the logarithm of the number of ways $W$ in which a state can be realised. It grows because there are more ways to be in a state of high entropy than of low. The formula is carved on his gravestone in Vienna.

His critics raised two good points. Josef Loschmidt said: reverse all the speeds, and the gas runs back into its half. That is true, but such a state is one in unimaginably many, and the slightest touch spoils it. Ernst Zermelo said: if you wait long enough, every state returns. Also true. Boltzmann is said to have replied: "You should live so long."

There remains a real riddle. If high entropy is so likely, why was it so low in the past? The young universe was extremely smooth, and for gravity smooth means low entropy. Every arrow of time, from melting ice to memory, seems to go back to that beginning. Why it was so is not known.`,
    ask: { q: 'A drop of ink spreads in water. Why does it not gather again?', a: ['A law of motion forbids it', 'The ink reacts with the water', 'It could, but among all possible arrangements the gathered ones are almost infinitely rare', 'Gravity pulls it apart'], right: 2, why: 'Each molecule moves without a goal. There are so many more spread-out arrangements that you will never see one of the others.' },
    src: [{ text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume I, chapter 46: Ratchet and pawl', url: 'https://www.feynmanlectures.caltech.edu/I_46.html' }, { text: 'Lebowitz 1993, Boltzmann’s entropy and time’s arrow, Physics Today 46 (9), 32', url: 'https://doi.org/10.1063/1.881363' }], also: ['what-is-pressure', 'universe-grew-a-web'] },
  { id: 'metal-feels-cold', lab: 'heat', title: 'Why metal feels cold', level: 1, line: 'The spoon and the wooden table have the same temperature. Your hand disagrees.',
    set: { mat: 'copper', mat2: 'same', init: 'spot', hot: 200, left: 'ins', right: 'ins', power: 0 },
    shots: [
      { title: 'A hot spot in copper', say: 'A plate of copper with one hot spot. The height shows the temperature. The mountain melts down and spreads. To cross the whole plate, heat needs about {tau}.', reset: true, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['max', 'tau'], play: true, speed: 0.06, chart: 'cut', holds: r => r.max < 150 },
      { title: 'The same in wood', say: 'The same hot spot in wood. It spreads in exactly the same way, but look at the clock: here heat needs {tau}. Wood passes it on about a thousand times more slowly. The film is speeded up.', set: { mat: 'wood' }, reset: true, cam: { az: 24, el: 29, dist: 1, turn: 2 }, show: ['max', 'tau', 'alpha'], speed: 0.06, chart: 'cut', holds: r => /day/.test(String(r.tau)) },
      { title: 'Now it is your finger', say: 'Your skin has 33 degrees, the room 20. When you touch wood, the warmth of your finger stays where it is, and the surface warms up at once. When you touch metal, it is carried away.', reset: true, cam: { az: 40, el: 20, dist: 0.6, turn: 2 }, show: ['alpha'], speed: 0.03, secs: 14 },
      { title: 'Side by side', say: 'Copper on one half, wood on the other. Watch the border. The copper soon evens out while the wood still remembers where it was hot.', set: { mat: 'copper', mat2: 'wood', init: 'three' }, reset: true, cam: { az: 10, el: 40, dist: 0.95, turn: 2 }, speed: 0.3, show: ['max', 'mean'], chart: 'cut' },
      { title: 'You feel flow', say: 'So your hand is no thermometer. It feels how fast heat leaves or enters. That is why metal in a hot sauna burns you, while the wooden bench next to it does not.', cam: { az: 50, el: 28, dist: 0.85, turn: 2 }, speed: 0.3, eq: 'q=-k\\,\\frac{dT}{dx}' },
    ],
    yours: { text: 'Heat one side of a plate and cool the other. Which materials let the most heat through?', keys: ['mat', 'mat2', 'left', 'right'], set: { mat: 'glass', mat2: 'same', init: 'cold', left: 'hot', right: 'cool' } },
    deep: `Heat flows from hot to cold, faster the steeper the fall in temperature. Joseph Fourier made this a law and derived from it in 1822 the equation that the laboratory solves:

$$\\frac{\\partial T}{\\partial t}=\\alpha\\,\\nabla^2T,\\qquad\\alpha=\\frac{k}{\\rho c}$$

$\\alpha$ says how fast a difference evens out. For copper it is 117 square millimetres per second, for wood about 0.1.

What you feel at the first touch depends on another combination, $e=\\sqrt{k\\rho c}$. When two bodies meet, the surface jumps to a temperature between the two, weighted by $e$. A finger at 33 degrees on copper at 20 gives 20.4. On wood it gives about 29.

Spreading has a strange clock. The time grows with the square of the distance:

$$t\\approx\\frac{L^2}{\\alpha}$$

An egg of twice the size needs not twice but four times as long. The heat of summer reaches three metres into the ground only in autumn, and that is why old cellars stay cool. In 1862 Lord Kelvin used this equation to work out the age of the Earth from its warmth. He got less than 400 million years. He did not know that the mantle flows.

The same equation describes ink in still water, and in a modified form the prices of options.

In metals the heat is carried by the same loose electrons that carry current. Diamond has none and still beats copper five times, because its stiff lattice passes on vibrations so well.`,
    ask: { q: 'A blanket is wrapped around a bottle from the fridge. What does it do?', a: ['It warms the bottle', 'It keeps the bottle cold for longer', 'Nothing', 'It makes it warm faster'], right: 1, why: 'A blanket makes no heat. It slows the flow, in whichever direction. Around you it keeps heat in, around a cold bottle it keeps it out.' },
    src: [{ text: 'Incropera, DeWitt, Bergman and Lavine, Fundamentals of Heat and Mass Transfer, Wiley' }, { text: 'England, Molnar and Richter 2007, John Perry’s neglected critique of Kelvin’s age for the Earth, GSA Today 17, 4', url: 'https://doi.org/10.1130/GSAT01701A.1' }], also: ['what-melting-is', 'what-is-pressure'] },
  { id: 'what-melting-is', lab: 'matter', title: 'What melting is', level: 1, line: 'Nothing about the atoms changes. They only lose their places.',
    set: { T: 20, rho: 1.68, cells: '5', th: true, color: 'order', size: 0.85 },
    shots: [
      { title: 'A crystal', say: 'Argon at {T:2} kelvin, far below freezing. Each atom has its place and {nb:2} neighbours. It is not still. It trembles, held by the pull of those around it.', reset: true, cam: { az: 29, el: 18, dist: 1, turn: 3 }, show: ['T', 'nb', 'state'], play: true, skip: 3, holds: r => r.state === 'solid' },
      { title: 'Warmer', say: 'Now we warm it. The atoms swing farther. They bump each other, but every one still returns to its place. A solid can take a lot of heat without giving up its order.', set: { T: 60 }, cam: { az: 50, el: 14, dist: 0.6, turn: 3 }, skip: 4, show: ['T', 'state'], chart: 'm' },
      { title: 'And then it gives way', say: 'Much hotter, with a little more room, and all at once it is over. Atoms slip between others and do not come back. The rows are gone. This is a liquid.', set: { T: 130, rho: 1.4 }, reset: true, cam: { az: 70, el: 16, dist: 0.95, turn: 2 }, skip: 10, show: ['T', 'state', 'D'], chart: 'm', holds: r => r.state !== 'solid' },
      { title: 'What is left of order', say: 'The graph shows how often two atoms are a given distance apart. In the crystal it had sharp peaks far out. Now only the nearest neighbours still keep a distance. Beyond that the pattern fades away.', cam: { az: 90, el: 10, dist: 0.7, turn: 2 }, chart: 'g', show: ['nb', 'state'] },
      { title: 'Almost as dense', say: 'The atoms are nearly as close as before. What changed is that they can swap places. That one freedom is the difference between ice and water, or between rock and lava.', cam: { az: 120, el: 20, dist: 1, turn: 3 }, show: ['D', 'P'] },
    ],
    yours: { text: 'Raise the temperature in small steps. Where does the wandering in the graph begin?', keys: ['T', 'rho', 'color'], set: { T: 80, rho: 1.6 } },
    deep: `The atoms obey one simple rule. Two of them attract each other weakly at a distance and repel strongly when they touch:

$$U(r)=4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12}-\\left(\\frac{\\sigma}{r}\\right)^6\\right]$$

For argon this works remarkably well, and it was the first liquid ever computed atom by atom, by Aneesur Rahman in 1964, with 864 atoms.

Why does melting happen at one sharp temperature? A crystal has low energy, because all atoms sit at the best distance. A liquid has far more possible arrangements. Nature weighs both, energy minus temperature times entropy. When it is cold, energy wins. When it is hot, the number of arrangements does. At the melting point the two are exactly equal.

While ice melts it takes up heat without getting warmer. It is needed to pull neighbours apart. This is why ice cubes keep a drink at zero degrees until the last one is gone.

Frederick Lindemann gave a rule of thumb in 1910: a crystal melts when its atoms swing by about a tenth of the distance to their neighbours.

In this small model, with a few hundred atoms and no surface, a crystal can be heated well beyond its real melting point of 84 kelvin before it gives way. Real crystals start melting at the surface, where atoms have fewer neighbours. That is one of the reasons why ice is slippery: its outer layers are loose even below zero.`,
    ask: { q: 'You heat a pan of ice and water on a small flame and stir. What does the thermometer do while there is still ice?', a: ['It rises steadily', 'It stays at zero', 'It falls', 'It jumps up and down'], right: 1, why: 'All the heat goes into freeing molecules from the crystal. Only when the last ice is gone does it raise the temperature.' },
    src: [{ text: 'Rahman 1964, Correlations in the motion of atoms in liquid argon, Physical Review 136, A405', url: 'https://doi.org/10.1103/PhysRev.136.A405' }, { text: 'Frenkel and Smit, Understanding Molecular Simulation, Academic Press' }], also: ['how-a-drop-is-born', 'why-salt-is-square', 'metal-feels-cold'] },
  { id: 'how-a-drop-is-born', lab: 'matter', title: 'How a drop is born', level: 1, line: 'Cool a gas, and at some point its atoms begin to stay together.',
    set: { T: 250, rho: 0.35, cells: '5', th: true, color: 'order', size: 0.85 },
    shots: [
      { title: 'A dense gas', say: 'Argon gas at {T:3} kelvin. The atoms attract each other slightly when they pass. But they are much too fast to be caught.', reset: true, cam: { az: 29, el: 18, dist: 1, turn: 3 }, skip: 4, show: ['T', 'nb', 'state'], play: true, holds: r => r.nb < 6 },
      { title: 'Cooling', say: 'Now we cool it to 85 kelvin. The slowest ones no longer get away. Pairs form, then groups of three, and they fall apart again. A few grow.', set: { T: 85 }, cam: { az: 50, el: 14, dist: 0.8, turn: 3 }, skip: 3, show: ['T', 'nb'], chart: 'E' },
      { title: 'A drop', say: 'Once a group is large enough it wins more atoms than it loses. It becomes a drop. Around it a few atoms remain as vapour, and there is a constant coming and going.', cam: { az: 70, el: 12, dist: 0.9, turn: 3 }, skip: 16, show: ['nb', 'state', 'U'], chart: 'E', holds: r => r.nb > 4.3 && /drop/.test(String(r.state)) },
      { title: 'Why it is round', say: 'An atom at the surface has fewer neighbours to hold on to. So the drop makes its surface as small as it can. The smallest surface for a given amount is a ball. That is surface tension.', cam: { az: 100, el: 20, dist: 0.7, turn: 3 }, secs: 13 },
      { title: 'Every cloud', say: 'Clouds are born in the same way, with one difference. In clean air, drops hardly get started. They need a grain of dust or salt to begin on. Each raindrop you have ever met was built on one.', cam: { az: 130, el: 24, dist: 1.05, turn: 3 }, secs: 13 },
    ],
    yours: { text: 'Warm the drop slowly. At what temperature does it evaporate?', keys: ['T', 'rho'], set: { T: 110, rho: 0.35 } },
    deep: `A small drop is in a difficult position. Its atoms gain energy by sticking together, in proportion to the volume. But they lose some at the surface. For a ball of radius $r$ the balance is

$$\\Delta G=4\\pi r^2\\gamma-\\tfrac43\\pi r^3\\,\\Delta g$$

For small $r$ the first part wins, and the drop shrinks. Only beyond a critical size does it grow by itself. Chance has to supply a group of that size. In clean air at normal humidity this practically never happens. Water vapour can be cooled far beyond the point where it should condense.

Dust, smoke and sea salt help over this hurdle, because water settles on them. Air above a city holds thousands of such grains in each cubic centimetre, and clouds there have more and smaller drops. Particle physicists used the same effect: in a cloud chamber the trail of ions left by a fast particle becomes a string of droplets. The positron was discovered that way in 1932.

Above a certain temperature there is no difference between liquid and gas at all. For argon this critical point lies at 151 kelvin, for water at 374 degrees Celsius. Beyond it, a gas can be squeezed as much as you like and will never form a drop. In such a state carbon dioxide is used to take the caffeine out of coffee.

The box here repeats itself in all directions, like wallpaper: what leaves on the right comes in on the left. So a drop may sit across the edge and look cut in two.`,
    ask: { q: 'Your breath makes a cloud on a cold day. What is it made of?', a: ['Water vapour', 'Carbon dioxide', 'Tiny drops of liquid water', 'Smoke'], right: 2, why: 'Vapour itself is invisible. In the cold air it condenses into droplets on dust grains, and these scatter the light.' },
    src: [{ text: 'Frenkel and Smit, Understanding Molecular Simulation, Academic Press' }, { text: 'Rogers and Yau, A Short Course in Cloud Physics, 3rd edition, Butterworth-Heinemann' }], also: ['what-melting-is', 'rainbow-at-42'] },
  { id: 'breaking-a-dam', lab: 'fluid', title: 'Breaking a dam', level: 1, line: 'A wall of water, a gate that vanishes, and two thousand particles that know Newton’s laws.',
    set: { scene: 'dam', len: 1.5, res: 'coarse', g: 9.81, mu: 1.2, tilt: 0, color: 'pressure' },
    shots: [
      { title: 'Standing water', say: 'A column of water behind a gate. The colour shows the pressure. At the bottom it is highest, because everything above rests on it.', reset: true, play: false, cam: { az: 16, el: 10, dist: 0.9, turn: 1.5 }, show: ['pm', 'vol'], eq: 'p=\\rho\\,g\\,h' },
      { title: 'The gate is gone', say: 'Now nothing holds the front. The water at the foot, under the greatest pressure, shoots out first. The top only sinks. So a thin tongue runs ahead of the wave.', set: { color: 'speed' }, cam: { az: 0, el: 8, dist: 0.85, turn: 1 }, show: ['x', 'K'], chart: 'x', speed: 0.07, secs: 15, holds: r => r.x > 0.6 },
      { title: 'Against the wall', say: 'The tongue hits the far wall and climbs it. Part of its motion turns into height. Then it falls back onto the water that is still arriving, and breaks.', cam: { az: -24, el: 10, dist: 0.75, turn: 1.5 }, speed: 0.08, show: ['kf', 'pm'], chart: 'e', secs: 15 },
      { title: 'How it is computed', say: 'There is no picture of water stored here. There are only {n} particles. Each pushes its neighbours when squeezed and drags them along. Waves come out by themselves.', cam: { az: 20, el: 24, dist: 0.6, turn: 2 }, show: ['n', 'rate'], speed: 0.25, secs: 13 },
      { title: 'Honey', say: 'The same column, but thirty times as thick. It does not leap. It slumps. Its layers rub so hard that the energy is gone before a wave can form.', set: { mu: 40 }, reset: true, cam: { az: 16, el: 12, dist: 0.9, turn: 1.5 }, speed: 0.2, show: ['x', 'K'], chart: 'x', secs: 14 },
    ],
    yours: { text: 'Try the same dam on the Moon. How much slower does the front run?', keys: ['g', 'mu', 'scene'], set: { g: 1.62, mu: 1.2 } },
    deep: `The method is called smoothed particle hydrodynamics. Leon Lucy, Robert Gingold and Joe Monaghan invented it in 1977 for stars. Each particle carries a bit of mass. The density at any place is a weighted sum over the neighbours, and pressure pushes particles from dense places to thinner ones. It is now used for splashes in films, for dam safety and for ships in heavy seas.

Adhémar Barré de Saint-Venant and August Ritter worked out the dam break with pen and paper in the nineteenth century. For a long, shallow lake without friction the front runs at

$$v=2\\sqrt{g\\,h}$$

For a depth of half a metre this is 4.4 metres per second. In experiments the front is slower, because the ground holds it back.

It matters. When the Malpasset dam in France failed in 1959, a wall of water forty metres high ran down the valley and killed more than 400 people. The marks it left are still used to test computer models.

Pressure at a depth $h$ depends only on the depth, not on the shape of the vessel. A dam that holds back a narrow canal ten metres deep must be as strong as one that holds back a sea of the same depth.

This model is coarse. A particle stands for a lump of water a few centimetres wide, so there is no fine spray and no surface tension. The water here is also about a thousand times thicker than real water, which keeps the calculation calm.`,
    ask: { q: 'Two dams are equally high. One holds back a long lake, the other a narrow pond of the same depth. Which has to bear more pressure?', a: ['The one at the lake', 'The one at the pond', 'Both the same', 'It depends on the temperature'], right: 2, why: 'Pressure comes from the height of the water above, not from how much water there is behind.' },
    src: [{ text: 'Monaghan 1994, Simulating free surface flows with SPH, Journal of Computational Physics 110, 399', url: 'https://doi.org/10.1006/jcph.1994.1034' }, { text: 'Ritter 1892, Die Fortpflanzung der Wasserwellen, Zeitschrift des Vereines Deutscher Ingenieure 36, 947' }], also: ['how-a-wing-lifts', 'what-is-pressure'] },
  { id: 'how-a-wing-lifts', lab: 'windtunnel', title: 'How a wing lifts', level: 1, line: 'It pushes air down. The rest is how it manages to do that.',
    set: { shape: '2412', alpha: 8, c: 60, re: 2000, show: 'speed', smoke: true, force: true },
    shots: [
      { title: 'In the wind tunnel', say: 'A slice of a wing, held still while the air blows past from the left. Threads of smoke show where the air goes. This is computed, not painted.', reset: true, skip: 8, cam: { az: -12, el: 7, dist: 1, turn: 1 }, show: ['cl'], play: true },
      { title: 'Down it goes', say: 'Look at the smoke behind the wing. It slopes downwards. The wing has turned the air. To push air down, the wing must be pushed up. That is Newton’s third law, and that is lift.', cam: { at: [1.6, 0, 0.2], az: -10, el: 6, dist: 0.6, turn: 1 }, show: ['cl'], holds: r => r.cl > 0.1, secs: 14 },
      { title: 'Fast above, slow below', say: 'The colour shows the speed. Above the wing the air runs faster than below. It has not got to meet its neighbour again at the back edge. In truth it arrives there first.', cam: { at: [-0.4, 0.2, 0.2], az: 6, el: 10, dist: 0.5, turn: 1.2 }, secs: 14 },
      { title: 'Suction', say: 'Now the pressure. Above the wing it is low, below it is high. Most of the lift is the pull on the upper side, near the nose. A wing is sucked upwards more than it is pushed.', set: { show: 'press' }, cam: { az: -6, el: 8, dist: 0.65, turn: 1 }, show: ['cl', 'cd'], chart: 'cp', holds: r => r.cl > 0 },
      { title: 'The angle matters most', say: 'Start flat and tilt the wing slowly, and the lift grows in step. A flat board will fly if you hold it right. The shape is there to make it easy for the air to follow.', ramp: { alpha: [0, 9] }, cam: { az: -14, el: 8, dist: 0.85, turn: 0.8 }, show: ['cl', 'thin'], chart: 'c', secs: 15 },
    ],
    yours: { text: 'Take the plain, symmetric shape and find the angle at which it gives no lift.', keys: ['shape', 'alpha', 'show'], set: { shape: '0012', alpha: 4 } },
    deep: `The lift of a wing is written as

$$L=\\tfrac12\\,\\rho\\,v^2\\,A\\,C_L$$

For small angles, theory says that $C_L$ grows by about 0.11 for each degree. The panel compares this with what the simulation finds. Do not expect an exact match. The air in the model is about a thousand times "stickier", measured by the Reynolds number, than around a real aeroplane, the wing has no ends, and the walls of the tunnel are close.

There is a popular but wrong story. It says that the air above has a longer way and must hurry to meet the air below at the back edge. Nothing makes it do that. Measurements with pulses of smoke show that the upper air gets there well before the lower.

The two correct stories are the same. You can add up the pressure over the surface. Or you can add up the air that is sent downwards each second. Both give the full lift. The low pressure above and the curved path of the air belong together: air that follows a curve needs a push towards the inside, so the pressure must be lower there.

Why does the air follow the wing at all? Because it sticks a little to the surface and because leaving would create an empty space. When the curve becomes too sharp, it does let go. That is the film about the stall.

A large airliner weighs 400 tonnes. In cruise it must send several hundred tonnes of air downwards every second.`,
    ask: { q: 'Can an aeroplane fly upside down?', a: ['No, the wing would then push it down', 'Yes, if the wing is tilted so that it still sends air downwards', 'Yes, but only in thin air', 'Only with a symmetric wing'], right: 1, why: 'The direction in which the air is turned decides. Upside down, the pilot holds the nose high to get a good angle.' },
    src: [{ text: 'NASA Glenn Research Center, Incorrect theories of lift', url: 'https://www.grc.nasa.gov/www/k-12/VirtualAero/BottleRocket/airplane/wrong1.html' }, { text: 'Babinsky 2003, How do wings work?, Physics Education 38, 497', url: 'https://doi.org/10.1088/0031-9120/38/6/001' }], also: ['wing-stalls', 'wires-sing', 'flying-on-mars'] },
  { id: 'wing-stalls', lab: 'windtunnel', title: 'When a wing lets go', level: 2, line: 'Tilt a wing too far and the air can no longer follow it.', 
    set: { shape: '0012', alpha: 5, c: 60, re: 3000, show: 'vort', smoke: true, force: true },
    shots: [
      { title: 'Air that follows', say: 'A wing in a wind tunnel, seen from the side. At five degrees the streams of smoke hug both surfaces and leave smoothly at the back edge.', skip: 6, cam: { az: -14, el: 8, dist: 1, turn: 0.7 }, show: ['cl', 'cd'] },
      { title: 'The thin layer', say: 'Right at the surface the air hardly moves, because it sticks. This slow layer has to travel towards rising pressure at the rear. Push it too hard and it stops.', cam: { at: [-0.7, 0.15, 0.3], az: -30, el: 14, dist: 0.36, turn: 1.4 } },
      { title: 'Raising the nose', say: 'Now the nose goes up, slowly, to twenty-four degrees. Watch the upper surface: the flow lifts away from the wing, and the space it leaves fills with whirls.', ramp: { alpha: [5, 24] }, cam: { az: -8, el: 6, dist: 0.72, turn: 0.5 }, show: ['cl', 'cd'], secs: 18 },
      { title: 'Stall', say: 'This is a stall. The wing sheds one large whirl after another, drag has jumped to {cd:2}, and the lift shakes instead of holding steady.', cam: { at: [0.6, 0.1, 0.2], az: 24, el: 10, dist: 0.62, turn: -1.2 }, show: ['cl', 'cd', 'ld'], chart: 'c', holds: r => r.cd > 0.45 },
    ],
    yours: { text: 'Lower the nose again and see how long the flow needs to settle. A pilot recovers from a stall the same way.', keys: ['alpha', 'show'] },
    deep: `Along the front half of a wing the pressure falls, and the air is drawn along easily. Behind the point of lowest pressure it has to climb again towards normal pressure. The outer air has enough speed to do that. The thin layer at the surface, slowed by friction, does not. If the climb is too steep, it stops and turns back, and the whole flow lifts off.

Ludwig Prandtl explained this in 1904, in a talk of ten minutes. The idea of the boundary layer is the beginning of modern aerodynamics.

An aeroplane can stall at any speed. What counts is the angle. At low speed a pilot has to raise the nose to keep enough lift, and that is why a stall is most dangerous in slow flight close to the ground, after take-off and before landing. The cure sounds wrong but is the only one: push the nose down.

$$C_L\\approx2\\pi\\,\\sin\\alpha\\quad\\text{(until the flow lets go)}$$

For most wings the limit is near 15 degrees. Slots at the front edge, which open on landing, blow fresh air into the tired layer and move the limit to over 20. Small upright blades on the wing stir it for the same purpose. Birds spread a small feather, the alula, when they land.

Turbulence helps the air to cling, because it mixes fast air down to the surface. That is why golf balls have dimples.

The wing here is computed in two dimensions and at a Reynolds number of a few thousand, like that of a large insect. A real airliner has tens of millions. There the stall comes later and more suddenly.`,
    ask: { q: 'An aeroplane stalls on its approach to the runway. What must the pilot do first?', a: ['Pull the nose up to gain height', 'Lower the nose to reduce the angle', 'Switch off the engines', 'Turn sharply'], right: 1, why: 'Only a smaller angle lets the air follow the wing again. Pulling up makes the stall worse, although the ground is coming closer.' },
    src: [{ text: 'Anderson 2005, Ludwig Prandtl’s boundary layer, Physics Today 58 (12), 42', url: 'https://doi.org/10.1063/1.2169443' }, { text: 'NASA Glenn Research Center, Inclination effects on lift', url: 'https://www.grc.nasa.gov/www/k-12/VirtualAero/BottleRocket/airplane/incline.html' }], also: ['how-a-wing-lifts', 'wires-sing'] },
  { id: 'wires-sing', lab: 'windtunnel', title: 'Why wires sing in the wind', level: 2, line: 'A steady wind, a round wire, and out of nothing comes a rhythm.',
    set: { shape: 'cyl', c: 20, re: 40, alpha: 0, show: 'vort', smoke: true, force: false },
    shots: [
      { title: 'A slow wind', say: 'Air flows around a round wire. At this low speed it parts, closes again behind and leaves two quiet eddies. The picture does not change with time.', reset: true, skip: 12, cam: { az: -12, el: 12, dist: 1, turn: 1 }, show: ['cd'], play: true },
      { title: 'A little faster', say: 'Now four times as fast. The eddies grow too long and one breaks away. Then the other. Then the first again. A steady wind has become a beat.', set: { re: 160 }, reset: true, skip: 26, cam: { az: 0, el: 20, dist: 0.95, turn: 0.6 }, chart: 'c', secs: 15 },
      { title: 'A street of whirls', say: 'They float away in two rows, those on one side turning left, those on the other turning right. Theodore von Kármán explained in 1911 why this pattern is the stable one.', cam: { at: [1.4, 0, 0], az: 14, el: 34, dist: 0.7, turn: 1 }, secs: 13 },
      { title: 'And the wire hums', say: 'With each whirl the wire is pulled a little to one side, up and down in turn. A thin wire in the wind is plucked hundreds of times a second. That is the humming of power lines.', set: { force: true }, cam: { az: -20, el: 10, dist: 0.6, turn: 1.2 }, chart: 'c', eq: 'f\\approx0.2\\,\\frac{v}{d}', secs: 14 },
      { title: 'In the shelter', say: 'Behind another body the air is slow. The second one here has much less to push against. Cyclists and lorries know this. In a group a cyclist can save a third of the effort.', set: { shape: 'two', c: 18, re: 300, show: 'speed', force: false }, reset: true, skip: 14, cam: { az: -8, el: 14, dist: 0.95, turn: 1 }, secs: 13 },
    ],
    yours: { text: 'Find the Reynolds number at which the whirls first begin to leave.', keys: ['re', 'show', 'c'], set: { shape: 'cyl', re: 60, c: 20, show: 'vort' } },
    deep: `Whether a flow is calm or wild depends on a single number, found by Osborne Reynolds in 1883:

$$Re=\\frac{v\\,d}{\\nu}$$

It compares the inertia of the air with its stickiness. A tiny insect in air and a submarine in oil can have the same number, and then the flow looks the same. This is why models in wind tunnels tell us about real aeroplanes.

For a cylinder the whirls begin at about 47. Their rhythm follows Vincenc Strouhal's rule of 1878, $f=0.2\\,v/d$. For a wire of three millimetres in a wind of ten metres per second that gives 670 beats per second, a tone close to the E string of a violin.

Tall chimneys carry a spiral of metal around the top so that the whirls cannot leave in step over the whole height. Buildings are tapered or given notched corners for the same reason.

The Tacoma Narrows bridge, which tore itself apart in 1940, is often given as an example. That is not quite right. The whirls did not have the rhythm of the final motion. The bridge fell because its own twisting changed the forces of the wind in a way that made the twisting grow. Engineers call this flutter.

From space you can see such streets hundreds of kilometres long in the clouds behind lonely islands.

The simulation is flat, in two dimensions. Beyond about 200, real whirls also break up along the wire, which this model cannot show.`,
    ask: { q: 'The wind blows twice as hard over the same wire. What happens to the tone?', a: ['It becomes louder but keeps its height', 'It rises by an octave', 'It falls by an octave', 'It stops'], right: 1, why: 'The rhythm grows in step with the speed. Twice the number of beats per second is what musicians call an octave.' },
    src: [{ text: 'Williamson 1996, Vortex dynamics in the cylinder wake, Annual Review of Fluid Mechanics 28, 477', url: 'https://doi.org/10.1146/annurev.fl.28.010196.002401' }, { text: 'Billah and Scanlan 1991, Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks, American Journal of Physics 59, 118', url: 'https://doi.org/10.1119/1.16590' }], also: ['wing-stalls', 'string-sounds'] },
  { id: 'bridges-of-triangles', lab: 'bridge', title: 'Why bridges are made of triangles', level: 1, line: 'A square can be pushed over. A triangle cannot.',
    set: { kind: 'pratt', span: 40, h: 6, panels: 8, mat: 'steel', A: 80, load: 40, pos: 0.5, ex: 60, break: true },
    shots: [
      { title: 'Forty tonnes', say: 'A steel bridge of 40 metres with a lorry in the middle. It bends by {sag:2} millimetres. Here the bending is drawn sixty times too large, so that you can see it.', cam: { az: 27, el: 15, dist: 0.68, turn: 2 }, show: ['sag', 'mass'], holds: r => r.broken === 0 },
      { title: 'Pull and push', say: 'The colours show what each bar feels. The bars along the bottom are pulled apart. Those along the top are pressed together. The slanted ones pass the load on to the ends.', cam: { az: 10, el: 6, dist: 0.52, turn: 2 }, show: ['who', 'F'] },
      { title: 'Only along the bar', say: 'That is the trick of the triangle. Its shape cannot change unless a bar gets longer or shorter. So no bar is bent, only pulled or pressed. Steel is very good at that.', cam: { az: 40, el: 10, dist: 0.36, turn: 2 }, secs: 13 },
      { title: 'Height is strength', say: 'Now the same bridge, but only two metres high. The bars at top and bottom have less leverage, and the force in them is three times as large. It sags much more.', set: { h: 2 }, cam: { az: 20, el: 10, dist: 0.58, turn: 2 }, show: ['sag', 'util'], holds: r => r.sag > 40 },
      { title: 'Too much', say: 'And now a load it was never meant for. One bar fails, and its share jumps to the neighbours. They fail as well. Each failure loads the rest more, until too few are left.', set: { h: 6, A: 40, load: 420, ex: 20 }, cam: { az: 30, el: 16, dist: 0.7, turn: 2 }, show: ['broken', 'util'], holds: r => r.broken > 0 },
    ],
    yours: { text: 'Build the lightest bridge that carries 100 tonnes over 40 metres. Which kind of truss wins?', keys: ['kind', 'h', 'A', 'mat', 'load'], set: { h: 6, A: 60, load: 100, ex: 60 } },
    deep: `At every joint, all forces must add up to zero, otherwise it would move. For a truss with $j$ joints in three dimensions this gives $3j$ equations. In the simplest trusses that is enough to find the force in each bar. This bridge has more bars than that, so how much each bar stretches must be counted too. The laboratory solves everything at once with the stiffness method, the same that engineers use:

$$K\\,\\vec u=\\vec f$$

The force in the bars along the bottom in the middle is roughly the bending moment divided by the height, $F\\approx PL/4h$. That is why bridges get taller with their span, and why the middle needs the most steel.

Bars in tension fail when the steel tears. Bars in compression usually fail much earlier: they buckle sideways, like a ruler pressed from both ends. Euler's formula of 1757 gives the limit,

$$F=\\frac{\\pi^2EI}{L^2}$$

so a bar of half the length carries four times as much. In a Pratt truss the short upright bars take the pressure and the long slanted ones the pull. That saves steel.

In 1879 the Tay Bridge in Scotland collapsed in a storm with a train on it. No one had allowed for the wind. In 2007 a bridge over the Mississippi in Minneapolis fell because a few connecting plates were only half as thick as they should have been. Today important bridges have spare paths for the load.

This model treats the joints as hinges and leaves out wind, fatigue and rust. It is for learning, not for building.`,
    ask: { q: 'You have a wobbly square frame of four sticks and one more stick. How do you make it stiff?', a: ['Double one side', 'Put the stick across the diagonal', 'Hang the stick below it', 'It cannot be done'], right: 1, why: 'The diagonal turns the square into two triangles, and a triangle with fixed sides has only one shape.' },
    src: [{ text: 'Hibbeler, Structural Analysis, 10th edition, Pearson' }, { text: 'US National Transportation Safety Board 2008, Collapse of I-35W Highway Bridge, Minneapolis, Minnesota, report HAR-08/03', url: 'https://www.ntsb.gov/investigations/AccidentReports/Reports/HAR0803.pdf' }], also: ['frame-that-carries-you', 'speed-for-strength'] },
  { id: 'robot-finds-elbow', lab: 'robot', title: 'How a robot finds its elbow', level: 2, line: 'You think of the cup, not of your shoulder. A robot has to calculate it.',
    set: { mode: 'star', speed: 0.6, l1: 1.1, l2: 0.95, load: 10, damp: 0.08 },
    shots: [
      { title: 'Drawing a star', say: 'An arm with four joints draws a star in the air. It knows only where the tip should be. Which angle every joint needs, it has to work out, hundreds of times a second.', reset: true, cam: { az: 37, el: 19, dist: 1, turn: 2 }, show: ['x', 'err'], play: true, skip: 1, holds: r => r.err < 20 },
      { title: 'The easy direction', say: 'If the angles are known, the place of the tip is easy: add up the arms one after the other. But we want it the other way round, and there may be many answers, or none.', cam: { az: 60, el: 10, dist: 0.7, turn: 2 }, show: ['j', 'x'], secs: 13 },
      { title: 'Small steps', say: 'So the robot asks a simpler question. If I turn this joint a little, which way does the tip move? It does this for all joints, takes the best small step, and asks again.', cam: { az: 20, el: 24, dist: 0.8, turn: 2 }, show: ['err', 'man'], eq: '\\Delta q=J^{T}(JJ^{T}+\\lambda^2 I)^{-1}\\Delta x', secs: 13 },
      { title: 'Almost stretched out', say: 'This arm is too short for its circle. Near full stretch it can hardly move any farther out. The number for its dexterity falls, and the tip misses by {err:3} millimetres.', set: { mode: 'circle', l1: 0.6, l2: 0.5 }, reset: true, cam: { az: 90, el: 16, dist: 0.7, turn: 2 }, skip: 2, show: ['man', 'err'], chart: 'er', holds: r => r.err > 20 },
      { title: 'And the weight', say: 'With 80 kilograms in its hand, the shoulder has to hold {tq:3} newton metres. That is more than half of what a heavy lorry engine gives. Reach costs strength, for robots as for you.', set: { mode: 'wave', l1: 1.1, l2: 0.95, load: 80, speed: 0.4 }, reset: true, cam: { az: 80, el: 14, dist: 0.9, turn: 2 }, skip: 1, show: ['tq'], chart: 'tq', holds: r => r.tq > 900 },
    ],
    yours: { text: 'Drag the ball around. Find a place where the dexterity drops to nearly zero.', keys: ['mode', 'l1', 'l2', 'load'], set: { mode: 'drag', load: 10 } },
    deep: `The matrix $J$, the Jacobian, holds one column for each joint. The column tells how fast and in which direction the tip moves when that joint turns. For small steps

$$\\Delta x=J\\,\\Delta q$$

To find $\\Delta q$ you have to undo this. With more joints than directions there is a choice, and the formula in the film picks the smallest movement.

Trouble comes when the columns point the same way, as in a stretched arm. Then no combination of turns moves the tip outwards, and the plain formula asks for infinite speed. This is called a singularity. The small term $\\lambda$ keeps the numbers finite. The arm then lags a little behind instead of flinging itself about. The dexterity in the panel, $\\sqrt{\\det JJ^T}$, warns of it.

Your brain solves the same problem with an arm of seven joints. You can hold a door handle and still move your elbow up and down. That spare freedom is what allows you to reach around things. A child needs years to learn it. Try to touch your nose with your eyes closed: the brain uses signals from muscles and tendons, a sense of its own.

Industrial robots repeat a movement to within a few hundredths of a millimetre. What is still hard for them is what you do without a thought: grasping a soft strawberry from a full bowl.

The motors in this model are perfect. Real ones have play, friction and limits.`,
    ask: { q: 'You reach for something at the very end of your reach. Why is it hard to move your hand slightly outwards?', a: ['Because your muscles are tired', 'Because in a straight arm no joint movement carries the hand outwards', 'Because the hand is too heavy', 'Because the shoulder locks'], right: 1, why: 'Turning any joint of a stretched arm moves the hand sideways or back, never out. It is the same singularity that robots fear.' },
    src: [{ text: 'Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, Cambridge University Press', url: 'https://modernrobotics.northwestern.edu/' }, { text: 'Nakamura and Hanafusa 1986, Inverse kinematic solutions with singularity robustness for robot manipulator control, Journal of Dynamic Systems, Measurement and Control 108, 163', url: 'https://doi.org/10.1115/1.3143764' }], also: ['speed-for-strength', 'what-a-matrix-does'] },
  { id: 'speed-for-strength', lab: 'gears', title: 'Trading speed for strength', level: 1, line: 'Gears make nothing out of nothing. They swap one thing for another.',
    set: { z1: 16, z2: 32, m: 3, pa: 20, w: 20, bore: 12, rpm: 12, tq: 10, lines: false },
    shots: [
      { title: 'Two to one', say: 'A small gear with 16 teeth drives a large one with 32. When the small one has gone round twice, the large one has gone round once. The teeth do the counting.', reset: true, cam: { az: 19, el: 15, dist: 1, turn: 1.5 }, show: ['i', 'n2'], play: true, holds: r => r.i === 2 },
      { title: 'What you gain', say: 'The large gear turns at half the speed, but with twice the turning force: {t2:2} newton metres instead of 10. That is first gear in a car. Slow, and strong enough to climb a hill.', cam: { az: 40, el: 20, dist: 0.8, turn: 2 }, show: ['n2', 't2'], eq: 'P=\\tau\\,\\omega=\\text{constant}', holds: r => Math.abs(r.t2 - 20) < 0.01 },
      { title: 'The shape of a tooth', say: 'Look at the curved sides. It is the path of the end of a thread that you unwind from a cylinder. Leonhard Euler proposed it for gears in the eighteenth century.', set: { lines: true }, cam: { at: [0, 0, 0.3], az: 6, el: 8, dist: 0.35, turn: 1 }, secs: 13 },
      { title: 'Why that shape', say: 'With it, the two teeth always touch on one straight line, and the push always points the same way. So the second gear turns perfectly evenly, without jerks. Even if the axles are a little too far apart.', cam: { at: [0, 0, 0.3], az: -4, el: 4, dist: 0.28, turn: 0.8 }, show: ['cr'], secs: 14, holds: r => r.cr > 1.2 },
      { title: 'Clockwork', say: 'With 10 teeth driving 64, one pair divides the speed by {i:2}. A few pairs in a row are enough to turn the quick beat of a balance wheel into an hour hand.', set: { z1: 10, z2: 64, m: 1, w: 5, bore: 3, lines: false }, cam: { az: 19, el: 15, dist: 1, turn: 2 }, show: ['i', 'uc'], holds: r => r.i === 6.4 },
    ],
    yours: { text: 'Design a pair that makes the driven gear turn three times faster than the driver. What happens to its force?', keys: ['z1', 'z2', 'm'], set: { z1: 24, z2: 24, m: 2 } },
    deep: `Energy cannot be made. Leaving friction aside, the power that goes in comes out again. Power is torque times speed of rotation, so what one gains the other must lose:

$$\\frac{\\tau_2}{\\tau_1}=\\frac{\\omega_1}{\\omega_2}=\\frac{z_2}{z_1}$$

This is Archimedes' lever, bent into a circle.

The curve is called the involute. Two teeth of this shape touch along the line that is tangent to both base circles. The point of contact runs along this line at constant speed. The slope of the line is the pressure angle, 20 degrees in most gears today. The number called contact ratio says how many pairs of teeth share the load on average. It must be above one, or there would be moments when nothing pushes.

With too few teeth, the cutting tool eats into the foot of the tooth and weakens it. For 20 degrees the limit is about 17. Watches use other curves for this reason, or accept it.

Good gears lose only one or two percent of the power for each pair. That is why they are found in wind turbines, where they turn 15 rounds a minute into 1500, and in the gearbox of an electric screwdriver.

The oldest known gearwork is the Antikythera mechanism, found in a Greek shipwreck and made in the second or first century BC. Its bronze wheels with triangular teeth, thirty of which survive, showed the positions of Sun and Moon and predicted eclipses.

You can save these gears as a file and print them.`,
    ask: { q: 'You put a third gear between two others. How does it change the ratio between the first and the last?', a: ['It doubles it', 'It halves it', 'Not at all. It only reverses the direction', 'It depends on the size of the middle one'], right: 2, why: 'Tooth by tooth, the middle gear passes on exactly as many as it receives. Only the direction of turning is reversed once more.' },
    src: [{ text: 'Budynas and Nisbett, Shigley’s Mechanical Engineering Design, 11th edition, McGraw-Hill' }, { text: 'Freeth et al. 2006, Decoding the ancient Greek astronomical calculator known as the Antikythera Mechanism, Nature 444, 587', url: 'https://doi.org/10.1038/nature05357' }], also: ['robot-finds-elbow', 'bridges-of-triangles'] },
  { id: 'one-electron-two-slits', lab: 'quantum', title: 'One electron, two slits', level: 2, line: 'It arrives in one place. But its wave has been everywhere on the way.',
    set: { scene: 'double', E: 0.35, s: 3.2, d: 6, w: 1.5, V: 2, show: 'prob', h: 1.1 },
    shots: [
      { title: 'One electron', say: 'This hill is a single electron on its way. Where the hill is high, you would probably find it. As long as nobody looks, it is not in one place. It is this whole wave.', reset: true, cam: { az: 17, el: 30, dist: 1, turn: 1.5 }, show: ['lam', 'v'], play: true, speed: 0.3, secs: 9 },
      { title: 'Through both', say: 'It meets a wall with two gaps. Most of it bounces back. The rest goes through, not by the left gap or the right one, but through both.', cam: { az: 0, el: 36, dist: 0.75, turn: 1 }, show: ['T'], speed: 0.25, secs: 9 },
      { title: 'It meets itself', say: 'Behind the wall the two parts overlap and interfere, exactly like light. There are directions in which the electron will never be found, although each gap alone would allow them.', cam: { az: -14, el: 44, dist: 0.8, turn: 1 }, show: ['T'], chart: 'cut', speed: 0.25, secs: 10, holds: r => r.T > 1 },
      { title: 'One dot at a time', say: 'A detector never sees a wave. It clicks once, in one spot. Only after thousands of electrons, sent one by one, do the dots form stripes. Each knew nothing of the others.', cam: { az: 20, el: 30, dist: 0.9, turn: 1.5 }, chart: 'cut', play: false, secs: 14 },
      { title: 'If you look', say: 'Try to find out which gap it took, by whatever means, and the stripes vanish. The stripes have been seen with electrons, neutrons, atoms and even molecules of two thousand atoms. Nobody has caught nature cheating.', set: { show: 'phase' }, play: false, cam: { az: -30, el: 26, dist: 0.85, turn: 2 }, secs: 15 },
    ],
    yours: { text: 'Bring the gaps closer together or slow the electron down. What happens to the stripes?', keys: ['d', 'w', 'E'], set: { d: 4, E: 0.35, show: 'prob' } },
    deep: `Louis de Broglie suggested in 1924 that every moving thing has a wavelength:

$$\\lambda=\\frac{h}{m\\,v}$$

For the electron here it is about two nanometres. For a tennis ball it is $10^{-34}$ metres, which is why no one has seen a tennis ball interfere.

The wave obeys the equation that Erwin Schrödinger found in 1926:

$$i\\hbar\\,\\frac{\\partial\\psi}{\\partial t}=-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi$$

The laboratory solves it on a grid. What you see as height is $|\\psi|^2$, and Max Born's rule says that this is the probability of finding the electron. The colours in the other view show the phase, the position within the swing. It decides whether two parts add up or cancel.

Claus Jönsson did the experiment with electrons in 1961. In 1989 Akira Tonomura's group filmed the dots as they arrived one at a time. In 2019 molecules with about 2000 atoms were made to interfere in Vienna.

What does it mean? The calculations are undisputed and agree with every measurement. How to picture what happens between source and detector is disputed to this day. Some say that the wave is only our knowledge. Others say that it is real and that all outcomes happen. The experiments so far do not decide between them.

One thing is clear. "Looking" needs no human being. Any trace left in the surroundings, a single scattered photon, is enough to wash out the stripes.`,
    ask: { q: 'Electrons are sent through the two gaps one per hour. After a year, what does the screen show?', a: ['Two bright stripes behind the gaps', 'Many stripes, as with a strong beam', 'An even grey', 'Nothing'], right: 1, why: 'Each electron interferes with itself, not with others. The pattern appears however slowly they arrive.' },
    src: [{ text: 'Tonomura et al. 1989, Demonstration of single-electron buildup of an interference pattern, American Journal of Physics 57, 117', url: 'https://doi.org/10.1119/1.16104' }, { text: 'Fein et al. 2019, Quantum superposition of molecules beyond 25 kDa, Nature Physics 15, 1242', url: 'https://doi.org/10.1038/s41567-019-0663-9' }], also: ['light-two-slits', 'through-a-wall', 'atom-looks-like'] },
  { id: 'through-a-wall', lab: 'quantum', title: 'Through a wall it cannot climb', level: 2, line: 'Without this trick the Sun would hardly shine.',
    set: { scene: 'wall', E: 0.3, V: 0.45, a: 0.75, s: 4, show: 'prob', h: 1.1 },
    shots: [
      { title: 'A wall', say: 'An electron runs towards a wall. To get over it, it would need 0.45 electronvolts. It has 0.3. A ball in this situation would roll back, every single time.', reset: true, cam: { az: 17, el: 30, dist: 1, turn: 1.5 }, show: ['v', 'T'], play: true, speed: 0.3, secs: 9 },
      { title: 'Inside the wall', say: 'But the wave does not stop dead at the wall. It fades inside it, quickly but not at once. If the wall is thin enough, a little is left on the other side.', cam: { at: [0, 0, 0], az: 0, el: 24, dist: 0.6, turn: 1 }, show: ['T'], eq: 'T\\approx e^{-2\\kappa a}', speed: 0.25, secs: 11 },
      { title: 'It is through', say: 'And this little bit runs on as if nothing had happened. In {T:2} cases out of a hundred you will find the electron behind a wall it could never climb. This is tunnelling.', cam: { az: -20, el: 32, dist: 0.9, turn: 1.5 }, show: ['T'], chart: 'T', speed: 0.25, secs: 11, holds: r => r.T > 2 && r.T < 60 },
      { title: 'A thicker wall', say: 'Make the wall three times as thick, and it is practically over: {T:2} percent. The chance falls by a constant factor for each layer. Few effects in nature are so sensitive to distance.', set: { a: 2.2 }, reset: true, skip: 2.4, speed: 0.4, cam: { az: 17, el: 30, dist: 0.95, turn: 1.5 }, show: ['T'], chart: 'T', holds: r => r.T < 3 },
      { title: 'Seeing atoms', say: 'A microscope uses this. A needle hovers over a metal, and electrons tunnel across the gap. If it changes by the width of a tenth of an atom, the current doubles. So single atoms can be felt, and even moved.', cam: { az: 40, el: 22, dist: 0.8, turn: 2 }, play: false, secs: 14 },
    ],
    yours: { text: 'Raise the energy of the electron above the wall. Does it now always get across?', keys: ['E', 'V', 'a'], set: { E: 0.55, V: 0.45, a: 0.75 } },
    deep: `Inside the wall the wave falls off as $e^{-\\kappa x}$ with

$$\\kappa=\\frac{\\sqrt{2m(V-E)}}{\\hbar}$$

The mass stands under the root. For an electron and a missing half electronvolt, a wall of one nanometre lets through less than one percent. For a proton the number has more than a hundred zeros after the point. For a person and a real wall it is so small that writing it down would need more zeros than there are atoms in your body.

Two protons repel each other. At the heart of the Sun, at 15 million degrees, hardly any are fast enough to come close enough to fuse. They tunnel. Even so, a given proton waits for billions of years on average. A second hurdle slows it further: one of the two protons must turn into a neutron as they meet, which hardly ever happens. So the Sun burns slowly and not all at once.

George Gamow explained radioactivity in 1928 in the same way. The helium nucleus inside uranium knocks at its wall about $10^{21}$ times a second and needs four and a half billion years to get out.

Gerd Binnig and Heinrich Rohrer built the tunnelling microscope in 1981 and received the Nobel Prize five years later. In a flash drive, electrons are pushed through a thin layer of glass to store a bit.

If the electron has more energy than the wall is high, it can still be reflected. That is just as impossible for a ball. Waves do it at every change, as light does at a window pane.`,
    ask: { q: 'An electron has tunnelled through a wall. What energy does it have on the other side?', a: ['Less, since it lost some in the wall', 'The same as before', 'More, since it had to climb', 'None'], right: 1, why: 'It did not dig or climb. The energy is unchanged. Only the chance of finding it there is small.' },
    src: [{ text: 'Binnig, Rohrer, Gerber and Weibel 1982, Surface studies by scanning tunneling microscopy, Physical Review Letters 49, 57', url: 'https://doi.org/10.1103/PhysRevLett.49.57' }, { text: 'Griffiths and Schroeter, Introduction to Quantum Mechanics, 3rd edition, Cambridge University Press' }], also: ['one-electron-two-slits', 'why-stars-shine', 'uranium-to-lead'] },
  { id: 'butterfly', lab: 'attractors', title: 'The butterfly', level: 2, line: 'Three short equations that never repeat themselves, and never run away.',
    set: { sys: 'lorenz', a: 10, b: 14, c: 2.667, n: 1500, start: 'wide', speed: 1, path: true },
    shots: [
      { title: 'Weather in three numbers', say: 'In 1963 Edward Lorenz boiled the churning of warm air down to three numbers. Each point here is one possible state of this toy weather, moving through time.', reset: true, cam: { at: [0, -1.2, 0], az: 27, el: 13, dist: 0.62, turn: 3 }, play: true, speed: 0.5, show: ['spread'] },
      { title: 'Calm', say: 'With gentle heating all of them settle. Wherever they start, they spiral into one of two points and stay there. The air rolls evenly, clockwise or the other way round.', cam: { at: [0, -1.2, 0], az: 50, el: 10, dist: 0.5, turn: 3 }, skip: 2, speed: 0.5, show: ['spread'] },
      { title: 'More heat', say: 'Turn up the heating, and there is no rest any more. A path circles one wing a few times, jumps to the other, comes back. It never crosses itself and never repeats.', set: { b: 28, start: 'blob', n: 1 }, reset: true, cam: { az: 20, el: 12, dist: 0.95, turn: 3 }, skip: 10, secs: 14, show: ['ly'] },
      { title: 'The same start, almost', say: 'Now fifteen hundred points in a cloud smaller than a pinhead. For a while they travel as one. Then the cloud is stretched, folded, and soon it is everywhere. The forecast is dead.', set: { n: 1500 }, reset: true, cam: { az: 60, el: 14, dist: 0.95, turn: 2 }, show: ['spread', 'dbl'], chart: 's', secs: 18, skip: 6, holds: r => r.ly > 0.7 },
      { title: 'And yet a shape', say: 'What stays predictable is the shape. All of them end up on the butterfly. We cannot say what the weather will be in a month, but we can say what kinds of weather there are. That is climate.', cam: { az: 100, el: 16, dist: 1, turn: 4 }, skip: 12, show: ['spread'], secs: 14 },
    ],
    yours: { text: 'Search for the value of the heating at which calm turns into chaos. It lies between 14 and 28.', keys: ['b', 'start', 'n'], set: { b: 24, n: 1500, start: 'wide' } },
    deep: `The equations are

$$\\dot x=\\sigma(y-x),\\quad\\dot y=x(\\rho-z)-y,\\quad\\dot z=xy-\\beta z$$

$x$ is the speed of the rolling air, $y$ and $z$ describe differences in temperature. $\\rho$ stands for the heating.

Lorenz had a computer print out a run, and one day he wanted to see a part of it again. He typed in the numbers from the paper, 0.506 instead of 0.506127. The new run followed the old one for a while and then went its own way. He first suspected a broken valve.

The errors grow by a factor of $e^{0.9}$ in each unit of time, so they double about every 0.75 units. That is the largest Lyapunov exponent, which the laboratory measures from the paths themselves.

The object is strange indeed. It has no volume and yet is more than a surface. Its dimension is about 2.06. Look at it closely, and you find layers within layers, like a pastry folded without end. Only in 1999 did Warwick Tucker prove that it really exists and is not an artefact of computers.

The word "butterfly effect" comes from the title of a talk in 1972: "Does the flap of a butterfly's wings in Brazil set off a tornado in Texas?" Lorenz did not say yes. He said that if it can set one off, it can equally well prevent one.

Weather services now run fifty forecasts at a time from slightly different starts. When they stay together, the forecast is reliable. When they fly apart, it is not.`,
    ask: { q: 'Weather cannot be predicted beyond about two weeks. Does that mean that climate cannot be predicted either?', a: ['Yes, climate is just long weather', 'No. The path is unpredictable, but the set of states and how often each occurs can be calculated', 'Only for the tropics', 'Yes, unless we get faster computers'], right: 1, why: 'Nobody can say what a die will show, but the average of many throws is certain. Changing the heating changes the shape of the butterfly.' },
    src: [{ text: 'Lorenz 1963, Deterministic nonperiodic flow, Journal of the Atmospheric Sciences 20, 130', url: 'https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2' }, { text: 'Tucker 1999, The Lorenz attractor exists, Comptes Rendus de l’Académie des Sciences 328, 1197', url: 'https://doi.org/10.1016/S0764-4442(99)80439-X' }], also: ['order-then-chaos', 'seventy-years-of-air'] },
  { id: 'magnet-makes-up-its-mind', lab: 'ising', title: 'How a magnet makes up its mind', level: 2, line: 'Each tiny magnet looks only at its four neighbours. Together they take a side.',
    set: { T: 4, h: 0, n: '256', start: 'hot', relief: 0.12 },
    shots: [
      { title: 'Hot and undecided', say: 'Sixty-five thousand tiny magnets, each pointing up or down. Each would like to point like its neighbours. But it is hot, and heat keeps knocking them over. There is no order.', reset: true, cam: { az: 16, el: 51, dist: 1, turn: 1.5 }, skip: 2, show: ['m', 'E'], play: true, holds: r => Math.abs(r.m) < 0.08 },
      { title: 'At the edge', say: 'Now cooler, at a very special temperature. Patches of all sizes appear, from single magnets to whole continents. Zoom in or out, and it looks the same. It cannot decide.', set: { T: 2.27 }, reset: true, cam: { az: 0, el: 64, dist: 0.8, turn: 1 }, skip: 25, show: ['tc', 'm', 'E'], secs: 14 },
      { title: 'A choice', say: 'Below that point the crowd wants to take one side. Two camps fight along their borders, small islands are swallowed, the larger ones grow. Which side wins is pure chance.', set: { T: 1.4 }, reset: true, cam: { az: 20, el: 46, dist: 0.85, turn: 1.5 }, skip: 1, show: ['m'], chart: 'm', secs: 15 },
      { title: 'Decided', say: 'Here all began on one side, and the crowd holds together. Heat flips single ones, but the neighbours turn them back. {m:3} is almost the full strength of one. This is a magnet.', set: { T: 1.8, start: 'cold' }, reset: true, cam: { az: 30, el: 40, dist: 0.9, turn: 1.5 }, skip: 5, show: ['m', 'on'], chart: 'on', holds: r => Math.abs(r.m) > 0.9 },
      { title: 'Turning it round', say: 'Push gently from outside in the other direction. For a while nothing happens. Then somewhere a patch large enough forms by chance, and it runs through the whole crowd.', set: { T: 1.9, h: -0.08 }, reset: true, cam: { az: 0, el: 56, dist: 0.9, turn: 1 }, show: ['m'], chart: 'm', secs: 15, holds: r => r.m < 0 },
    ],
    yours: { text: 'Find the temperature at which the order disappears. Theory says 2.269.', keys: ['T', 'h', 'start'], set: { T: 2, h: 0, start: 'cold' } },
    deep: `The rule is as simple as can be. Two neighbours that point the same way save an energy $J$:

$$E=-J\\sum_{\\langle ij\\rangle}s_is_j-h\\sum_is_i$$

In each step one magnet is picked, and it is flipped if that saves energy. If it costs energy $\\Delta E$, it is flipped with the chance $e^{-\\Delta E/T}$. This recipe by Nicholas Metropolis and others from 1953 is one of the most used algorithms of all.

Ernst Ising solved the case of a single row in 1924 and found no magnet at any temperature. He concluded wrongly that the same would be true in two dimensions. Lars Onsager calculated the flat case exactly in 1944, one of the great feats of theoretical physics:

$$T_c=\\frac{2J}{\\ln(1+\\sqrt2)}\\approx2.269\\,J$$

In three dimensions nobody has an exact solution to this day.

Iron loses its magnetism at 770 degrees Celsius. Pierre Curie studied this in 1895. Heat a magnet over a flame, and it lets go of the nail.

What makes the model so important is that details do not matter near the critical point. Liquids at their critical point follow exactly the same numbers as magnets of this up-or-down kind, although they have nothing else in common. Kenneth Wilson explained why in 1971.

It has been used, with more or less right, for opinions in a crowd, for forest cover and for networks of nerve cells. It is always the same question: when does a whole take a side, if everyone looks only at their neighbours?`,
    ask: { q: 'You cool a hot magnet to well below the critical point, with no field from outside. Which way will it point?', a: ['Always up', 'Always north', 'One way or the other, by chance', 'It stays without direction'], right: 2, why: 'The rule treats both directions alike. The result does not. Small chance differences are amplified. Physicists call this broken symmetry.' },
    src: [{ text: 'Onsager 1944, Crystal statistics I: a two-dimensional model with an order-disorder transition, Physical Review 65, 117', url: 'https://doi.org/10.1103/PhysRev.65.117' }, { text: 'Metropolis et al. 1953, Equation of state calculations by fast computing machines, Journal of Chemical Physics 21, 1087', url: 'https://doi.org/10.1063/1.1699114' }], also: ['what-melting-is', 'spots-draw-themselves'] },
  { id: 'near-light-speed', lab: 'relativity', title: 'What you would see near the speed of light', level: 2, line: 'The stars would crowd together in front of you, and turn blue.',
    set: { scene: 'stars', b: 0, dop: true, beam: true, dist: '4.2465' },
    shots: [
      { title: 'Standing still', say: 'You sit in a spaceship at rest and look ahead. These are the real stars, with their real colours. Remember where they are.', cam: { dist: 1, turn: 0 }, show: ['g', 'side'], holds: r => Math.abs(r.g - 1) < 0.001 },
      { title: 'Half the speed of light', say: 'Now half the speed of light. Stars that were beside you have moved forwards. It is like running through rain that falls straight down: it seems to come from the front.', ramp: { b: [0, 0.5] }, cam: { dist: 1, turn: 0 }, show: ['side', 'front', 'dop'], secs: 14, holds: r => Math.abs(r.side - 60) < 1 },
      { title: 'Blue ahead, red behind', say: 'At 95 percent the light from ahead arrives {dop:2} times as fast in its swing. Red stars turn white and blue. Behind you there is almost nothing left to see.', ramp: { b: [0.5, 0.95] }, cam: { dist: 1, turn: 0 }, show: ['dop', 'back', 'front'], chart: 'ab', secs: 14, holds: r => r.dop > 6 },
      { title: 'Through the gates', say: 'An avenue of gates at 90 percent. They look bent, and you see their far sides. That is not because they are bent. Light from different corners left at different times.', set: { scene: 'street', b: 0.9 }, cam: { dist: 1, turn: 0 }, play: true, secs: 13 },
      { title: 'And your clock', say: 'At 99.5 percent the nearest star is {home:3} years away for the people at home. On your own clock the trip takes {ship:2} years. Both are right. Time is not the same for all.', set: { scene: 'stars', b: 0.995 }, cam: { dist: 1, turn: 0 }, show: ['g', 'ship', 'home'], chart: 'g', secs: 14, holds: r => r.ship < 0.5 && r.home > 4.2 },
    ],
    yours: { text: 'How fast must you go to reach the star Betelgeuse, 548 light-years away, within a human life by your own clock?', keys: ['b', 'dist'], set: { b: 0.9, dist: '548' } },
    deep: `Everything follows from two sentences that Albert Einstein wrote down in 1905. The laws of nature are the same for everyone who moves steadily. And light always has the same speed, no matter who measures it.

If both are true, time and length must give way. A moving clock runs slow by the factor

$$\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}$$

At the speed of a jet plane it differs from one by less than a millionth of a millionth, and it has been measured by flying atomic clocks around the world. Without a correction for such effects, satellite navigation would be wrong by kilometres within a day.

The crowding of the stars is called aberration:

$$\\cos\\theta'=\\frac{\\cos\\theta+\\beta}{1+\\beta\\cos\\theta}$$

James Bradley explained it in 1728. Due to the motion of the Earth at 30 kilometres per second all stars trace tiny ellipses of 20 seconds of arc each year.

For half a century textbooks said that a fast cube would look flattened. In 1959 Roger Penrose and James Terrell showed that it looks turned instead. We never see a thing as it is at one moment, but as the light that reaches us together.

The increase in brightness ahead would be enormous. Here it has been softened, or the picture would be white. At a speed like this, even the thin gas between the stars would hit the ship as deadly radiation. No known engine comes close.`,
    ask: { q: 'You race past a friend at almost the speed of light. Whose clock runs slow?', a: ['Yours, for both of you', 'Your friend’s, for both of you', 'Each sees the other’s clock run slow', 'Neither'], right: 2, why: 'Motion is relative, so the effect must be the same for both. The difference becomes real only when one of you turns round and comes back.' },
    src: [{ text: 'Einstein 1905, Zur Elektrodynamik bewegter Körper, Annalen der Physik 322, 891', url: 'https://doi.org/10.1002/andp.19053221004' }, { text: 'Terrell 1959, Invisibility of the Lorentz contraction, Physical Review 116, 1041', url: 'https://doi.org/10.1103/PhysRev.116.1041' }, { text: 'Hafele and Keating 1972, Around-the-world atomic clocks: observed relativistic time gains, Science 177, 168', url: 'https://doi.org/10.1126/science.177.4044.168' }], also: ['light-goes-round', 'light-two-slits'] },
  { id: 'why-stars-shine', lab: 'nuclei', title: 'Why stars shine and reactors work', level: 2, line: 'Two opposite processes, one reason: iron is where everything wants to be.',
    set: { view: 'valley', chain: 'none', up: 'bind', stable: true },
    shots: [
      { title: 'A map of all nuclei', say: 'Each column is one kind of atomic nucleus, 2938 of them. Neutrons grow in one direction, protons in the other. The height shows how tightly it is held together.', cam: { az: 30, el: 50, dist: 1, turn: 2 }, show: ['fe'], tags: [['Light', 'Helium-4'], ['Heavy', 'Uranium-238']] },
      { title: 'The summit', say: 'The highest point is here, near iron, with {fe:3} million electronvolts for each particle. Hardly anything is held more tightly. From both sides the ground slopes up towards it.', cam: { at: 'Iron-56', az: 10, el: 34, dist: 0.6, turn: 3 }, show: ['fe'], tags: [['Iron', 'Iron-56']], chart: 'be', holds: r => Math.abs(r.fe - 8.79) < 0.01 },
      { title: 'From the light side', say: 'Down here is hydrogen, held by nothing at all. Join four of its nuclei into helium, and you climb a steep cliff, up to {he:3}. The energy set free is what the Sun lives on.', cam: { at: 'Helium-4', az: -30, el: 28, dist: 0.5, turn: 3 }, show: ['he'], chart: 'be', eq: 'E=\\Delta m\\,c^2', secs: 14, holds: r => r.he > 7 && r.he < 7.1 },
      { title: 'From the heavy side', say: 'At the other end is uranium with {u:3}. Split it into two halves, and both land higher up. The gain per particle is small, but uranium has more than two hundred of them. That drives a reactor.', cam: { at: 'Uranium-238', az: 80, el: 30, dist: 0.6, turn: 3 }, show: ['u'], chart: 'be', secs: 14, holds: r => r.u < r.fe - 1 },
      { title: 'Why iron ends it', say: 'So fusion pays up to iron, and splitting pays only for much heavier nuclei. A star that has made iron in its core has reached the end. No step in any direction would give it energy. It collapses.', cam: { az: 40, el: 60, dist: 0.95, turn: 3 }, show: ['he', 'fe', 'u'], chart: 'be' },
    ],
    yours: { text: 'Click a few columns. Which nucleus lighter than iron is held more tightly than its neighbours?', keys: ['up', 'stable'] },
    deep: `Weigh a nucleus and compare it with its parts. It is always a little too light. The missing mass is the energy that was given off when it formed, by Einstein's formula. Dividing it by the number of particles gives the height on this map.

The shape has a simple cause. The strong force holds neighbours together, but it reaches no farther than the next one or two. So the binding for each particle soon levels off. The electric push between protons reaches across the whole nucleus and grows with its size. In small nuclei the surface costs energy, in large ones the charge. In between lies the best size.

Turning one gram of hydrogen into helium sets free about 640 billion joules, as much as burning fifteen tonnes of oil. Splitting a gram of uranium-235 gives some 80 billion.

To fuse, two nuclei must touch, although they repel each other. That takes more than ten million degrees and a good deal of tunnelling. In stars, gravity holds the hot gas. On Earth, magnets or lasers must do it. In December 2022 a laser experiment in California got more energy out of a fuel pellet than the light had put in, though far less than the lasers had drawn from the grid.

Strictly speaking nickel-62 is held slightly more tightly than iron-56. But iron has the smallest mass per particle, and stars end up there.

All values come from the international mass evaluation of 2020.`,
    ask: { q: 'Could you gain energy by splitting helium into hydrogen?', a: ['Yes, like uranium', 'No, it would cost exactly what fusion gives', 'Yes, but only at high temperature', 'Only in a star'], right: 1, why: 'Hydrogen lies lower on the map than helium. Going down costs energy. Otherwise you could fuse and split in turn and get energy from nothing.' },
    src: [{ text: 'Wang et al. 2021, The AME 2020 atomic mass evaluation (II), Chinese Physics C 45, 030003', url: 'https://doi.org/10.1088/1674-1137/abddaf' }, { text: 'Abu-Shawareb et al. 2024, Achievement of target gain larger than unity in an inertial fusion experiment, Physical Review Letters 132, 065102', url: 'https://doi.org/10.1103/PhysRevLett.132.065102' }], also: ['uranium-to-lead', 'how-a-star-explodes', 'life-of-the-sun'] },
  { id: 'uranium-to-lead', lab: 'nuclei', title: 'From uranium to lead', level: 2, line: 'Fourteen steps. One takes billions of years, one is over long before you can blink.',
    set: { view: 'valley', chain: 'u238', up: 'deep', stable: true },
    shots: [
      { title: 'A valley', say: 'Again the map of all nuclei, but turned over. The stable ones lie at the bottom of a long valley. Everything on its slopes is radioactive and sooner or later rolls down.', reset: true, play: false, cam: { az: 30, el: 56, dist: 1, turn: 2 }, show: ['now', 'hl'] },
      { title: 'Uranium at the far end', say: 'Uranium-238 sits high at the end of the valley. Half of it decays in {hl}, about the age of the Earth. So half of what was there at the beginning is still in the ground.', reset: true, play: false, cam: { at: 'Uranium-238', az: 60, el: 40, dist: 0.55, turn: 3 }, show: ['now', 'hl', 'how'], holds: r => r.now === 'U-238' },
      { title: 'Down the steps', say: 'It throws out a helium nucleus and jumps two places down on both sides. Then an electron leaves, and a neutron becomes a proton. Zigzag, step by step, it keeps to the valley.', play: true, cam: { at: 'Atom', az: 40, el: 46, dist: 7, turn: 2 }, show: ['now', 'how', 'q'], secs: 16, speed: 0.74 },
      { title: 'A gas in the cellar', say: 'One step on the way is radon, a gas. It seeps out of rock into cellars and is half gone after 3.8 days. In many countries it is the second most common cause of lung cancer, after smoking. Airing helps.', cam: { at: 'Atom', az: 70, el: 40, dist: 6, turn: 2 }, show: ['now', 'sum'], speed: 0.05, secs: 13, holds: r => /^Rn/.test(r.now) },
      { title: 'A clock for the Earth', say: 'At last it is lead, and there it stays. Compare how much uranium and how much lead a crystal holds, and you know its age. The oldest crystals on Earth are 4.4 billion years old.', cam: { az: 20, el: 50, dist: 0.8, turn: 2 }, skip: 15.2, play: false, show: ['now', 'sum'], holds: r => /^Pb-206/.test(r.now) },
      { title: 'Half, and half again', say: 'Nobody can say when one atom will decay. But of a thousand, half are gone after one half-life, half of the rest after another. This is carbon-14, the clock of archaeologists.', set: { view: 'crowd', kind: 'c14' }, reset: true, cam: { dist: 1, turn: 2 }, show: ['time', 'left', 'law'], chart: 'n', secs: 14 },
    ],
    yours: { text: 'Pick technetium-99m, which hospitals use. How much is left after a day?', keys: ['view', 'kind', 'pace'], set: { view: 'crowd', kind: 'tc99m' } },
    deep: `Decay has no memory. An atom of uranium that is four billion years old is exactly as likely to decay in the next second as a fresh one. From this alone follows the law

$$N(t)=N_0\\,2^{-t/T_{1/2}}$$

An alpha particle is a helium nucleus: two protons, two neutrons. In beta decay a neutron turns into a proton, and an electron and an antineutrino fly away. Heavy nuclei need more neutrons than protons to hold together. After an alpha step there are too many neutrons left for the smaller nucleus, so beta steps follow to correct it.

Alpha particles are stopped by a sheet of paper, or by the dead outer layer of your skin. Inside the lungs there is no such layer. That is what makes radon dangerous.

Clair Patterson used lead from a meteorite in 1956 to find the age of the Earth, 4.55 billion years. The number has hardly changed since. In doing so he noticed lead everywhere in his laboratory, traced it to petrol, and fought for decades to have it removed.

Carbon-14 has a half-life of 5700 years and is good for the last 50 000 years or so. Its amount in the air has not always been the same, so dates are corrected with tree rings.

The heat of all these decays, along with thorium and potassium, supplies about half of the heat that flows out of the Earth. It helps to move continents.

The half-lives come from the published nuclide tables. The time between the steps in the film is not to scale.`,
    ask: { q: 'A sample has a half-life of one day. How much is left after three days?', a: ['Nothing', 'A third', 'An eighth', 'A sixth'], right: 2, why: 'Half, then half of that, then half again: one half times one half times one half is one eighth.' },
    src: [{ text: 'Patterson 1956, Age of meteorites and the Earth, Geochimica et Cosmochimica Acta 10, 230', url: 'https://doi.org/10.1016/0016-7037(56)90036-9' }, { text: 'World Health Organization, Radon: fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/radon-and-health' }], also: ['why-stars-shine', 'through-a-wall', 'inside-the-earth'] },
  { id: 'shapes-of-sound', lab: 'drum', title: 'The shapes of sound', level: 1, line: 'Sprinkle sand on a drum, and it draws you what you hear.',
    set: { kind: 'drum', how: 'one', m: 0, n: 1, at: 0.35, f0: 110, sand: false, slow: 100, fade: false },
    shots: [
      { title: 'The lowest tone', say: 'The skin of a drum, slowed down a hundred times. In its simplest motion it goes up and down as a whole. This gives the lowest tone it has, {f:3} beats a second.', reset: true, cam: { az: 24, el: 24, dist: 1, turn: 2 }, show: ['f'], play: true, holds: r => r.ratio === 1 },
      { title: 'Parts against each other', say: 'But a skin can do more. Here it is divided. While one part goes up, its neighbour goes down. The lines between them stand still. Every such pattern has its own tone.', set: { m: 2, n: 1 }, reset: true, cam: { az: 40, el: 30, dist: 0.95, turn: 2 } },
      { title: 'Sand shows the lines', say: 'Sprinkle sand on it. Where the skin moves, the grains are thrown about, until they reach a line that is still. Ernst Chladni toured Europe with such figures, and Napoleon was impressed.', set: { m: 3, n: 2, sand: true }, reset: true, cam: { az: 10, el: 58, dist: 0.95, turn: 1.5 }, skip: 10, secs: 13 },
      { title: 'One stroke, many patterns', say: 'Hit it with a stick, and it does all of this at once: {num} patterns, each with its own strength. What you see is their sum. Your ear takes them apart again.', set: { how: 'hit', at: 0.35, sand: false }, reset: true, cam: { az: 24, el: 26, dist: 1, turn: 2 }, show: ['num', 'loud'], chart: 'spec', secs: 13, holds: r => r.num > 20 },
      { title: 'Why it does not sing', say: 'On a string the tones are neat multiples: two, three, four times. On a drum the second is {ratio:4} times the first. They do not blend, and we hear a thud rather than a note.', cam: { az: 50, el: 20, dist: 0.9, turn: 2 }, show: ['ratio', 'f'], chart: 'spec', holds: r => Math.abs(r.ratio - 1.593) < 0.002 },
    ],
    yours: { text: 'Strike the drum exactly in the middle, then near the edge. Which patterns are missing?', keys: ['how', 'at', 'm', 'n', 'sand'], set: { how: 'hit', at: 0.02 } },
    deep: `The height $u$ of the skin obeys the wave equation

$$\\frac{\\partial^2u}{\\partial t^2}=c^2\\,\\nabla^2u$$

with the edge held still. Its solutions on a round skin are patterns with $m$ straight lines and $n$ circles at rest, built from Bessel functions. The tones are proportional to the zeros of these functions: 1, 1.593, 2.136, 2.295, 2.653 and so on. No simple ratios.

Some drums do sing. The makers of the Indian tabla load the middle of the skin with a paste of iron powder and flour, and this pulls the first few tones close to whole multiples. In kettledrums the air that the skin has to push does a similar job. C. V. Raman studied the Indian drums.

Sophie Germain won a prize of the Paris Academy in 1816 for the first theory of Chladni's figures on plates. As a woman she had not been allowed to study at the École Polytechnique, and had once written to other mathematicians under a man's name.

Mark Kac asked in 1966: can you hear the shape of a drum? If you know all its tones, do you know its outline? In 1992 the answer was found: no. There are two different shapes, with corners, that sound exactly the same.

Patterns of this kind are everywhere. The electron in an atom vibrates in three dimensions, and its clouds are the figures of a drum with no skin. The Sun rings in millions of patterns, and from its tones we know its inside.

The skin here has no stiffness of its own, and the push of the air is left out.`,
    ask: { q: 'You strike a drum exactly in the middle. Which patterns cannot sound?', a: ['Those with a line at rest through the middle', 'Those with circles', 'The lowest one', 'All of them sound'], right: 0, why: 'A pattern that stands still in the middle cannot be started there. That is why drummers strike off centre for a fuller sound.' },
    src: [{ text: 'Rossing and Fletcher, Principles of Vibration and Sound, 2nd edition, Springer' }, { text: 'Gordon, Webb and Wolpert 1992, One cannot hear the shape of a drum, Bulletin of the American Mathematical Society 27, 134', url: 'https://doi.org/10.1090/S0273-0979-1992-00289-6' }], also: ['string-sounds', 'atom-looks-like'] },
  { id: 'string-sounds', lab: 'drum', title: 'Why a string sounds like a string', level: 1, line: 'A guitar and a flute play the same note. You hear at once which is which.',
    set: { kind: 'string', how: 'one', m: 0, n: 1, at: 0.2, f0: 110, sand: false, slow: 100, fade: false },
    shots: [
      { title: 'The whole string', say: 'A guitar string, slowed down a hundred times. Its simplest motion is one single arch. This is the A string: 110 times up and down each second.', reset: true, cam: { az: 14, el: 14, dist: 1, turn: 1.5 }, show: ['f'], play: true, holds: r => Math.abs(r.f - 110) < 0.5 },
      { title: 'In thirds', say: 'It can also swing in halves, thirds, quarters. Always in whole parts, because both ends are held. In thirds it is three times as fast. The two points in between stay still.', set: { n: 3 }, reset: true, cam: { az: 0, el: 10, dist: 0.95, turn: 1.5 } },
      { title: 'A pluck', say: 'Pull the string to one side and let go. What you get is no arch at all. The corner splits in two. They run apart, bounce off the ends and come back. Real strings do this, too fast to see.', set: { how: 'hit', at: 0.2 }, reset: true, cam: { az: 10, el: 12, dist: 0.95, turn: 1.5 }, secs: 13 },
      { title: 'A recipe', say: 'This jagged motion is made of many simple ones at once, in fixed amounts. The graph is the recipe. Two times, three times, four times the lowest tone. This is what makes the sound of a string.', cam: { az: 24, el: 16, dist: 0.9, turn: 1.5 }, chart: 'spec', show: ['num'], secs: 14 },
      { title: 'Pluck it in the middle', say: 'Now pluck it exactly in the middle. Every second tone is missing, and it sounds hollow, almost like a clarinet. The note is the same. The colour has changed.', set: { at: 0.5 }, reset: true, cam: { az: 14, el: 14, dist: 1, turn: 1.5 }, chart: 'spec', show: ['f'], secs: 13 },
    ],
    yours: { text: 'Turn on the fading and listen. Then move the place where you pluck towards the end of the string.', keys: ['at', 'f0', 'fade', 'n'], set: { how: 'hit', at: 0.1, fade: true } },
    deep: `Pythagoras is said to have found that strings with lengths in simple ratios sound well together. Marin Mersenne added the full rule in 1636:

$$f=\\frac1{2L}\\sqrt{\\frac{F}{\\mu}}$$

Shorter, tighter and lighter strings sound higher. All three are used on a guitar: frets shorten, pegs tighten, and the low strings are wound with metal to make them heavy.

Jean le Rond d'Alembert described the string as two waves that run in opposite directions, in 1747. Daniel Bernoulli described it as a sum of simple swings. They argued for years. Both were right. That every shape can be built from simple swings was shown by Joseph Fourier, while he was thinking about heat.

For a string plucked at the fraction $p$ of its length, the strength of the $n$-th tone is

$$a_n\\propto\\frac{\\sin(n\\pi p)}{n^2}$$

At $p=\\tfrac12$ all even ones vanish. Near the bridge the high ones become stronger, and the sound becomes sharp and bright. Guitarists use this all the time.

The same mathematics compresses music and pictures. An MP3 file stores which tones are in each short moment and leaves out those that you would not hear.

Your inner ear does it with a membrane that is stiff at one end and soft at the other. Each place answers to one pitch. What reaches your brain is already the recipe.

Real strings are a little stiff, so their high tones are slightly too high. Piano tuners allow for it.`,
    ask: { q: 'A guitarist touches the string lightly exactly in the middle and plucks it near the end. What sounds?', a: ['Nothing', 'The octave above', 'A lower note', 'The same note, only softer'], right: 1, why: 'The finger stops every motion that moves the middle. The lowest one left has two halves and twice the frequency. That is an octave.' },
    src: [{ text: 'Rossing and Fletcher, Principles of Vibration and Sound, 2nd edition, Springer' }, { text: 'Feynman, Leighton and Sands, The Feynman Lectures on Physics, volume I, chapter 50: Harmonics', url: 'https://www.feynmanlectures.caltech.edu/I_50.html' }], also: ['shapes-of-sound', 'pendulum-keeps-time', 'wires-sing'] },
] satisfies Topic[]
