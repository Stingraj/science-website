import { S } from '@/theory/sources'
import type { Topic } from './types'
const x = String.raw
/** Films on the foundations of physics, from a gliding puck to the Higgs field. They belong to the chapters in src/theory. */
const films: Topic[] = [
  { id: 'keeps-moving', lab: 'rink', title: 'Motion needs no push', level: 1, line: 'Leave a moving thing alone and it goes on for ever. What stops it is always something.',
    set: { view: 'glide', v0: 2, F: 0, m: 1, mu: 0 },
    shots: [
      { title: 'A puck on perfect ice', say: 'This puck slides on ice without any friction. Nothing pushes it and nothing holds it back. It leaves a mark every half second.', reset: true, cam: { turn: 1.5 }, show: ['v', 'x'], holds: r => Math.abs(r.v - 2) < 1e-9 },
      { title: 'Equal steps', say: 'The marks are equally far apart. The speed stays at {v:1} metres per second, and it will still be the same tomorrow. No engine is needed to keep going.', cam: { az: 5, el: 62, dist: 1.05 }, show: ['v', 'net'], chart: 'v', holds: r => r.net === 0 && r.a === 0 },
      { title: 'So why does everything stop?', say: 'Now the ice gets a little rough. Friction is a force, and it points backwards. The marks crowd together until the puck stands still.', set: { v0: 4, mu: 0.06 }, reset: true, cam: { az: 25, el: 24, dist: 1.1, turn: 1 }, show: ['v', 'net', 'x'], chart: 'v', secs: 11, holds: r => r.net < 0 || r.v === 0 },
      { title: 'Rest is nothing special', say: 'Without friction again, seen by someone gliding along at the same speed, the puck would simply be at rest. No experiment can tell steady motion from standing still.', set: { v0: 2, mu: 0 }, reset: true, cam: { az: 90, el: 14, dist: 0.8 }, show: ['v'], holds: r => r.a === 0 },
    ],
    yours: { text: 'Let the puck start with 5 metres per second and make it stop after about 25 metres. Which friction do you need?', keys: ['v0', 'mu'], set: { v0: 5, mu: 0.02 } },
    deep: x`For two thousand years people followed Aristotle: a thing moves only while something moves it. That is what a cart, a boat and a rolling stone seem to show. Galileo looked at the exceptions. A ball that rolls down one slope climbs the next almost as high as it started. Make the second slope flatter, and the ball travels farther. Make it level, and there is no reason for the ball ever to stop.

Newton made this his **first law**: without a force a body keeps its speed and its direction. On Earth we rarely see it, because friction and air are everywhere. In space it is plain. The probe Voyager 1 left the planets behind in 1980 and still flies on at about 17 kilometres each second, with no engine running.

The law also says something deep about rest. If steady motion needs no cause, then rest is just steady motion with the speed zero, seen from a suitable place. This is the first step towards relativity.`,
    ask: { q: 'A probe far from every star switches its engine off. What happens?', a: ['It slows down and stops', 'It keeps its speed and direction', 'It slowly speeds up'], right: 1, why: 'Slowing down is a change of speed, and a change of speed needs a force. Far from everything there is none worth speaking of.' },
    src: [S.phys1, S.feynman], also: ['push-and-mass', 'round-dish'] },

  { id: 'push-and-mass', lab: 'rink', title: 'What a push really does', level: 1, line: 'A force does not make speed. It changes speed, a little more every second.',
    set: { view: 'glide', v0: 0, F: 1, m: 1, mu: 0 },
    shots: [
      { title: 'A steady push', say: 'The puck starts at rest, and the red arrow pushes it with a steady force of one newton, about the weight of a small apple. Watch the marks spread out.', reset: true, cam: { turn: 1 }, show: ['v', 'a'], chart: 'v', holds: r => Math.abs(r.a - 1) < 1e-9 },
      { title: 'More speed every second', say: 'The push is always the same, but the speed is not: it grows by {a:1} metre per second, every second. The graph is a straight line.', cam: { az: 8, el: 55, dist: 1.1 }, show: ['v', 'a', 'x'], chart: 'v' },
      { title: 'Four times the mass', say: 'Now the puck has four times the mass and gets the same push. Its speed grows only a quarter as fast. Mass is how hard it is to change a thing’s motion.', set: { m: 4 }, reset: true, cam: { az: 20, el: 22, dist: 0.9 }, show: ['v', 'a'], chart: 'v', holds: r => Math.abs(r.a - 0.25) < 1e-9, eq: 'a = \\frac{F}{m}' },
      { title: 'Pushing backwards', say: 'It starts at four metres per second and is pushed backwards. It slows, stands for an instant, and comes back. At that instant the speed is zero, but the push is not.', set: { m: 1, v0: 4, F: -1 }, reset: true, cam: { az: -15, el: 30, dist: 1.2 }, show: ['v', 'a'], chart: 'v', secs: 12, holds: r => Math.abs(r.a + 1) < 1e-9 },
    ],
    yours: { text: 'Set the mass to 5 kilograms and find the push that makes it speed up by half a metre per second each second.', keys: ['F', 'm'], set: { v0: 0, F: 1, m: 5 } },
    deep: x`Newton’s **second law** is the most used sentence of physics:

$$F = m\,a$$

The force $F$ is measured in newtons, the mass $m$ in kilograms, and the acceleration $a$ in metres per second, per second. The important word is *change*. A force does not belong to a speed; it belongs to a change of speed. That is why you feel pressed into your seat when a train starts, and feel nothing at all at three hundred kilometres an hour on a straight track.

Turn the law round and it becomes a machine for predicting the future. Know the forces, and you know the acceleration. Know the acceleration, and you know the speed a moment later. Know the speed, and you know the place a moment later. Then do it again. Almost every simulation on this site, from the planets to the bridges, is this loop running millions of times.

The law holds as long as speeds stay small compared with that of light, and things stay large compared with atoms.`,
    ask: { q: 'You throw a ball straight up. What is its acceleration at the highest point?', a: ['Zero, because it stands still', 'The same as on the way: 9.8 metres per second, per second, downwards', 'It points upwards'], right: 1, why: 'Gravity never stops pulling. The speed is zero for an instant, but it is changing at that very instant.' },
    src: [S.phys1, S.feynman], also: ['keeps-moving', 'two-sledges'] },

  { id: 'two-sledges', lab: 'rink', title: 'You cannot push alone', level: 1, line: 'Every push has two ends. That is why a rocket flies, and why momentum is never lost.',
    set: { view: 'pair', m1: 40, m2: 80, J: 60 },
    shots: [
      { title: 'A child and an adult', say: 'Two people on sledges, {p.m1} and {p.m2} kilograms, stand face to face on the ice. One of them pushes the other. Guess who moves.', reset: true, play: false, cam: { turn: 0 }, show: ['sum'], holds: r => Math.abs(r.sum) < 1e-9 },
      { title: 'Both of them', say: 'It does not matter who pushes. The force acts on both, equally strong and in opposite directions. The lighter one gets away twice as fast.', play: true, reset: true, cam: { az: 0, el: 20, dist: 1.25 }, show: ['v1', 'v2'], holds: r => Math.abs(r.v1) > Math.abs(r.v2) },
      { title: 'Mass times speed', say: 'Multiply each mass by its speed. The two results are equal, {p1:0} to the left and {p2:0} to the right. Together they are zero, just as before the push.', reset: true, cam: { az: 8, el: 38, dist: 1.35 }, show: ['p1', 'p2', 'sum'], eq: 'm_1 v_1 + m_2 v_2 = 0', holds: r => Math.abs(r.p1 - r.p2) < 1e-6 && Math.abs(r.sum) < 1e-6 },
      { title: 'A very uneven pair', say: 'With {p.m2} kilograms on one side, the heavy sledge hardly stirs. When you jump, you push the whole Earth down. It moves too, by far less than the width of an atom.', set: { m1: 20, m2: 160 }, reset: true, cam: { az: -12, el: 24, dist: 1.4 }, show: ['v1', 'v2', 'sum'], holds: r => Math.abs(r.sum) < 1e-6 },
    ],
    yours: { text: 'Make the left sledge leave exactly four times as fast as the right one.', keys: ['m1', 'm2', 'J'], set: { m1: 40, m2: 80 } },
    deep: x`Newton’s **third law** says that forces come in pairs. If I push you, you push me, just as hard. The two forces act on different bodies, so they do not cancel; each does its work on its own body.

Mass times speed, with the direction, is called **momentum**, $p = m v$. A force changes momentum, and since the two forces of a pair are equal and opposite, whatever one body gains the other loses. The total never changes:

$$m_1 v_1 + m_2 v_2 = \text{constant}$$

This is how a rocket works in empty space. It has nothing to push against except its own exhaust. It throws gas backwards, and the gas throws it forwards.

Conservation of momentum has outlived Newton’s mechanics. It holds for light, inside atoms and in the largest particle colliders, where a missing piece of momentum is the sign that something invisible has flown away. The deeper reason is a symmetry: the laws are the same here and there.`,
    ask: { q: 'An astronaut floats beside a space station and throws a hammer away. What happens to the astronaut?', a: ['Nothing, there is no air to push against', 'The astronaut drifts the other way', 'The astronaut follows the hammer'], right: 1, why: 'The hammer carries momentum one way, so the astronaut must carry the same amount the other way.' },
    src: [S.phys1, S.feynman], also: ['push-and-mass', 'crash-cannot-change', 'round-dish'] },

  { id: 'energy-only-changes', lab: 'rink', title: 'Energy only changes its clothes', level: 1, line: 'Height, speed, heat: three names for one sum that never changes.',
    set: { view: 'bowl', h: 1.6, loss: 0 },
    shots: [
      { title: 'A ball in a valley', say: 'A ball of one kilogram is let go at a height of {p.h} metres. It rolls down, climbs the other side and comes back, always to the same height.', reset: true, cam: { turn: 0.6, dist: 1 }, show: ['u'], holds: r => Math.abs(r.E - 15.69) < 0.05 },
      { title: 'Watch the bars', say: 'The blue bar is energy of height, the orange one energy of motion. When one shrinks, the other grows by exactly the same amount. The sum stays at {E:1} joules.', cam: { at: 'Energy bars', dist: 1.5 }, show: ['Ep', 'Ek', 'E'], holds: r => Math.abs(r.Ep + r.Ek + r.Q - r.E) < 1e-3 },
      { title: 'Now with drag', say: 'Some drag now takes part. The ball climbs less each time. It looks as if energy were lost, but look at the red bar: it is heat, in the ball, in the slope and in the air.', set: { loss: 0.2 }, reset: true, cam: { dist: 1.02 }, show: ['Ep', 'Ek', 'Q', 'E'], secs: 13, holds: r => r.Q > 1 && Math.abs(r.E - 15.69) < 0.05 },
      { title: 'The books always balance', say: 'In the end the ball rests at the bottom and everything has become heat. The sum is still {E:1} joules. In no laboratory has this account ever failed.', skip: 25, cam: { at: 'Energy bars', dist: 1.6 }, show: ['Q', 'E'], holds: r => r.Q / r.E > 0.9 },
    ],
    yours: { text: 'From which height must the ball start to reach 5 metres per second at the bottom, without drag?', keys: ['h', 'loss'], set: { loss: 0 } },
    deep: x`Energy is not a substance. It is a number that we can calculate for every state of a system, and that comes out the same before and after everything that happens. For the ball in the valley:

$$E = m g h + \tfrac12 m v^2 + Q$$

The first part belongs to the height, the second to the motion, the third to the heat. In the 1840s James Joule let falling weights stir water and measured how much warmer it became. The same amount of work always gave the same amount of heat. Heat was not a fluid, as many had thought, but another form of the same quantity.

When a sum ever seemed not to come out, physicists found a new form of energy, and never a hole in the law. In 1930 some energy was missing in radioactive decay. Wolfgang Pauli proposed an unseen particle that carries it off: the neutrino. It was found in 1956.

What does run out is *useful* energy. Heat spread evenly through a room is still all there, but it can no longer push anything. That is the business of entropy.`,
    ask: { q: 'A car brakes and stops. Where is its energy of motion?', a: ['It is gone', 'In the hot brakes, tyres and road, and in the air', 'It has gone back into the fuel'], right: 1, why: 'Brakes turn motion into heat. Electric cars can put part of it back into the battery instead.' },
    src: [S.phys1, S.joule, S.feynman], also: ['two-sledges', 'round-dish', 'past-looks-different'] },

  { id: 'round-dish', lab: 'rink', title: 'Why anything is conserved', level: 2, line: 'Behind every law of conservation there is a symmetry. A dish and a ball show it.',
    set: { view: 'dish', sq: 1 },
    shots: [
      { title: 'A perfectly round dish', say: 'A ball runs round in a dish. The dish is perfectly round: turn it by any angle and nobody could tell. Remember that word, turn.', reset: true, cam: { turn: 4 }, show: ['L'] },
      { title: 'A number that will not move', say: 'The laboratory measures how much the ball turns about the middle: its angular momentum. It is {L:3}, and it stays {L:3}, whatever the ball does.', cam: { az: 0, el: 72, dist: 1.05 }, show: ['L', 'lo', 'hi'], chart: 'L', secs: 11, holds: r => r.hi - r.lo < 1e-3 },
      { title: 'Squash the dish', say: 'Now one direction is steeper than the other. The dish no longer looks the same when it is turned. The symmetry is broken, and the number goes with it.', set: { sq: 1.6 }, reset: true, cam: { az: 25, el: 50, dist: 1.1 }, show: ['L', 'lo', 'hi'], chart: 'L', secs: 13, holds: r => r.hi - r.lo > 0.3 },
      { title: 'Emmy Noether’s discovery', say: 'In 1918 the mathematician Emmy Noether proved that this is no accident. Every smooth symmetry of the laws brings one quantity that is conserved, and the proof tells you which.', cam: { az: 40, el: 40, dist: 1.2, turn: 2 }, show: ['lo', 'hi'] },
      { title: 'The dictionary', say: 'The laws are the same today and tomorrow: energy is conserved. They are the same here and there: momentum is. They are the same in every direction: angular momentum is.', set: { sq: 1 }, reset: true, cam: { az: 10, el: 62, dist: 1.1 }, show: ['L'], holds: r => r.hi - r.lo < 1e-3 },
    ],
    yours: { text: 'Squash the dish only slightly, to 1.05. How long does it take before the turning has visibly changed?', keys: ['sq'], set: { sq: 1.05 } },
    deep: x`A symmetry is something you can do without making a difference. Turn a round dish: no difference. Move your laboratory to the next town: the laws of physics are the same. Repeat an experiment next week: same result.

**Noether’s theorem** turns each such “no difference” into a law:

| The laws do not change when you | so this is conserved |
| --- | --- |
| wait | energy |
| move somewhere else | momentum |
| turn round | angular momentum |
| turn the phase of the quantum waves | electric charge |

For the dish, the push of the slope always points straight to the middle as long as the dish is round. A push towards the middle cannot change the turning about the middle. Squash the dish, and the push misses the middle and twists the motion.

The theorem also says when a law of conservation may *fail*. In an expanding universe today is not the same as yesterday. Light that travels for thousands of millions of years loses energy, and there is no hidden account where it went.`,
    ask: { q: 'Suppose the strength of gravity changed from day to day. Which law would fail?', a: ['Conservation of momentum', 'Conservation of energy', 'Conservation of charge'], right: 1, why: 'Lift a stone on a day of weak gravity and drop it on a day of strong gravity: you would gain energy from nothing. Energy is conserved because the laws do not depend on time.' },
    src: [S.noether, S.feynman], also: ['energy-only-changes', 'nature-picks-a-path', 'free-to-turn'] },

  { id: 'light-two-fields', lab: 'emwave', title: 'Light is two fields making each other', level: 2, line: 'An electric field that changes makes a magnetic one, and the other way round. The pair flies off as light.',
    set: { view: 'wave', lam: 5.5e-7, pol: 0, mag: true },
    shots: [
      { title: 'What waves in light', say: 'This is a ray of green light, enormously enlarged. The upright lines show an electric field: a push that would shake any charge in the way, up and down.', cam: { turn: 1.5 }, show: ['band', 'len'] },
      { title: 'Its partner', say: 'The blue lines show the magnetic field, at right angles. A changing electric field makes a magnetic one, a changing magnetic field makes an electric one. They keep each other going, even in empty space.', cam: { az: 62, el: 24, dist: 0.85 }, show: ['f', 'c'] },
      { title: 'One speed for all', say: 'James Clerk Maxwell calculated the speed of such a wave from two numbers measured with coils and charges. It came out as the speed of light. That is how he knew what light is.', cam: { az: 5, el: 8, dist: 0.95 }, show: ['c'], eq: 'c=\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}', holds: r => Math.abs(r.c - 299792) < 100 },
      { title: 'The same thing, stretched', say: 'Stretch the wave to {len}, and we call it {band}. Your phone and your eyes catch the same kind of wave. Only the wavelength differs.', set: { lam: 0.15 }, cam: { az: 35, el: 30, dist: 1 }, show: ['band', 'len', 'f'], holds: r => /radio|micro/i.test(r.band) },
      { title: 'And squeezed', say: 'Squeeze it to {len}, less than the size of an atom, and it is {band}. It goes through skin and stops at bone.', set: { lam: 5e-11 }, cam: { az: -20, el: 20, dist: 1 }, show: ['band', 'len', 'eV'], holds: r => /X/i.test(r.band) },
    ],
    yours: { text: 'Find the wavelength at which the light changes its name from visible to infrared.', keys: ['lam'], set: { lam: 7e-7 } },
    deep: x`A **field** is a number, or an arrow, in every place. The electric field says how hard and in which direction a charge would be pushed there. In 1865 Maxwell wrote down how the electric field $\mathbf E$ and the magnetic field $\mathbf B$ belong together. In empty space:

$$\nabla\times\mathbf E=-\frac{\partial \mathbf B}{\partial t},\qquad \nabla\times\mathbf B=\varepsilon_0\mu_0\frac{\partial \mathbf E}{\partial t}$$

In words: where the magnetic field changes, an electric field curls round it, and where the electric field changes, a magnetic one does. Put the two together and you find a wave with the speed $1/\sqrt{\varepsilon_0\mu_0}$, about 300,000 kilometres each second.

Radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are all this wave. The names are only habits of ours.

One question remained open. Speed is always measured against something. The speed of light compared with what? The equations name nothing. Einstein took them at their word, and that became the theory of relativity.`,
    ask: { q: 'What does a light wave need in order to travel?', a: ['Air', 'A very thin medium called ether', 'Nothing: the two fields carry each other'], right: 2, why: 'People searched for the ether for decades and found no trace of it. Light crosses the emptiest space.' },
    src: [S.maxwell, S.phys2, S.feynman], also: ['third-filter', 'light-two-slits', 'clock-of-light'] },

  { id: 'third-filter', lab: 'emwave', title: 'The third filter', level: 2, line: 'Two crossed filters stop all light. Put a third one between them, and light comes through.',
    set: { view: 'filters', a1: 0, a3: 90, mid: false },
    shots: [
      { title: 'A filter picks a direction', say: 'Light from a lamp swings in all directions. The first filter lets through only the part that swings upright. Half of the portions of light pass.', reset: true, cam: { az: 50, el: 16, dist: 0.95 }, show: ['n0', 'n1'], secs: 10, holds: r => r.n1 > 0 && r.n1 < r.n0 },
      { title: 'Crossed', say: 'The last filter is turned by a right angle. Upright light has no part that lies flat, so nothing passes. The wall stays dark.', cam: { az: 22, el: 12, dist: 0.95 }, show: ['n1', 'n3', 'law'], holds: r => r.n3 === 0 && r.law === 0 },
      { title: 'Add a third', say: 'Now slip another filter between them, turned by 45 degrees. It can only take light away. And yet: light reaches the wall.', set: { mid: true, a2: 45 }, reset: true, skip: 12, cam: { az: 40, el: 18, dist: 1 }, show: ['n0', 'n3', 'law'], secs: 12, holds: r => r.n3 > 0 && Math.abs(r.law - 12.5) < 0.01 },
      { title: 'What the filter does', say: 'The filter does not only sort, it changes. Light that has passed it swings along its lines and has forgotten what it did before. So a part of it can pass the last one.', cam: { az: 62, el: 26, dist: 0.7 }, show: ['law'], chart: 'malus', eq: 'P=\\cos^2\\!\\theta' },
      { title: 'One portion at a time', say: 'Light comes in portions that cannot be split. A single photon at 45 degrees either passes or not, half and half, and as far as we know, nothing decides which. Here, in a pair of sunglasses, quantum theory begins.', cam: { az: 30, el: 30, dist: 0.9 }, show: ['n0', 'n1', 'n3', 'law'] },
    ],
    yours: { text: 'Turn the middle filter. At which angle does most light reach the wall?', keys: ['a2'], set: { mid: true, a2: 20 } },
    deep: x`The rule for a filter is old. Étienne-Louis Malus found it in 1809: of light that swings at an angle $\theta$ to the filter, the share $\cos^2\theta$ passes. At 0° all of it, at 90° nothing, at 45° half.

For a wave this is easy to understand. The filter keeps the part of the swing that lies along its lines. But light arrives in **photons**, and half a photon has never been seen. So for a single photon the same number must mean a *chance*:

$$P(\text{passes}) = \cos^2\theta$$

With three filters at 0°, 45° and 90° the lamp’s light is halved three times: $\tfrac12\cdot\tfrac12\cdot\tfrac12 = 12.5\%$.

Three lessons, all of quantum theory in a nutshell, are in this small experiment. A measurement has only a few possible answers: passes or does not. Theory gives only chances. And a measurement changes the thing: afterwards the photon really is what the filter asked for. You can check the effect at home with three pairs of polarising sunglasses.`,
    ask: { q: 'Four filters are each turned by 30 degrees against the one before, the last by 90 degrees against the first. How does this compare with three filters at 0, 45 and 90?', a: ['More light passes', 'Less light passes', 'No light passes'], right: 0, why: 'Smaller steps lose less: each 30-degree step passes three quarters. Half, times three quarters three times, is 21 per cent instead of 12.5.' },
    src: [S.phys3, S.feynman], also: ['light-two-fields', 'only-up-or-down', 'forgotten-answer'] },

  { id: 'colour-of-heat', lab: 'glow', title: 'The colour of heat', level: 1, line: 'Iron glows red, the Sun white, Rigel blue. Colour is a thermometer that works across space.',
    set: { view: 'body', T: 1200, old: false },
    shots: [
      { title: 'Glowing iron', say: 'Everything warm shines. This body is at {T:0} kelvin, about 930 degrees Celsius. Most of its light is infrared, which we feel as warmth. Only the red edge reaches our eyes.', cam: { turn: 0.6 }, show: ['T', 'peak', 'vis'], holds: r => r.peak > 2000 && r.vis < 1 },
      { title: 'Hotter means bluer', say: 'Heat it up and two things happen. The hill of light moves towards the blue, and it gets much stronger: twice the temperature gives sixteen times the light.', ramp: { T: [1200, 5772] }, cam: { at: 'Curve', dist: 1.5 }, show: ['T', 'peak', 'P'], secs: 12 },
      { title: 'The Sun', say: 'At {T:0} kelvin, the surface of the Sun, the top of the hill lies at {peak:0} nanometres, in the middle of what we can see. Our eyes have grown up under this star.', set: { T: 5772 }, cam: { az: -12, el: 8, dist: 1 }, show: ['peak', 'vis', 'P'], holds: r => Math.abs(r.peak - 502) < 2 },
      { title: 'A blue star', say: 'At {T:0} kelvin the hill has moved into the ultraviolet, and the rest looks blue. Nobody has ever put a thermometer into a star. Its colour is enough.', set: { T: 11000 }, cam: { az: 15, el: 12, dist: 0.95 }, show: ['T', 'peak'], holds: r => r.peak < 300 },
      { title: 'You shine too', say: 'At 310 kelvin, the temperature of your body, the hill lies deep in the infrared. A thermal camera sees you by your own light, even in the dark.', set: { T: 310 }, cam: { dist: 1.1 }, show: ['T', 'peak', 'vis'], holds: r => r.peak > 9000 },
    ],
    yours: { text: 'Betelgeuse has a surface of about 3,600 kelvin. Set it and look at the colour. Then try Sirius with 9,900.', keys: ['T'], set: { T: 3600 } },
    deep: x`Light from a hot body does not depend on what it is made of, only on its temperature, as long as it is a perfect absorber when cold. Physicists call this *black-body radiation*. Two simple rules describe it:

$$\lambda_{\text{max}} = \frac{2.898\ \text{mm K}}{T},\qquad P = \sigma T^4$$

The first says where the hill of light has its top: at 5,772 K that is 502 nanometres. The second says how much light leaves each square metre: 63 million watts on the Sun.

The shape of the hill was measured very precisely in Berlin around 1900, partly to compare light bulbs. And it was a riddle. The physics of that time could explain the right side of the hill but not why it comes down again on the left. According to the old theory every glowing stove should drown us in ultraviolet light. The solution was the first page of quantum theory.

The whole sky shines in this way too: at 2.7 kelvin, in microwaves. It is the light of the young universe, cooled by nearly fourteen thousand million years of stretching.`,
    ask: { q: 'Two stars have the same size. One is red, one is blue. Which one shines more?', a: ['The red one', 'The blue one', 'They shine equally'], right: 1, why: 'Blue means hotter, and the light grows with the fourth power of the temperature.' },
    src: [S.planck, S.phys3], also: ['energy-in-coins', 'sorting-the-stars', 'everything-moves-away'] },

  { id: 'energy-in-coins', lab: 'glow', title: 'Energy comes in coins', level: 2, line: 'Taken strictly, the old physics says that every stove shines with endless light. Planck saved it with a trick that turned out to be true.',
    set: { view: 'body', T: 5000, old: true },
    shots: [
      { title: 'The great failure', say: 'The white hill is what we measure. The red line is what the old physics leads to. For short waves it shoots up without end. Every candle should burn us with X-rays.', cam: { at: 'Curve', dist: 1.35 }, show: ['T', 'peak'] },
      { title: 'Why the old law fails', say: 'Light in an oven can swing in many notes, slow and fast. The old rule gave each note the same share of energy, kT, here {kT:2} electronvolts. And there is no end of fast notes.', set: { view: 'coins', T: 3000, old: false }, cam: { turn: 1.5 }, show: ['kT'] },
      { title: 'Planck’s idea', say: 'Max Planck tried a strange rule: each note takes energy only in whole coins, and fast notes demand big coins. A coin of the slowest note costs {c1:2} electronvolts, one of the fastest {c12:2}.', cam: { at: 'Slow notes', az: 30, el: 24, dist: 1.5 }, show: ['kT', 'c1', 'c12'], eq: 'E = h f', holds: r => r.c12 > 10 * r.c1 },
      { title: 'Too expensive', say: 'The slow notes easily pay for their small coins. The fast ones can almost never afford a single one. So they stay silent, and the flood of ultraviolet light never comes.', cam: { az: -14, el: 20, dist: 1.05 }, show: ['c12', 'e12'], chart: 'share', secs: 11, holds: r => r.e12 < 0.1 * r.kT },
      { title: 'Turn up the heat', say: 'At ten thousand kelvin the shares are larger, and now the fast notes join in. That is why hot things turn blue. A single number, Planck’s h, fits every temperature.', set: { T: 10000 }, cam: { az: 12, el: 24, dist: 1.05 }, show: ['kT', 'e1', 'e12'], chart: 'share', holds: r => r.e12 > 0.3 },
    ],
    yours: { text: 'Lower the temperature until even the slowest note gets less than half of its fair share kT.', keys: ['T'], set: { view: 'coins', T: 1000 } },
    deep: x`Statistical physics had a simple rule: in thermal balance every way of swinging gets the same average energy, $kT$. For a gas this works. For light in an oven it leads to nonsense, because light can swing in endlessly many ever faster ways. The total energy would be infinite.

In December 1900 Max Planck presented a formula that fitted the measurements perfectly, and an argument behind it. A swing with the frequency $f$ may only have the energies $0, hf, 2hf, 3hf\dots$ The average then is no longer $kT$ but

$$\bar E = \frac{hf}{e^{hf/kT}-1}$$

For slow swings, with $hf$ much smaller than $kT$, this is nearly $kT$, as before. For fast ones it falls to almost nothing.

The constant is tiny: $h = 6.626\times10^{-34}$ joule seconds. That is why nobody had noticed the coins. Planck himself did not believe in them at first and called his step *an act of despair*. Five years later Einstein took the coins seriously and explained with them how light knocks electrons out of metals.`,
    ask: { q: 'Why does a stove at 1,000 kelvin send out no ultraviolet light worth mentioning?', a: ['Ultraviolet light is absorbed by iron', 'One portion of ultraviolet costs far more than the heat has to offer', 'Ultraviolet light needs electricity'], right: 1, why: 'At 1,000 kelvin a fair share is 0.09 electronvolts. One portion of ultraviolet costs more than 3. Such a gain is extremely unlikely.' },
    src: [S.planck, S.codata], also: ['colour-of-heat', 'red-light-fails', 'steps-of-energy'] },

  { id: 'red-light-fails', lab: 'photo', title: 'Why bright red light fails', level: 1, line: 'Dim violet light can do what the brightest red lamp cannot. Light arrives in portions.',
    set: { nm: 650, I: 100, metal: 'K', U: 0 },
    shots: [
      { title: 'As much red as you like', say: 'A lamp shines on a plate of potassium in an empty glass tube. The light is red and as bright as possible. Will it knock electrons out? Not a single one.', reset: true, cam: { turn: 1 }, show: ['sent', 'freed'], secs: 9, holds: r => r.freed === 0 && r.sent > 10 },
      { title: 'A little violet', say: 'Now very dim violet light. At once electrons fly across. Not many, but there they are, and they do not have to wait for energy to build up.', set: { nm: 400, I: 10 }, reset: true, skip: 5, cam: { az: 20, el: 16, dist: 0.9 }, show: ['sent', 'freed', 'v'], secs: 9, holds: r => r.freed > 0 },
      { title: 'Einstein’s account', say: 'Light comes in portions, one portion for one electron. A violet portion has {E:2} electronvolts. Leaving the metal costs {W:2}. The rest, {K:2}, is speed.', cam: { az: -10, el: 20, dist: 0.8 }, show: ['E', 'W', 'K'], eq: 'E_{\\text{kin}} = h f - W', holds: r => Math.abs(r.E - r.W - r.K) < 0.01 },
      { title: 'Brighter is not faster', say: 'Ten times brighter: more portions, more electrons. But the fastest is no faster than before. Only the colour decides about the speed.', set: { I: 100 }, reset: true, cam: { az: 25, el: 28, dist: 1 }, show: ['freed', 'v', 'K'], holds: r => Math.abs(r.K - 0.7996) < 0.01 },
      { title: 'Stop them', say: 'A voltage now pushes the electrons back. At {p.U} volts, not even the fastest arrives. In this way Robert Millikan measured the portions of light, hoping to prove Einstein wrong. He proved him right.', set: { nm: 300, I: 60, U: 1.9 }, reset: true, skip: 4, cam: { az: 5, el: 14, dist: 1 }, show: ['K', 'freed', 'got'], secs: 11, holds: r => r.got === 0 && r.freed > 0 },
    ],
    yours: { text: 'Find the longest wavelength that still frees electrons from zinc.', keys: ['nm', 'metal'], set: { metal: 'Zn', nm: 400, I: 60, U: 0 } },
    deep: x`If light were only a wave, a brighter wave would shake the electrons harder, and any colour would do if one waited long enough. The experiment says no, three times. Below a certain frequency nothing happens, however bright the light. Above it electrons come at once. And their greatest speed depends on the colour, not on the brightness.

In 1905 Einstein explained all of it with one bold sentence: light itself arrives in portions of the energy $hf$. One electron takes one portion. It pays the fee $W$ for leaving the metal and keeps the rest:

$$E_{\text{kin}} = h f - W$$

Millikan tested this for ten years and found a perfectly straight line, whose slope is Planck’s constant. The portions are called **photons** today.

So is light a wave or a stream of particles? It spreads and interferes like a wave, and it is always taken and given in whole portions. No everyday thing behaves like that, so no everyday word fits. Quantum theory describes both sides with one mathematics.`,
    ask: { q: 'You double the brightness of violet light. What doubles?', a: ['The number of electrons each second', 'The greatest speed of the electrons', 'The energy of each photon'], right: 0, why: 'Brighter light of the same colour means more portions, each as large as before.' },
    src: [S.photo, S.millikan, S.phys3], also: ['energy-in-coins', 'dot-by-dot', 'atoms-glow'] },

  { id: 'dot-by-dot', lab: 'dots', title: 'One dot at a time', level: 1, line: 'Electrons arrive one by one, each in a single place. After thousands of them, stripes appear.',
    set: { what: 'electron', rate: 3, slits: 'both', know: 0, d: 1 },
    shots: [
      { title: 'One electron', say: 'An electron flies towards a wall with two narrow slits. Behind it is a screen. It leaves one dot, in one place. The next one leaves another dot, somewhere else.', reset: true, cam: { turn: 1.2 }, show: ['n'], secs: 10, holds: r => r.n > 3 },
      { title: 'Pure chance?', say: 'Only one electron is on its way at a time. The dots seem to fall anywhere. Nothing in the world is known that would tell you where the next one will land.', set: { rate: 12 }, cam: { at: 'Slits', az: 30, el: 16, dist: 1.6 }, show: ['n'] },
      { title: 'Now many', say: 'Let twelve hundred a second fly. Slowly the dots draw a picture: stripes. In the dark stripes almost none ever lands, although both slits lie open.', set: { rate: 1200 }, reset: true, cam: { az: 65, el: 14, dist: 0.95 }, show: ['n', 'mid', 'dark'], chart: 'hist', secs: 12, holds: r => r.n > 3000 && r.dark < r.mid / 8 },
      { title: 'Each one meets itself', say: 'Stripes come from waves that pass both slits and add up. But the electrons came one by one. So what goes through both slits is not a crowd. It is the wave of each single electron.', cam: { at: 'Curve', az: 70, el: 22, dist: 1.2 }, show: ['lam', 'gap'], holds: r => Math.abs(r.lam - 50.1) < 0.5 || typeof r.lam === 'string' },
      { title: 'Close one slit', say: 'With one slit closed, the stripes are gone. In places that were dark, electrons now land. Fewer ways, more hits: no little ball could behave like this.', set: { slits: 'left' }, reset: true, skip: 6, cam: { az: 55, el: 18, dist: 1 }, show: ['mid', 'dark'], chart: 'hist', secs: 11, holds: r => r.dark > r.mid / 2 },
    ],
    yours: { text: 'Move the slits closer together. Do the stripes get narrower or wider?', keys: ['d', 'rate'], set: { rate: 1200, d: 0.5 } },
    deep: x`Richard Feynman said that this experiment contains *the only mystery* of quantum theory. It was long a thought experiment. In 1989 a group around Akira Tonomura filmed the dots gathering one by one, and in 2013 it was done with two real slits that could be opened and closed. The laboratory uses the numbers of that experiment: electrons of 600 electronvolts, slits 272 nanometres apart.

The recipe that describes it is short. Give each way a wave. Add the waves. Square the result to get the chance:

$$P = |\psi_1 + \psi_2|^2$$

Where two crests meet, the chance is four times that of one slit. Where a crest meets a trough, it is zero. If one adds the chances instead of the waves, $|\psi_1|^2+|\psi_2|^2$, there are no stripes. That is what happens when only one slit is open at a time.

The wave tells us everything that can be known in advance, and it gives only chances. Does something deeper decide where each dot falls? Bell’s inequality has ruled out one large class of such causes: those that act only on the spot.`,
    ask: { q: 'What makes the stripes when the electrons come one by one?', a: ['The electrons push each other apart', 'The two parts of each electron’s own wave', 'Unevenness of the screen'], right: 1, why: 'There is never a second electron around that could push. The stripes appear even if hours pass between two electrons.' },
    src: [S.bach, S.tonomura, S.born], also: ['watching-spoils', 'why-footballs', 'one-electron-two-slits', 'every-path-at-once'] },

  { id: 'watching-spoils', lab: 'dots', title: 'Look, and the stripes are gone', level: 2, line: 'Find out which slit the electron takes, and it stops behaving like a wave.',
    set: { what: 'electron', rate: 800, slits: 'both', know: 0, d: 1 },
    shots: [
      { title: 'Stripes, as before', say: 'Two open slits, nobody looks, clear stripes. The contrast is {V:2}: the dark places are truly dark.', reset: true, skip: 4, cam: { az: 62, el: 14, dist: 0.95 }, show: ['n', 'V'], chart: 'hist', holds: r => r.V === 1 },
      { title: 'Put a watcher there', say: 'Now something at the slits notes which one the electron takes. The electrons still land as dots. But the stripes have vanished.', set: { know: 1 }, reset: true, skip: 5, cam: { at: 'Slits', az: 30, el: 18, dist: 1.6 }, show: ['V', 'mid', 'dark'], chart: 'hist', secs: 11, holds: r => r.V < 1e-6 && r.dark > r.mid / 2 },
      { title: 'It is not clumsiness', say: 'One might think the watcher bumps the electron. But it is enough that the information exists, anywhere, in a single atom that remembers. Nobody needs to read it.', cam: { az: 40, el: 24, dist: 0.9 }, show: ['V'] },
      { title: 'Half knowledge, half stripes', say: 'The watcher can also be unsure. At {p.know} of full knowledge, the contrast is still {V:1}. What you gain in knowledge about the way, you lose in stripes, by a strict rule.', set: { know: 0.6 }, reset: true, skip: 5, cam: { az: 66, el: 16, dist: 0.95 }, show: ['V', 'mid', 'dark'], chart: 'hist', eq: 'D^2+V^2\\le 1', holds: r => Math.abs(r.V - 0.8) < 1e-6 },
      { title: 'Why the world looks definite', say: 'Air, light and warmth watch every large thing, all the time. They note where it is. That is why chairs never show stripes, and why the world we see looks so definite.', cam: { az: 50, el: 30, dist: 1.05, turn: 1 }, show: ['V'] },
    ],
    yours: { text: 'How much may the watcher know if the contrast shall stay above one half?', keys: ['know'], set: { know: 0.5, rate: 1200 } },
    deep: x`Before the watcher there are two waves that add up. With the watcher, each way leaves a different trace somewhere else, for example an atom turned to the left or to the right. The state of electron and atom together is

$$\psi_1\,|\text{left}\rangle+\psi_2\,|\text{right}\rangle$$

The two parts can no longer overlap, because they differ in the atom. When the chance is calculated, the mixed term that made the stripes drops out. What remains is one slit plus the other slit.

If the two traces are only partly different, a part of the stripes survives. With $D$ for how well the traces can be told apart and $V$ for the contrast, $D^2+V^2\le1$. This has been tested with photons, atoms and molecules.

The same thing happens to everything that touches its surroundings. It is called **decoherence**. A grain of dust in the best vacuum is hit by so many photons that its place is noted within a tiny part of a second. Decoherence explains why we never see a chair in two places. It does not explain why we see *this* result and not the other. That question is open.`,
    ask: { q: 'The watcher works, but its notes are burnt unread. Do the stripes come back?', a: ['Yes, because nobody knows', 'No, because smoke and heat still carry the trace', 'Only if the notes were in English'], right: 1, why: 'What counts is whether a trace is left anywhere in the world, not whether a person reads it.' },
    src: [S.zurek, S.bach, S.phys3], also: ['dot-by-dot', 'why-footballs', 'same-question'] },

  { id: 'why-footballs', lab: 'dots', title: 'Why footballs make no stripes', level: 2, line: 'Everything has a wavelength. Yours is just absurdly small.',
    set: { what: 'electron', rate: 1200, slits: 'both', know: 0, d: 1 },
    shots: [
      { title: 'Everything is a wave', say: 'Louis de Broglie asked in 1924: if light can be a particle, can a particle be a wave? Its wavelength would be Planck’s constant divided by mass times speed. For these electrons: {lam}.', reset: true, skip: 3, cam: { turn: 1 }, show: ['lam', 'gap'], eq: '\\lambda=\\frac{h}{m v}' },
      { title: 'Football molecules', say: 'These are molecules of sixty carbon atoms, shaped like a football. They too make stripes. In 1999 a group in Vienna saw it. The wavelength is only {lam}, far less than the molecule itself.', set: { what: 'c60', rate: 900 }, reset: true, skip: 4, cam: { az: 60, el: 16, dist: 0.95 }, show: ['lam', 'gap', 'n'], chart: 'hist', holds: r => r.dark < r.mid / 4 },
      { title: 'A grain of dust', say: 'A grain of dust has the wavelength {lam}. The stripes would lie {gap} apart, about the size of an atomic nucleus. No screen can show that.', set: { what: 'dust', rate: 600 }, reset: true, skip: 3, cam: { az: 45, el: 20, dist: 1 }, show: ['lam', 'gap', 'V'], holds: r => r.V === 0 },
      { title: 'A real football', say: 'And a football: {lam}. That is a number with thirty-four zeros behind the point. It is not that quantum rules stop for large things. Their waves are just too fine to matter.', set: { what: 'ball', rate: 60 }, reset: true, skip: 3, cam: { az: 25, el: 16, dist: 0.95 }, show: ['lam', 'gap'] },
      { title: 'How far does it go?', say: 'In 2019, molecules of two thousand atoms still made stripes. Nobody knows of a limit. Whether there is one is among the questions that experiments are asking right now.', set: { what: 'c60', rate: 900 }, reset: true, skip: 4, cam: { az: 68, el: 20, dist: 1 }, show: ['n', 'lam'], chart: 'hist' },
    ],
    yours: { text: 'Compare all six things that can fly here. For which can the stripes be seen with a good microscope?', keys: ['what'], set: { what: 'neutron', rate: 800 } },
    deep: x`The wavelength of a moving thing is

$$\lambda=\frac{h}{p}=\frac{6.626\times10^{-34}\ \text{J s}}{m\,v}$$

An electron with 600 electronvolts has 50 picometres, about the size of an atom. In 1927 Clinton Davisson and Lester Germer shot electrons at a nickel crystal and saw the pattern of a wave. Today electron microscopes use the short wavelength to show single atoms.

A football of 430 grams at 25 metres per second has $6\times10^{-35}$ metres. Between that and the size of an atom there are twenty-four powers of ten. To see its stripes you would need slits narrower than anything that exists, or a screen farther away than the edge of the visible universe.

There is a second reason. The larger a thing is, the harder it is to keep it unwatched. Air molecules, light and its own warmth carry the news of its place into the world. In experiments with large molecules the vacuum must be excellent and the molecules must not glow.

So the everyday world does not contradict quantum theory. It is what quantum theory looks like from far away.`,
    ask: { q: 'Two particles have the same speed. Which one has the longer wavelength?', a: ['The heavier one', 'The lighter one', 'Both the same'], right: 1, why: 'The wavelength is h divided by mass times speed. Less mass, longer wave.' },
    src: [S.debroglie, S.davisson, S.arndt, S.fein], also: ['dot-by-dot', 'watching-spoils', 'steps-of-energy'] },

  { id: 'steps-of-energy', lab: 'well', title: 'Why energy climbs in steps', level: 2, line: 'Lock a wave in, and only certain notes fit. That is why atoms have levels.',
    set: { view: 'level', shape: 'box', w: 1, n: 1 },
    shots: [
      { title: 'An electron in a box', say: 'An electron is locked in a box one nanometre wide. Its wave must be zero at the walls, like the string of a guitar. The longest wave that fits has one hill.', cam: { turn: 1 }, show: ['E'], holds: r => Math.abs(r.E - 0.376) < 0.003 },
      { title: 'The next notes', say: 'Two hills, three hills, four. Nothing in between fits. A shorter wave means more momentum, so each step costs more energy. The fourth level lies at {E:2} electronvolts.', set: { n: 4 }, cam: { at: 'Level', az: 25, el: 14, dist: 1.7 }, show: ['E', 'step'], chart: 'E', eq: 'E_n = \\frac{h^2}{8 m w^2}\\,n^2', holds: r => Math.abs(r.E - 6.016) < 0.04 },
      { title: 'Where is it?', say: 'The blue hills behind show the chance of finding the electron. On the fourth level there are three places inside the box where it is never found, although it can be on both sides.', cam: { at: 'Chance', az: 15, el: 12, dist: 1.6 }, show: ['E'] },
      { title: 'A tighter box', say: 'Squeeze the box, and all levels rise. A box of half the width has four times the energy. This is why tiny crystals of the same material can glow in different colours.', set: { n: 1 }, ramp: { w: [1, 0.6] }, cam: { az: 30, el: 16, dist: 1 }, show: ['E', 'E1'], holds: r => r.E > 1 },
      { title: 'A different trap', say: 'Give the trap the shape of a bowl, and the steps become equal. Every shape has its own ladder. An atom is a trap too, and the light it sends out tells us the steps of its ladder.', set: { shape: 'spring', w: 1.4, n: 3 }, cam: { az: 20, el: 18, dist: 1.05 }, show: ['E', 'E1', 'step'], chart: 'E', holds: r => Math.abs(r.step - 2 * r.E1) < 0.01 },
    ],
    yours: { text: 'Find the width at which the lowest level of the box lies at exactly one tenth of an electronvolt.', keys: ['w', 'n'], set: { shape: 'box', n: 1, w: 1.5 } },
    deep: x`Why does an electron in an atom not have just any energy? Because it is a wave that is locked in. A free wave can have any wavelength. A wave between two walls must fit: half a wave, two halves, three halves. With the width $w$ the allowed wavelengths are $\lambda_n = 2w/n$. De Broglie’s rule turns each into a momentum, and the momentum into an energy:

$$E_n = \frac{p^2}{2m} = \frac{h^2}{8 m w^2}\,n^2$$

For an electron in one nanometre this gives 0.376, 1.50, 3.38 and 6.02 electronvolts.

In general the levels come from **Schrödinger’s equation**. It asks, in every place: how strongly does the wave bend, and how does that fit the energy that is left there?

$$-\frac{\hbar^2}{2m}\,\psi'' + V(x)\,\psi = E\,\psi$$

Only for certain $E$ does the wave come to rest at both ends. The laboratory solves this equation numerically for the shape you choose.

When the electron falls from one step to a lower one, the difference leaves as a photon. This is why every element shines in its own colours.`,
    ask: { q: 'You make the box twice as wide. What happens to the lowest energy?', a: ['It doubles', 'It falls to a half', 'It falls to a quarter'], right: 2, why: 'Twice the wavelength is half the momentum, and the energy goes with the square of the momentum.' },
    src: [S.schrodinger, S.phys3], also: ['never-at-rest', 'atoms-glow', 'string-sounds', 'levels-become-bands'] },

  { id: 'never-at-rest', lab: 'well', title: 'Nothing is ever quite at rest', level: 2, line: 'The better a place is fixed, the wilder the motion. This rule keeps atoms from collapsing.',
    set: { view: 'packet', s: 0.3, k: 4 },
    shots: [
      { title: 'A small packet', say: 'A free electron, kept within {p.s} nanometres. To make such a short packet one must add many wavelengths. And each wavelength is a different speed.', reset: true, play: false, cam: { turn: 0 }, show: ['dx', 'dk', 'prod'], holds: r => Math.abs(r.prod - 0.5) < 0.03 },
      { title: 'It runs apart', say: 'Let it go. The fast parts run ahead, the slow ones fall behind. The electron itself does not smear out into a cloud. What spreads is the region where it may be found.', play: true, reset: true, cam: { az: 20, el: 22, dist: 1.05 }, show: ['dx', 'dk', 'prod'], secs: 10, holds: r => r.dx > 0.4 },
      { title: 'A longer packet', say: 'Start with one full nanometre. Now the speeds are much more alike, and the packet hardly spreads. You can have a sharp place or a sharp speed, not both.', set: { s: 1 }, reset: true, cam: { az: 24, el: 24, dist: 1.05 }, show: ['dx', 'dk', 'prod'], eq: '\\Delta x\\,\\Delta p\\ge\\frac{\\hbar}{2}', secs: 10, holds: r => r.dk < 0.6 },
      { title: 'It is not about bad instruments', say: 'No better microscope will help. A wave that is short has no single wavelength, just as a click has no single pitch. The rule belongs to waves, and everything is a wave.', cam: { az: 40, el: 16, dist: 0.95 }, show: ['prod'], holds: r => r.prod > 0.499 },
      { title: 'So nothing can stand still', say: 'In a trap, even the lowest level has energy: {E1:2} electronvolts here. Standing still in one place would fix place and speed. That is why an electron cannot fall into the nucleus.', set: { view: 'level', shape: 'box', w: 1, n: 1 }, cam: { az: 25, el: 14, dist: 1 }, show: ['E1', 'prod'], holds: r => r.prod > 0.5 && r.E1 > 0.3 },
    ],
    yours: { text: 'In the bowl the lowest level reaches the limit exactly. Check it: the product must be one half.', keys: ['shape', 'n'], set: { view: 'level', shape: 'spring', n: 1, w: 1.4 } },
    deep: x`In 1927 Werner Heisenberg found the limit, and Earle Kennard proved it in the form we use today:

$$\Delta x\,\Delta p \ge \frac{\hbar}{2}$$

$\Delta x$ is the spread of places, $\Delta p$ the spread of momenta, found if one prepares the same state many times and measures place on some and momentum on the others. It is not a statement about clumsy measurements. A state with a sharp place *and* a sharp momentum does not exist.

It explains why atoms have a size. Pull the electron closer to the nucleus, and the electric energy falls. But a smaller region means a larger spread of momentum and so more energy of motion, which grows faster in the end. In between lies a lowest sum. For hydrogen it lies at 53 picometres and −13.6 electronvolts. Atoms are as large as they are because $h$ is as large as it is.

The same trembling keeps helium liquid down to the lowest temperatures: at normal pressure it never freezes. Its atoms are so light, and attract each other so weakly, that even at absolute zero this trembling keeps them from forming a crystal.`,
    ask: { q: 'An electron is squeezed into half the space. What happens to the smallest possible spread of its momentum?', a: ['It halves', 'It stays the same', 'It doubles'], right: 2, why: 'The product may not fall below half of h-bar. Half the place means at least twice the momentum.' },
    src: [S.heisenberg, S.kennard, S.phys3], also: ['steps-of-energy', 'atom-looks-like', 'through-a-wall'] },

  { id: 'thin-wall-sloshing', lab: 'well', title: 'To and fro through a wall', level: 2, line: 'An electron passes a wall that it cannot climb, there and back, like a clock.',
    set: { view: 'mix', shape: 'double', w: 1.2, V0: 6, n: 1, n2: 2 },
    shots: [
      { title: 'Two rooms', say: 'A box with a thin wall in the middle. The wall is {p.V0} electronvolts high, far more than the electron has. A ball would stay on its side for ever.', reset: true, cam: { turn: 0.6 }, show: ['left'] },
      { title: 'And yet it moves', say: 'The chance of finding it wanders to the other side and back, once in {beat:0} femtoseconds. The wave does not end at the wall. It leaks in, gets weaker, and comes out at the back.', cam: { at: 'Chance', az: 18, el: 14, dist: 1.7 }, show: ['left', 'mean', 'beat'], secs: 11, holds: r => r.beat > 20 && r.beat < 30 },
      { title: 'Two notes, one beat', say: 'Neither room is a level of its own. The true levels belong to both rooms together, and there are two, very close to each other. The electron is in both, and the beat between them is the sloshing.', cam: { az: 30, el: 20, dist: 1.05 }, show: ['dE', 'beat'], chart: 'E', eq: 'T=\\frac{h}{E_2-E_1}' },
      { title: 'A higher wall', say: 'Double the wall, and the electron takes much longer: {beat:0} femtoseconds. The height and the thickness of the wall act enormously on the time.', set: { V0: 12 }, reset: true, cam: { az: 12, el: 16, dist: 1 }, show: ['beat', 'dE'], holds: r => r.beat > 55 },
      { title: 'It keeps time', say: 'Ammonia does this. Its nitrogen atom swings through the plane of three hydrogens, 24 thousand million times a second. The first atomic clock of 1949 counted these swings.', cam: { az: 25, el: 24, dist: 1.05, turn: 1 }, show: ['beat'] },
    ],
    yours: { text: 'Choose a wall so low that the electron crosses in less than ten femtoseconds.', keys: ['V0', 'w'], set: { V0: 6 } },
    deep: x`Inside the wall the electron has less energy than the place would cost. In Schrödinger’s equation the wave then no longer swings but dies away:

$$\psi \sim e^{-\kappa x},\qquad \kappa=\frac{\sqrt{2m(V-E)}}{\hbar}$$

For an electron and a wall that is one electronvolt too high, the wave falls to a third in 0.2 nanometres. If the wall is thin, a remainder arrives on the other side. This is **tunnelling**.

Because the wave dies away exponentially, small changes of the wall have huge effects. The tunnelling microscope uses this: its needle feels single atoms, because the current changes about tenfold when the gap changes by a tenth of a nanometre. In 1928 George Gamow explained why some radioactive nuclei live for seconds and others for thousands of millions of years: the alpha particle must tunnel out, and a slightly higher wall costs many powers of ten of time.

Without tunnelling the Sun would hardly shine. Its protons are far too slow to climb the electric wall between them. They come through it.`,
    ask: { q: 'Where does the electron get the energy to cross the wall?', a: ['It borrows it from the wall', 'It never has it: its wave reaches through', 'From the heat of the wall'], right: 1, why: 'The energy is the same before, during and after. The wave simply does not stop at once where the energy is not enough.' },
    src: [S.gamow, S.ammonia, S.phys3], also: ['through-a-wall', 'steps-of-energy', 'uranium-to-lead'] },

  { id: 'levels-become-bands', lab: 'well', title: 'Why metals conduct and glass does not', level: 3, line: 'Put many atoms in a row, and their levels grow into bands. The gaps between them decide what a material is.',
    set: { view: 'row', cells: 1 },
    shots: [
      { title: 'One well', say: 'One well stands for one atom. An electron in it has one low level and, far above, another one. In between there is nothing.', cam: { turn: 0.5 }, show: ['cells', 'gap'], holds: r => r.band === 1 },
      { title: 'A neighbour', say: 'Place a second well beside it. The electron can tunnel across, and the level splits in two: one a little lower, one a little higher. The lower one is what holds two atoms together.', set: { cells: 2 }, cam: { at: 'Level', az: 12, el: 10, dist: 1.8 }, show: ['band', 'wide'], holds: r => r.band === 2 && r.wide > 0.3 },
      { title: 'A whole row', say: 'With eight wells there are eight levels, close together. In a real crystal there are so many that they melt into a band. Between the bands remain gaps where no wave fits.', set: { cells: 8 }, cam: { az: 15, el: 12, dist: 1 }, show: ['band', 'wide', 'gap'], chart: 'E', holds: r => r.band === 8 },
      { title: 'Full or half full', say: 'Electrons fill the levels from below, two on each. If the top band is only half full, the smallest push finds a free level: a metal. If it is full, they must jump the gap: an insulator.', cam: { at: 'Level', az: 5, el: 6, dist: 2 }, show: ['gap'] },
      { title: 'The gap that made our age', say: 'In silicon the gap is about 1.1 electronvolts, just small enough to play with. A few foreign atoms, a small voltage, and it conducts or not. Billions of such switches fit on a fingernail.', cam: { az: 25, el: 18, dist: 1.05, turn: 1 }, show: ['gap'] },
    ],
    yours: { text: 'Add the wells one by one. Does the width of the band keep growing, or does it settle?', keys: ['cells'], set: { cells: 3 } },
    deep: x`A single atom has sharp levels. Two atoms side by side share their electrons, and each level becomes a pair: the waves on the two sides can add with the same sign or with opposite signs. With $N$ atoms there are $N$ ways, and $N$ levels that lie between two fixed edges. The band does not get wider and wider; it gets denser.

Felix Bloch showed in 1929 what the waves in a perfect crystal look like: a free wave multiplied by a pattern that repeats from atom to atom. Such a wave runs through a perfect crystal without being scattered. Electric resistance comes from what disturbs the order: heat, foreign atoms, faults.

What a material does depends on how far the bands are filled.

- **Metal**: the top band is partly filled, or two bands overlap. Electrons can move at once.
- **Insulator**: the top band is full, and the gap is large. Diamond has 5.5 electronvolts.
- **Semiconductor**: full, but the gap is small. Heat, light or foreign atoms bring electrons across.

The gap also decides about colour. Glass is clear because a photon of visible light cannot lift an electron across. In a light-emitting diode an electron falls across the gap, and the gap is the colour.`,
    ask: { q: 'Glass is transparent. What does that say about its gap?', a: ['It is larger than the energy of visible light', 'It is zero', 'It is smaller than the energy of red light'], right: 0, why: 'Visible photons bring at most about 3.3 electronvolts. If that is not enough to cross the gap, they are not absorbed.' },
    src: [S.bloch, S.phys3], also: ['steps-of-energy', 'never-two-alike', 'metal-feels-cold'] },

  { id: 'only-up-or-down', lab: 'qubit', title: 'A question with two answers', level: 2, line: 'Send atoms through a magnet, and they come out up or down. Never in between, whatever you ask.',
    set: { view: 'magnets', a1: 0, second: false, third: false },
    shots: [
      { title: 'Little magnets', say: 'Silver atoms fly out of an oven. Each is a tiny magnet. The big magnet pulls them up or down, depending on how they point. They should point anywhere and spread out evenly.', reset: true, cam: { turn: 1 }, show: ['sent'] },
      { title: 'Two spots', say: 'But the plate shows two spots. Every atom says up or down, and all say it equally loudly. Otto Stern and Walther Gerlach saw this in 1922 and took it as proof of the atom as Bohr imagined it. The true reason was found three years later.', skip: 12, cam: { az: 60, el: 16, dist: 0.9 }, show: ['up', 'down', 'share'], secs: 10, holds: r => r.up > 5 && r.down > 5 },
      { title: 'Turn the question', say: 'Turn the magnet on its side. Were the atoms pointing up or down before? Now they say left or right, again with nothing in between. The answers depend on the question.', set: { a1: 90 }, reset: true, skip: 8, cam: { az: 40, el: 20, dist: 0.95 }, show: ['up', 'down'], secs: 10 },
      { title: 'Ask twice', say: 'Take only the atoms that said up, and ask them the same question again. All of them say up, every time. So the first answer was real, at least from then on.', set: { a1: 0, second: true, a2: 0 }, reset: true, skip: 14, cam: { az: 25, el: 18, dist: 1 }, show: ['up', 'down', 'share'], secs: 10, holds: r => r.down === 0 && r.up > 3 },
      { title: 'A bit that is not a bit', say: 'This property is called spin. It is the simplest thing in quantum theory: one question, two answers. Every magnet on your fridge lives from it, and so do some quantum computers.', cam: { az: 15, el: 22, dist: 1.05, turn: 1 }, show: ['share'] },
    ],
    yours: { text: 'Turn the second magnet by 60 degrees. The rule says three quarters should still say up. Count.', keys: ['a2'], set: { second: true, a2: 60, a1: 0 } },
    deep: x`An electron carries a turning motion that cannot be stopped, speeded up or slowed down. It is called **spin**, and it makes the electron a small magnet. The name is a loan: nothing we know of is actually rotating. Measured along any direction, the spin has only two values, $+\hbar/2$ and $-\hbar/2$.

If an atom has been found *up* and is then asked by a magnet turned by the angle $\theta$, the chance of *up* is

$$P(\text{up}) = \cos^2\frac{\theta}{2}$$

At 0° it is certain, at 90° half and half, at 180° impossible. Note the half angle. For the polarisation of light the same rule holds with the full angle. A spin-½ particle must be turned round **twice**, by 720 degrees, before its state is the same as at the start. That has been measured with neutrons.

Everything that has exactly two answers follows the same mathematics: the spin of an electron, the polarisation of a photon, two levels of an atom. That is why physicists speak simply of a *two-state system*, and engineers of a *qubit*.`,
    ask: { q: 'Atoms that said up are asked by a magnet turned by 90 degrees. What will a single atom say?', a: ['Certainly up', 'Up or down, half and half', 'Something in between'], right: 1, why: 'There are only two answers. Being surely up in one direction means knowing nothing about the direction at right angles.' },
    src: [S.stern, S.phys3, S.feynman], also: ['forgotten-answer', 'arrow-on-a-ball', 'third-filter'] },

  { id: 'forgotten-answer', lab: 'qubit', title: 'The answer that was forgotten', level: 2, line: 'Ask an atom a second question, and it forgets the first answer.',
    set: { view: 'magnets', a1: 0, second: true, a2: 90, third: false },
    shots: [
      { title: 'Surely up', say: 'The first magnet lets only the atoms go on that said up. If we asked them the same again, they would all say up. We have checked that.', reset: true, cam: { turn: 0.8 }, show: ['sent'] },
      { title: 'Now ask sideways', say: 'The second magnet lies on its side. Half say left, half say right. We keep only one of the two groups. What do we know about these atoms? Up, and also sideways. Or do we?', skip: 12, cam: { az: 40, el: 18, dist: 0.95 }, show: ['up', 'down', 'law'], secs: 10, holds: r => Math.abs(r.law - 50) < 0.01 },
      { title: 'Ask the first question again', say: 'A third magnet stands upright, like the first. All these atoms had said up. Now half of them say down. The first answer is gone.', set: { third: true, a3: 0 }, reset: true, skip: 26, cam: { az: 28, el: 18, dist: 1 }, show: ['up', 'down', 'share', 'law'], secs: 12, holds: r => r.down > 2 && r.up > 2 && Math.abs(r.law - 50) < 0.01 },
      { title: 'Not hidden, but absent', say: 'Quantum theory says: the atom does not carry two notes, one for each question. Being sure about one direction means that the other has no answer yet. Being sure about one direction means that the other has no answer yet.', cam: { az: 55, el: 22, dist: 0.9 }, show: ['law'], eq: '[S_z,S_x]=i\\hbar S_y' },
      { title: 'The order matters', say: 'Put on your shoes, then your socks: the order changes the result. So it is with quantum questions. This one fact, that two questions do not swap, is what sets the theory apart from all that came before.', cam: { az: 15, el: 24, dist: 1.05, turn: 1 } },
    ],
    yours: { text: 'Turn the middle magnet to 0 degrees and then slowly away. How does the last answer change?', keys: ['a2', 'a3'], set: { second: true, third: true, a2: 0, a3: 0 } },
    deep: x`In everyday life properties do not care about each other. A sock can be red *and* woollen, and checking the wool does not change the colour. The spin of an atom is different. *Up* is itself a combination of *left* and *right*:

$$|\text{up}\rangle=\tfrac{1}{\sqrt2}\big(|\text{left}\rangle+|\text{right}\rangle\big)$$

If the second magnet finds *right*, the state from then on is $|\text{right}\rangle$. And *right* is in turn an equal combination of *up* and *down*. So the third magnet finds half and half. It is the same story as with the three filters.

In the mathematics questions are tables of numbers, *matrices*, and multiplying matrices depends on the order. $S_z S_x$ is not the same as $S_x S_z$. When two questions do not swap, a sharp answer to one in general leaves the other open. For spin no state has sharp answers to both, nor for place and momentum. That is where the uncertainty relation comes from.

Could the atom still carry secret notes that the magnets merely upset? For a single atom one can invent such a story. For two atoms that belong together it fails, and it can be shown in a laboratory. That is Bell’s discovery.`,
    ask: { q: 'After three magnets (upright, sideways, upright) an atom says up. What would a fourth, sideways magnet show?', a: ['The same as the second one', 'Half and half', 'Always the opposite of the second'], right: 1, why: 'The third question has wiped out the sideways answer, just as the second had wiped out the upright one.' },
    src: [S.stern, S.feynman, S.phys3], also: ['only-up-or-down', 'arrow-on-a-ball', 'bells-bet', 'third-filter'] },

  { id: 'arrow-on-a-ball', lab: 'qubit', title: 'The arrow on the ball', level: 3, line: 'Every state of the simplest quantum thing is one point on a ball. That ball is a map of quantum theory.',
    set: { view: 'ball', th: 0, ph: 0, spin: false },
    shots: [
      { title: 'Two poles', say: 'All states of a spin fit on a ball. The north pole means up for certain, the south pole down for certain. An ordinary bit knows only these two points.', cam: { turn: 2 }, show: ['pu', 'pd'], holds: r => Math.abs(r.pu - 100) < 0.1 },
      { title: 'And everything between', say: 'A quantum state can be any point. At {p.th} degrees from the pole, the chance of up is {pu:0} per cent. But a measurement still gives only up or down.', set: { th: 60, ph: 40 }, cam: { az: 25, el: 14, dist: 0.95 }, show: ['pu', 'pd'], eq: 'P=\\cos^2\\frac{\\theta}{2}', holds: r => Math.abs(r.pu - 75) < 0.1 },
      { title: 'On the equator', say: 'On the equator, up and down are equally likely, all the way round. And yet all these points are different states. What differs is the phase: how the two waves stand to each other.', set: { th: 90 }, ramp: { ph: [0, 360] }, cam: { az: 10, el: 40, dist: 1 }, show: ['pu', 'pd'], eq: '|\\psi\\rangle=\\cos\\tfrac\\theta2\\,|0\\rangle+e^{i\\varphi}\\sin\\tfrac\\theta2\\,|1\\rangle', secs: 11, holds: r => Math.abs(r.pu - 50) < 0.1 },
      { title: 'It turns in a magnetic field', say: 'Switch on a magnetic field, and the arrow goes round, like a top that leans. In a hospital scanner the protons in your body do this, and the hum of their turning becomes a picture.', set: { th: 60, spin: true }, cam: { az: 20, el: 20, dist: 1 }, show: ['pu'], secs: 11, holds: r => Math.abs(r.pu - 75) < 0.5 },
      { title: 'All that fits in one qubit', say: 'A point on a ball takes two exact numbers. But if you ask, you get only a yes or a no, and the arrow jumps to a pole. Much goes in, little comes out. That is the art of quantum computing.', cam: { az: 40, el: 10, dist: 0.95, turn: 2 }, show: ['pu', 'pd'] },
    ],
    yours: { text: 'Place the arrow so that up comes in one case out of four.', keys: ['th', 'ph'], set: { spin: false, th: 90 } },
    deep: x`The general state of a two-state system is a combination of the two certain states:

$$|\psi\rangle = a\,|0\rangle + b\,|1\rangle,\qquad |a|^2+|b|^2=1$$

$a$ and $b$ are complex numbers, that is, arrows with a length and a direction. The square of the length is the chance. Turning both arrows together changes nothing that can be measured, so two angles remain, and two angles are a point on a sphere: the **Bloch sphere**.

The angle $\theta$ from the pole says how likely the two answers are. The angle $\varphi$ around says how the two waves are shifted against each other. It cannot be seen when one asks *up or down?*. But it decides what happens if one asks *left or right?*, or if the two waves are brought together again.

Everything that leaves a single quantum bit intact is a turn of this ball. A magnetic field turns it about its own direction, at 42.6 million rounds per second for a proton in one tesla. The gates of a quantum computer are short pulses that turn the ball by exact angles. And a disturbance from outside pulls the arrow into the inside of the ball: the state is no longer pure.`,
    ask: { q: 'Two states lie on opposite sides of the equator. Can one tell them apart?', a: ['No, both give up and down half and half', 'Yes, by asking sideways along that line', 'Only with a stronger magnet'], right: 1, why: 'They are the two certain answers to a sideways question. For upright questions they look the same, for that one they never do.' },
    src: [S.phys3, S.feynman], also: ['only-up-or-down', 'mix-twice', 'top-stays-up'] },

  { id: 'same-question', lab: 'bell', title: 'Two that answer together', level: 2, line: 'Two particles, far apart. Each answers by pure chance. And yet, asked the same, they always give opposite answers.',
    set: { model: 'quantum', rate: 4, free: false, a: 0, b: 0 },
    shots: [
      { title: 'A pair is born', say: 'A source sends out two particles, one to each side. On each side sits a device that asks a question and gets plus or minus. Look at one side alone: it is like tossing a coin.', reset: true, cam: { turn: 0.8 }, show: ['N', 'left'] },
      { title: 'Always opposite', say: 'Now compare. Whenever the left says plus, the right says minus. Always. The answers are pure chance, and at the same time perfectly linked. Physicists call such a pair entangled.', set: { rate: 60 }, reset: true, skip: 3, cam: { at: 'Bars', az: 10, el: 24, dist: 1.8 }, show: ['N', 'same', 'E'], holds: r => r.same === 0 && r.N > 20 },
      { title: 'Different questions', say: 'Turn the right device by 45 degrees. The link becomes weaker, but does not vanish. Turned by 90 degrees, the two know nothing of each other.', set: { b: 45, rate: 400 }, reset: true, skip: 4, cam: { az: 10, el: 20, dist: 1 }, show: ['same', 'E', 'q'], chart: 'E', eq: 'E=-\\cos(\\alpha-\\beta)', holds: r => Math.abs(r.E - r.q) < 0.12 },
      { title: 'No telephone', say: 'Can one send a message in this way? No. Nobody can choose the answer on one side, so the other side sees only noise. Only when both lists are laid side by side does the pattern appear.', cam: { az: -20, el: 26, dist: 1.1, turn: 1 }, show: ['left'], holds: r => Math.abs(r.left - 50) < 8 },
      { title: 'One thing in two places', say: 'The two do not have two states. They have one, together. Einstein thought there must be more: a hidden note in each particle. Whether he was right can be tested. That is the next film.', set: { b: 0, rate: 20 }, cam: { az: 0, el: 14, dist: 1 }, show: ['same'] },
    ],
    yours: { text: 'At which angle between the two devices do the answers agree in exactly one quarter of the cases?', keys: ['b', 'rate'], set: { rate: 1000, b: 30 } },
    deep: x`The state of the pair in the laboratory is

$$|\Psi\rangle=\frac{1}{\sqrt2}\big(|{\uparrow}{\downarrow}\rangle-|{\downarrow}{\uparrow}\rangle\big)$$

Read it like this: *the first up and the second down* and *the first down and the second up*, both at once, with equal weight. Nothing in it says what the first one is on its own. Knowing everything about the whole and nothing about the parts is impossible with everyday things. Erwin Schrödinger called it, in 1935, not *one* but *the* characteristic trait of quantum theory.

In the same year Einstein, Podolsky and Rosen argued: if I can tell the answer on the right from the answer on the left, without touching the right one, then the right one must have had this answer all along. So the theory, which does not contain such answers, is not complete.

It is a good argument. A red and a blue glove, posted in two boxes, behave exactly like this: open one, and you know the other. For equal questions gloves explain everything. For different questions they do not, as John Bell noticed in 1964.`,
    ask: { q: 'You measure plus on your particle. What changes for a friend who has the other one and does not know your result?', a: ['The friend now sees minus more often', 'Nothing: plus and minus still come half and half', 'The other particle disappears'], right: 1, why: 'Without your list the friend’s results are pure chance, before and after. This is why entanglement cannot send messages.' },
    src: [S.epr, S.phys3], also: ['bells-bet', 'only-up-or-down', 'mix-twice'] },

  { id: 'bells-bet', lab: 'bell', title: 'Bell’s bet', level: 3, line: 'A simple count shows that the world is not made of hidden answers. The limit is 2. Nature reaches 2.8.',
    set: { model: 'cards', rate: 2000, free: true, a: 0, a2: 90, b: 45, b2: 135 },
    shots: [
      { title: 'Two notes in the pocket', say: 'Suppose each particle carries a note with its answer to every question, written at the start. This model does so. Two questions are possible on each side, and they are picked at random.', reset: true, cam: { turn: 0.8 }, show: ['N', 'S'] },
      { title: 'A number that cannot exceed two', say: 'From the four combinations one makes a single number, S. With notes in the pocket, however clever, S can never be larger than two, apart from a little scatter. That is not physics but plain counting. Here it is {S:2}.', skip: 3, cam: { at: 'Bars', az: 12, el: 26, dist: 1.7 }, show: ['N', 'S', 'lim'], eq: 'S\\le 2', holds: r => r.N > 2000 && r.S < 2.15 },
      { title: 'What nature does', say: 'Now the same bet with real quantum pairs. Same questions, same count. S climbs to {S:2}. Quantum theory expects 2.83. No notes in the pocket can do that.', set: { model: 'quantum' }, reset: true, skip: 4, cam: { at: 'Bars', az: 0, el: 22, dist: 1.8 }, show: ['N', 'S', 'q', 'lim'], secs: 11, holds: r => r.S > 2.5 },
      { title: 'It has been done', say: 'In 1982 in Paris, in 2015 in Delft with 1.3 kilometres between the two sides, too far for any signal to help in time. The result was always the same. The Nobel Prize of 2022 honoured this work.', cam: { az: 25, el: 22, dist: 1.05, turn: 1 }, show: ['S', 'lim'], holds: r => r.S > 2.5 },
      { title: 'What has to go', say: 'At least one natural belief is wrong: that things have their answers before they are asked, that what I do here cannot matter there at once, or something we take even more for granted. Which one must go is still debated.', cam: { az: -10, el: 16, dist: 1 }, show: ['S'] },
    ],
    yours: { text: 'Can you find four angles that bring S above 2.83? Try hard. Quantum theory says no.', keys: ['a', 'a2', 'b', 'b2'], set: { model: 'quantum', free: true, rate: 3000 } },
    deep: x`Let each particle carry answers $A, A'$ for the left questions and $B, B'$ for the right ones, each $+1$ or $-1$. Then for every single pair

$$A(B-B')+A'(B+B')=\pm2$$

because one of the two brackets is always zero and the other is $\pm2$. The average over many pairs can therefore never lie outside −2 and 2. This is the inequality of Clauser, Horne, Shimony and Holt, a practical form of Bell’s discovery of 1964. No physics went into it, only three assumptions: the answers exist before the question (or are settled by something carried along), the choice on one side does not influence the other, and the questions are chosen independently of the particles.

Quantum theory gives $E=-\cos(\alpha-\beta)$ for each combination. With the angles 0°, 90°, 45° and 135° this adds up to $-2\sqrt2$, in size about 2.83, and no other choice gives more.

The experiments had to close every back door. The choice of question must come so late that no signal at the speed of light could tell the other side. And so many pairs must be caught that the lost ones cannot fake the result. Since 2015 both have been done together.

This does not mean that signals run faster than light. It means that the world cannot be cut into parts that each carry their own complete description.`,
    ask: { q: 'S = 2.83 has been measured. What follows, if the questions were chosen freely?', a: ['Messages can be sent faster than light', 'No theory with ready answers in each particle and no influence between the sides can be right', 'Quantum theory is the final theory'], right: 1, why: 'Bell’s proof rules out a whole class of theories, whatever their details. It does not prove quantum theory to be final.' },
    src: [S.bell, S.chsh, S.aspect, S.hensen], also: ['same-question', 'forgotten-answer'] },

  { id: 'never-two-alike', lab: 'crowds', title: 'Never two in the same state', level: 2, line: 'One rule, and it gives us chemistry, solid ground and white dwarfs: no two electrons in the same state.',
    set: { kind: 'fermions', N: 35, T: 3 },
    shots: [
      { title: 'Shelves of energy', say: 'Particles in a trap have levels, drawn here as shelves. The higher the shelf, the more places it has. At this temperature, {p.N} particles are spread over many shelves.', cam: { turn: 1.5 }, show: ['E', 'top'], reset: true },
      { title: 'Cool them down', say: 'Take the heat away. Ordinary things would all drop to the lowest shelf. These do not. Each place holds only one, so they pile up from below, like people in a theatre.', ramp: { T: [3, 0.05] }, cam: { az: 25, el: 16, dist: 1 }, show: ['E', 'top', 'most'], secs: 12, holds: r => r.most === 1 },
      { title: 'Full to the edge', say: 'Even without any heat they hold {E:1} steps of energy each, on average. They cannot give it away, because every lower place is taken. This is the pressure that no cooling removes.', set: { T: 0.05 }, reset: true, cam: { at: 'Edge', az: 15, el: 12, dist: 1.7 }, show: ['low', 'E', 'top'], holds: r => Math.abs(r.E - 3) < 0.15 && r.top <= 6 },
      { title: 'Why you do not fall through the floor', say: 'Electrons are such particles. In an atom they must fill shell above shell, and that makes chemistry. Press two solids together, and the electrons cannot share their places. So the floor carries you.', cam: { az: 40, el: 20, dist: 1.05, turn: 1 }, show: ['most'] },
      { title: 'Stars that lean on it', say: 'A white dwarf no longer burns. It has the mass of the Sun and the size of the Earth, and only this rule keeps it from collapsing. Up to 1.4 Suns, it holds.', set: { N: 84 }, reset: true, cam: { az: 10, el: 14, dist: 1.05 }, show: ['E', 'top'], holds: r => r.E > 4 },
    ],
    yours: { text: 'With how many particles is the fourth shelf exactly full? Count the places: 1, 3, 6, 10.', keys: ['N', 'T'], set: { kind: 'fermions', T: 0.05, N: 20 } },
    deep: x`Two electrons are not just similar, like two coins of the same mint. They are the same in every respect, so completely that swapping them cannot be noticed by anything. In quantum theory the state after the swap must then be the old one, up to a sign. There are two possibilities:

$$\psi(1,2)=+\psi(2,1)\qquad\text{or}\qquad\psi(1,2)=-\psi(2,1)$$

Particles with the minus sign are called **fermions**: electrons, protons, neutrons, quarks. Put both into the same state, and $\psi=-\psi$, which only zero can satisfy. The state does not exist. This is **Pauli’s principle** of 1925.

Particles with the plus sign are **bosons**: photons, and atoms like helium-4. They have no such ban, on the contrary.

Pauli’s rule builds the periodic table. The lowest level of an atom has room for two electrons, one with spin up and one with spin down. Then comes the next shell, with eight. The outermost electrons decide about chemistry. Without the rule all electrons would sit in the lowest level, all elements would be alike, and matter would shrink more and more as one added to it. That last sentence was proved mathematically only in 1967.`,
    ask: { q: 'Why does a full shelf of fermions keep its energy at absolute zero?', a: ['Because the particles repel each other electrically', 'Because every lower place is already taken', 'Because absolute zero can never be reached'], right: 1, why: 'The rule needs no force at all. Even particles without charge, such as neutrons, obey it, and neutron stars lean on it.' },
    src: [S.pauli, S.lieb, S.phys3], also: ['atoms-that-gather', 'levels-become-bands', 'atom-looks-like'] },

  { id: 'atoms-that-gather', lab: 'crowds', title: 'When atoms become one wave', level: 2, line: 'Cool the right kind of atoms far enough, and suddenly they all do the same thing.',
    set: { kind: 'bosons', N: 60, T: 6 },
    shots: [
      { title: 'A warm cloud', say: 'Sixty atoms in a trap, still warm. They are of the other kind, called bosons, which have nothing against sharing a place. For now they are scattered over many shelves.', reset: true, cam: { turn: 1.2 }, show: ['low', 'E'], holds: r => r.law < 5 },
      { title: 'Cooling', say: 'Take heat away, slowly. For a long time little happens on the lowest shelf. Then, below about {Tc:1} steps, a crowd begins to gather there, far more than chance alone would bring.', ramp: { T: [6, 1.2] }, cam: { az: 20, el: 16, dist: 1 }, show: ['low', 'law', 'Tc'], chart: 'shelf', secs: 14 },
      { title: 'All in one', say: 'Now about {law:0} of the sixty sit in the same lowest state. Their waves lie on top of each other and swing together. The cloud is a single wave that one can photograph.', set: { T: 1.2 }, reset: true, cam: { at: 'Lowest shelf', az: 15, el: 14, dist: 2.4 }, show: ['low', 'avg', 'law'], holds: r => r.law > 45 && r.avg > 40 },
      { title: 'Marbles would not', say: 'The same number of ordinary marbles, equally cold. Only about {law:0} are at the bottom. Bosons like company: the more are in a state, the more likely the next one joins.', set: { kind: 'marbles' }, reset: true, cam: { az: 25, el: 18, dist: 1 }, show: ['low', 'law'], holds: r => r.law < 20 },
      { title: 'The coldest places we know', say: 'In 1995 it was done with rubidium atoms, at less than a millionth of a degree above absolute zero. That is colder than anything we know in empty space. The laser and the superconductor are relatives.', set: { kind: 'bosons' }, reset: true, cam: { az: 5, el: 12, dist: 1.05, turn: 1 }, show: ['low'] },
    ],
    yours: { text: 'At which temperature is half of the crowd on the lowest shelf?', keys: ['T', 'N'], set: { kind: 'bosons', N: 84, T: 3 } },
    deep: x`Satyendra Nath Bose found in 1924 a new way of counting light particles, and Einstein applied it to atoms. If particles cannot be told apart, then *one here, one there* is a single case and not two. This makes the cases in which all sit together relatively more likely.

On average a state with the energy $E$ then holds

$$\bar n=\frac{1}{e^{(E-\mu)/kT}-1}$$

particles. When the temperature falls, the higher states can hold only a limited number. What is left over must go into the lowest one. In a large trap this sets in suddenly, below

$$kT_c = 0.94\,\hbar\omega\,N^{1/3}$$

where $\hbar\omega$ is the step between two shelves. For small numbers of particles, as in the laboratory, the change is softer and comes a little lower.

One can also picture it with waves. The colder an atom, the longer its de Broglie wave. When the waves become as long as the distance between the atoms, they overlap, and the atoms lose their separate identity.

Bosons are the reason for laser light, in which countless photons share one state, and for superfluid helium, which creeps out of its cup.`,
    ask: { q: 'Why can a cloud of electrons not simply condense like this?', a: ['They are too light', 'They are fermions: no two in the same state', 'They are too fast'], right: 1, why: 'Only bosons may share a state. In a superconductor electrons get round the rule by forming pairs, and a pair behaves nearly like a boson.' },
    src: [S.bec, S.phys3], also: ['never-two-alike', 'metal-feels-cold', 'dot-by-dot'] },

  { id: 'mix-twice', lab: 'gates', title: 'Two times chance makes certainty', level: 2, line: 'Mix a quantum bit once, and it is random. Mix it twice, and the chance is gone again.',
    set: { prog: 'twice', at: 0, noise: 0 },
    shots: [
      { title: 'A bit at rest', say: 'One quantum bit. The two columns show how likely the answers 0 and 1 are. At the start it is surely 0. The small arrow on top shows the direction of its wave.', play: false, cam: { turn: 1 }, show: ['step'] },
      { title: 'Mix it', say: 'A short pulse of microwaves mixes it. Now 0 and 1 have equal weight. If you looked now, you would get one or the other by pure chance, like a tossed coin.', set: { at: 1 }, cam: { az: 20, el: 18, dist: 0.95 }, show: ['step', 'note'] },
      { title: 'Mix it again', say: 'Toss a coin twice, and it is still chance. But mix the qubit twice, and it is back at 0, for certain. The two ways that lead to 1 have cancelled, like the dark stripes behind two slits.', set: { at: 3 }, cam: { az: 5, el: 14, dist: 0.95 }, show: ['step', 'note', 'pure'] },
      { title: 'With a disturbance', say: 'Let the world disturb the bit a little after each step. The cancelling is no longer perfect. The magic is not in the bit. It is in the arrows staying in step.', set: { noise: 0.3 }, cam: { az: 25, el: 22, dist: 1 }, show: ['pure'], holds: r => r.pure < 0.95 },
      { title: 'What computing means here', say: 'A quantum computer does not simply try all answers at once. It arranges the arrows so that wrong answers cancel and right ones add up. That is hard, and it works only for some problems.', set: { noise: 0 }, cam: { az: 10, el: 16, dist: 1, turn: 1 }, show: ['pure'] },
    ],
    yours: { text: 'Go through the steps one by one, then add a disturbance. When does the answer become mere chance?', keys: ['at', 'noise'], set: { prog: 'twice', at: 3, noise: 0 } },
    deep: x`The mixing step is called the **Hadamard gate**. It does this:

$$|0\rangle\to\tfrac{1}{\sqrt2}(|0\rangle+|1\rangle),\qquad |1\rangle\to\tfrac{1}{\sqrt2}(|0\rangle-|1\rangle)$$

Note the minus sign. Start with $|0\rangle$ and apply it twice. Two ways lead to $|1\rangle$: through 0 with the weight $+\tfrac12$, and through 1 with the weight $-\tfrac12$. Together they are zero. Two ways lead to $|0\rangle$, both with $+\tfrac12$: together one.

With chances this could never happen. Chances are positive, and more ways always mean more chance. The weights of quantum theory, the **amplitudes**, have a direction, and they can cancel. That is the whole difference between a quantum bit and a coin.

If something in the surroundings learns whether the bit was 0 or 1 in between, the two ways no longer belong to the same final state, and they cannot cancel. Then the qubit really is just a coin. Keeping billions of steps free of that is the great difficulty in building quantum computers, and the reason why so much work goes into correcting errors.`,
    ask: { q: 'Someone measures the qubit between the two mixing steps. What comes out at the end?', a: ['Always 0, as before', '0 or 1, half and half', 'Always 1'], right: 1, why: 'The measurement tells which way was taken. The two ways can no longer cancel, just as the stripes vanish when the slits are watched.' },
    src: [S.phys3, S.zurek], also: ['eight-boxes', 'dot-by-dot', 'arrow-on-a-ball'] },

  { id: 'eight-boxes', lab: 'gates', title: 'Finding the right box in two looks', level: 3, line: 'A prize in one of eight boxes. With quantum bits, two questions find it 95 times in a hundred.',
    set: { prog: 'grover', mark: 5, at: 1, noise: 0 },
    shots: [
      { title: 'Eight boxes', say: 'Three quantum bits can count eight boxes. After the first step all eight have the same weight. If you looked now, you would hit the prize with a chance of {win:1} per cent.', play: false, cam: { turn: 0.8 }, show: ['win', 'num'], holds: r => Math.abs(r.win - 12.5) < 0.01 },
      { title: 'Mark the prize', say: 'Now one question to the checker: is it this one? Asked of all boxes together, it does only one thing. It turns the arrow of the right box round. The columns do not change at all.', set: { at: 2 }, cam: { at: 'Winner', az: 15, el: 28, dist: 1.6 }, show: ['step', 'win'], holds: r => Math.abs(r.win - 12.5) < 0.01 },
      { title: 'Mirror at the average', say: 'Then every weight is mirrored at the average of all. The turned one lies far below, so it lands far above. All others shrink. The chance jumps to {win:0} per cent.', set: { at: 3 }, cam: { at: 'Winner', az: 5, el: 16, dist: 1.8 }, show: ['step', 'win'], chart: 'P', holds: r => Math.abs(r.win - 78.125) < 0.01 },
      { title: 'Once more', say: 'The same two steps again: {win:1} per cent. Someone who opens boxes one after the other has found the prize after two looks in only one case out of four.', set: { at: 5 }, cam: { az: 12, el: 18, dist: 1 }, show: ['win'], chart: 'P', holds: r => Math.abs(r.win - 94.531) < 0.01 },
      { title: 'And do not overdo it', say: 'A third round, and the chance falls to {win:0} per cent. The arrows have turned too far. A quantum search is like a swing: you must jump off at the right moment.', set: { at: 7 }, cam: { az: 20, el: 20, dist: 1.05 }, show: ['step', 'win'], holds: r => r.win < 40 },
    ],
    yours: { text: 'Hide the prize in another box. Then see how much disturbance the search can take.', keys: ['mark', 'noise', 'at'], set: { prog: 'grover', at: 5, noise: 0.05 } },
    deep: x`This is Lov Grover’s search of 1996. Among $N$ boxes an ordinary search needs $N/2$ looks on average. The quantum search needs about

$$\frac{\pi}{4}\sqrt N$$

For eight boxes the difference is small. For a million it is 785 instead of half a million. It has been proved that no quantum method can do better.

What happens can be drawn in a plane. The state is an arrow, and the prize is one of the two axes. Marking mirrors the arrow at one line, the step with the average mirrors it at another. Two mirrors make a turn. Each round turns the arrow by the same angle towards the prize, and if you go on, past it.

Note what the search does not do. It does not try all boxes and hand you the right answer. All eight possibilities are in the state, but one look gives one result only. The art lies in turning the weights so that this one result is very likely the right one.

A few problems allow much larger gains. Peter Shor found in 1994 a method for splitting large numbers into factors, on which much of today’s encryption relies. For most everyday tasks a quantum computer is of no use at all.`,
    ask: { q: 'Why can one not read all eight results at once from three qubits?', a: ['The display is too small', 'A measurement gives a single result, and the rest is gone', 'It is possible, but slow'], right: 1, why: 'Three qubits hold eight numbers, but a look returns three plain bits. Only the interference before the look can be used.' },
    src: [S.grover, S.shor], also: ['mix-twice', 'arrow-on-a-ball'] },

  { id: 'clock-of-light', lab: 'clocks', title: 'Why moving clocks run slow', level: 2, line: 'All you need is a mirror, a flash of light and one fact: light has the same speed for everyone.',
    set: { view: 'light', b: 0 },
    shots: [
      { title: 'The simplest clock', say: 'A flash of light runs up and down between two mirrors. Each arrival at the bottom is a tick. Both clocks are at rest, and they tick together.', reset: true, cam: { turn: 0.8 }, show: ['n1', 'n2'], holds: r => Math.abs(r.g - 1) < 1e-9 },
      { title: 'One of them flies past', say: 'Now the orange clock moves with {p.b} of the speed of light. Follow its flash: seen from here, it runs along a slanted line. The way is longer.', set: { b: 0.6 }, reset: true, cam: { az: 8, el: 14, dist: 1.05 }, show: ['g', 'path'], secs: 10, holds: r => Math.abs(r.g - 1.25) < 1e-6 },
      { title: 'The one fact', say: 'If the flash were a ball, it would simply be faster for us. But light has the same speed for everyone. This has been measured again and again. So a longer way takes more time, and the clock ticks more slowly.', cam: { az: 20, el: 20, dist: 0.95 }, show: ['g', 'path'], eq: '\\gamma=\\frac{1}{\\sqrt{1-v^2/c^2}}' },
      { title: 'Not only this clock', say: 'If another clock on board, or a heart, ran differently, the crew could notice that they are moving. That is impossible. So everything on board runs slowly: time itself.', cam: { az: 35, el: 26, dist: 1.05, turn: 0.8 }, show: ['n1', 'n2'] },
      { title: 'Very fast', say: 'At {p.b} of the speed of light, the moving clock is {g:1} times slower, and by our measurement it is only {short:0} per cent as long. Seen from on board, our clock is the slow one.', set: { b: 0.95 }, reset: true, skip: 1, cam: { az: 5, el: 16, dist: 1.1 }, show: ['g', 'short'], chart: 'g', secs: 11, holds: r => r.g > 3.1 && r.g < 3.3 },
    ],
    yours: { text: 'At which speed does the moving clock run at exactly half the pace?', keys: ['b'], set: { b: 0.8 } },
    deep: x`Let the mirrors be one length $H$ apart. For someone on board, a tick up takes $t' = H/c$. For us the clock moves on by $vt$ during that time, and the flash runs along the long side of a right triangle:

$$(ct)^2=(vt)^2+H^2\quad\Rightarrow\quad t=\frac{t'}{\sqrt{1-v^2/c^2}}$$

That is all: Pythagoras, and one fact. The fact is that light has the same speed for everyone, however they move. Maxwell’s equations say so, and every experiment since 1887 agrees.

The effect has been measured in many ways. Muons, short-lived relatives of the electron, are made high up in the air by cosmic rays. They live two microseconds on average, enough for some 660 metres. Yet many reach the ground, because their clock runs slowly for us. In a storage ring at CERN muons at 99.94 per cent of the speed of light lived 29 times longer. In 1971 atomic clocks were flown round the world in airliners, and the differences came out as calculated.

At everyday speeds nothing of this shows. In a jet at 900 kilometres per hour the speed alone puts your clock back by one second in about ninety thousand years. (The height does the opposite, and more strongly.)`,
    ask: { q: 'You sit in the fast ship. What do you notice about your own clock?', a: ['It runs slowly', 'Nothing unusual at all', 'It stands still'], right: 1, why: 'Everything on board, your thoughts included, runs at the same pace. Only comparing with someone who moves differently shows it.' },
    src: [S.sr, S.bailey, S.hafele, S.phys3], also: ['twins', 'near-light-speed', 'clock-deep-down'] },

  { id: 'twins', lab: 'clocks', title: 'The twin who came back younger', level: 2, line: 'Two twins, one journey. When they meet again, they have different ages. Nothing about it is a trick.',
    set: { view: 'twins', b: 0.8, years: 10 },
    shots: [
      { title: 'A map of space and time', say: 'Time runs upwards, distance to the right. The blue twin stays at home and goes straight up. The orange one leaves with {p.b} of the speed of light.', reset: true, cam: { turn: 0.3 }, show: ['home', 'far'], secs: 10 },
      { title: 'White dots are birthdays', say: 'Each dot marks one year on the twin’s own clock. On the slanted line the dots lie farther apart: moving clocks run slow, as we have seen.', cam: { at: 'Turning point', az: 5, el: 6, dist: 1.9 }, show: ['home', 'trip'] },
      { title: 'They meet again', say: 'At home {home:0} years have passed, on board only {trip:0}. The traveller is {young:0} years younger. Both count correctly. They have simply taken different ways through time.', skip: 8, cam: { at: 'Reunion', az: -5, el: 8, dist: 2 }, show: ['home', 'trip', 'young'], holds: r => Math.abs(r.trip - 6) < 1e-6 },
      { title: 'But is it not all relative?', say: 'Could the traveller not say that the Earth went away and came back? No. One of them had to turn round, and felt it. The straight line and the bent one are not the same.', cam: { az: 12, el: 10, dist: 1.1 }, show: ['far'] },
      { title: 'The odd geometry of time', say: 'On paper, the straight line between two points is the shortest. In spacetime it is the longest: whoever goes straight on ages most. All the strangeness of relativity lies in one minus sign.', cam: { az: 0, el: 6, dist: 1.05 }, show: ['young'], eq: '\\tau^2 = t^2 - x^2/c^2' },
    ],
    yours: { text: 'Send the traveller off for 40 years of home time. Which speed is needed to age only 10 years?', keys: ['b', 'years'], set: { years: 40, b: 0.9 } },
    deep: x`Your own watch does not measure *the* time. It measures the length of your way through spacetime. For a piece of the way with a steady speed that length is

$$\Delta\tau=\sqrt{\Delta t^2-\Delta x^2/c^2}$$

It looks like Pythagoras, but with a minus. For the twin at home $\Delta x=0$, and 10 years are 10 years. For the traveller each half is $\sqrt{5^2-4^2}=3$ years, together 6.

What about the view from the ship? On the way out, the traveller finds that the clock at home runs slowly, and rightly so. The same on the way back. The missing years are in the turning point: there the traveller changes from one steadily moving ship to another, and with it the answer to the question what is happening at home *right now*. For distant places *now* depends on how you move.

This is not science fiction. The atomic clocks that were flown round the world in 1971 were twins of this kind. The largest difference any human has built up so far is nearly three hundredths of a second, gathered by a cosmonaut who spent more than three years in orbit.`,
    ask: { q: 'Both twins travel, in opposite directions, equally fast and equally far, and come back. Who is younger?', a: ['The one who left first', 'Neither: they have the same age', 'It cannot be known'], right: 1, why: 'Their ways through spacetime have the same length. Compared with everybody at home, both are younger.' },
    src: [S.sr, S.hafele, S.phys3], also: ['clock-of-light', 'near-light-speed', 'clock-deep-down'] },

  { id: 'clock-deep-down', lab: 'clocks', title: 'Time runs slower downstairs', level: 2, line: 'Your head is older than your feet. The difference is tiny, and it is what we call falling.',
    set: { view: 'depth', q: 1.392e-9 },
    shots: [
      { title: 'Two clocks', say: 'One clock is far away from everything. The other stands on the ground of the Earth. It loses {lost} each year. That is little, but good clocks notice a thousand million times less.', reset: true, cam: { turn: 0.8 }, show: ['lost', 'step'] },
      { title: 'One metre is enough', say: 'Lift a clock by one metre, and it gains {step:1} nanoseconds in a year. In 2010 it was measured with a step of 33 centimetres, less than two stairs.', cam: { az: 25, el: 26, dist: 0.95 }, show: ['step'], holds: r => Math.abs(r.step - 3.45) < 0.05 },
      { title: 'Your phone knows', say: 'The clocks of navigation satellites run ahead of ours by {gps:1} microseconds each day. In that time light travels more than eleven kilometres. Without the correction the system would soon be useless.', cam: { az: -15, el: 34, dist: 1.05 }, show: ['gps'], holds: r => Math.abs(r.gps - 38.5) < 0.2 },
      { title: 'On a neutron star', say: 'With the mass of the Sun and a half in a ball with a radius of twelve kilometres, a clock on the ground runs at {rate:0} per cent of the pace. Someone there would see the universe age in fast motion.', set: { q: 0.345 }, reset: true, cam: { az: 10, el: 24, dist: 1 }, show: ['rate', 'lost'], secs: 11, holds: r => Math.abs(r.rate - 80.9) < 0.3 },
      { title: 'Next to a black hole', say: 'Hover close to the edge of a black hole, and only {rate:0} per cent are left. At the edge itself, seen from afar, the clock seems to stand still. And from beyond it nothing comes back.', set: { q: 0.9 }, reset: true, cam: { az: 30, el: 18, dist: 0.95 }, show: ['rate', 'lost'], eq: '\\frac{\\tau}{t}=\\sqrt{1-\\frac{r_s}{r}}', holds: r => Math.abs(r.rate - 31.6) < 0.2 },
    ],
    yours: { text: 'How deep must the clock sit to run at half the pace?', keys: ['q'], set: { q: 0.5 } },
    deep: x`Einstein called it the happiest thought of his life: someone who falls does not feel their own weight. In a falling lift everything floats, as if there were no gravity. And in a rocket that speeds up, everything presses to the floor, as if there were.

Think of a flash sent from the floor to the ceiling of that rocket. While it is on its way, the ceiling gets faster and runs away from it. The waves arrive stretched, and the clock on the floor seems slow. If a rocket cannot be told from gravity, the same must hold on Earth. In 1960 Pound and Rebka measured it in a tower 22 metres high.

For a mass with the *Schwarzschild radius* $r_s=2GM/c^2$ (9 millimetres for the Earth, 3 kilometres for the Sun) a clock at the distance $r$ runs at $\sqrt{1-r_s/r}$ of the full pace.

And now the turn. Things that are left alone take the way on which they age most. Up there time runs faster, so a thrown ball gains by going up. Going too fast costs time. The best compromise is the curve of a throw. **Gravity is, to a very good approximation, the slope of time.** The curvature of space adds the same amount again only for things as fast as light.`,
    ask: { q: 'Where does a person age more slowly?', a: ['On a mountain', 'At sea level', 'No difference'], right: 1, why: 'Deeper down in the gravity of the Earth, time runs a little more slowly. On Mount Everest you gain about 30 microseconds a year.' },
    src: [S.pound, S.chou, S.ashby, S.will], also: ['clock-of-light', 'light-bends', 'black-hole-looks', 'nature-picks-a-path'] },

  { id: 'orbit-that-turns', lab: 'curved', title: 'The orbit that would not close', level: 3, line: 'Mercury was off by 43 seconds of arc in a century. It took a new theory of space and time to explain them.',
    set: { view: 'orbit', far: 22, near: 9, newton: true },
    shots: [
      { title: 'Newton’s perfect ellipse', say: 'A small body circles a heavy one. With Newton’s gravity the path closes: round after round, the same ellipse. The farthest point stays where it is.', reset: true, cam: { turn: 0.8 }, show: ['turn', 'laps'], secs: 11, holds: r => typeof r.turn !== 'number' || Math.abs(r.turn) < 0.5 },
      { title: 'Einstein’s rosette', say: 'Now with curved spacetime. Close to the mass there is a little more pull than Newton thought. The body swings round too far, and the whole ellipse turns, {turn:0} degrees with each round.', set: { newton: false }, reset: true, skip: 9, cam: { az: 10, el: 55, dist: 1 }, show: ['turn', 'laps', 'r'], secs: 12, holds: r => r.turn > 45 && r.turn < 60 },
      { title: 'Mercury', say: 'For Mercury the effect is tiny: {merc:1} seconds of arc in a hundred years. But astronomers had known it since 1859, and nobody could explain it. In 1915 Einstein’s theory gave exactly this number.', cam: { az: 25, el: 40, dist: 1.05 }, show: ['merc'], eq: '\\Delta\\varphi=\\frac{6\\pi G M}{c^2\\,a\\,(1-e^2)}', holds: r => Math.abs(r.merc - 43) < 0.1 },
      { title: 'Closer in', say: 'Closer to the mass, the ellipse turns by {turn:0} degrees at every round. The path becomes a flower. Around the black hole in the middle of our galaxy, a star has been seen doing the same, more gently.', set: { far: 20, near: 4.5 }, reset: true, skip: 8, cam: { az: 0, el: 48, dist: 0.95 }, show: ['turn', 'laps'], secs: 12, holds: r => r.turn > 95 },
      { title: 'What the funnel means', say: 'The funnel shows how space is bent: there is more room near the mass than one would think from outside. It is a drawing of space only. Most of gravity lies in the bending of time.', cam: { at: 'Mass', az: 20, el: 24, dist: 3 }, show: ['r'] },
    ],
    yours: { text: 'Make the orbit rounder by bringing the farthest point closer. Does it turn more or less?', keys: ['far', 'near'], set: { newton: false, far: 14, near: 9 } },
    deep: x`Newton’s law, $F\sim1/r^2$, has a rare property: every bound orbit closes after one round. Change the law even slightly, and the ellipse begins to turn. The other planets pull at Mercury and turn its orbit by about 530 seconds of arc per century. Measured, after taking out the slow turning of the Earth’s axis, are 43 more.

In general relativity the motion can be described by Newton’s formula plus one extra piece, which only matters close to the mass:

$$V(r)=-\frac{GM}{r}+\frac{L^2}{2r^2}-\frac{GM L^2}{c^2 r^3}$$

The last term has no counterpart in Newton’s physics. It pulls more strongly close in, so the body turns farther before it gets out again. Below three Schwarzschild radii it wins: no stable circle exists there any more, and the slightest nudge can send a circling body in.

When Einstein found that the 43 seconds came out without any adjusting, he wrote that he had been beside himself with joy for days. Today the same formula is tested with pulsars that circle each other in hours and turn by several degrees a year, and with the star S2 near the centre of the Milky Way.`,
    ask: { q: 'Why was Mercury, of all planets, the one that gave the hint?', a: ['It is the smallest planet', 'It is closest to the Sun, where spacetime is bent most', 'It has no moon'], right: 1, why: 'The effect grows quickly near the Sun, and Mercury’s long ellipse makes it easy to see the turning.' },
    src: [S.will, S.s2, S.phys1], also: ['orbits-are-ellipses', 'light-bends', 'clock-deep-down', 'weight-nobody-sees'] },

  { id: 'light-bends', lab: 'curved', title: 'How the Sun bends starlight', level: 2, line: 'In 1919 two expeditions looked at stars beside a darkened Sun. They had moved.',
    set: { view: 'light', b: 22 },
    shots: [
      { title: 'A ray passes a mass', say: 'Light has no mass, and still it does not go straight on past a heavy body. It goes as straight as it can, in a space and time that are bent.', cam: { turn: 0.8 }, show: ['turn'], holds: r => r.turn > 5 && r.turn < 9 },
      { title: 'Closer to the mass', say: 'The nearer the ray passes, the more it is bent. We always think that light has come to us in a straight line. So we see the star in a place where it is not.', ramp: { b: [22, 6] }, cam: { az: 10, el: 52, dist: 1 }, show: ['turn', 'weak'], secs: 11, holds: r => r.turn > 25 },
      { title: 'The test', say: 'At the edge of the Sun, Einstein’s theory says {sun:2} seconds of arc. If only time were bent, it would be half as much: {half:2}. In May 1919 the Moon covered the Sun, and the stars beside it were photographed.', set: { b: 12 }, cam: { az: -10, el: 40, dist: 1.02 }, show: ['sun', 'half'], eq: '\\alpha=\\frac{4GM}{c^2 b}', holds: r => Math.abs(r.sun - 1.751) < 0.005 && Math.abs(r.half - r.sun / 2) < 1e-3 },
      { title: 'Einstein overnight', say: 'The plates agreed with the larger number, and Einstein became famous within days. Today radio telescopes have confirmed it to about one part in ten thousand.', cam: { az: 20, el: 34, dist: 1.05, turn: 0.8 }, show: ['sun'] },
      { title: 'At the brink', say: 'Right beside a black hole, light can be turned back or run round in circles. Whole galaxies act as lenses, too: they show us distant objects enlarged, bent into arcs, and sometimes several times over.', set: { b: 2.7 }, cam: { at: 'Mass', az: 15, el: 44, dist: 2.6 }, show: ['turn'], holds: r => r.turn > 150 },
    ],
    yours: { text: 'Find the distance at which the light is turned by a right angle.', keys: ['b'], set: { b: 3.5 } },
    deep: x`Newton, too, had wondered whether bodies act on light. If one treats light as a stream of very fast particles, one gets a bending of 0.875 seconds of arc at the edge of the Sun. Einstein got the same formula in 1911, when he had understood only the bending of time. In the finished theory of 1915 the bending of space came on top, and it doubles the result:

$$\alpha=\frac{4GM}{c^2 b}=1.75''$$

Here $b$ is the distance at which the ray would pass if it went straight. For slow bodies the bending of space hardly matters. For light both parts count equally. That is why light is such a good test.

The laboratory does not use the formula. It follows the ray step by step in the exact geometry round a mass, and so it also shows what happens close in, where the formula fails. At $b=2.6$ Schwarzschild radii the ray circles the hole. What comes closer is lost. This edge makes the dark disc in the pictures of the Event Horizon Telescope.

A second of arc is the width of a small coin seen from about four kilometres away.`,
    ask: { q: 'Light has no mass. Why does gravity act on it?', a: ['It has a very small mass after all', 'Gravity is the shape of spacetime, and light moves in spacetime', 'The air around the Sun bends it'], right: 1, why: 'Everything that moves, moves through spacetime. Bent spacetime leaves no straight line to follow, for anything.' },
    src: [S.eddington, S.will, S.eht], also: ['orbit-that-turns', 'light-goes-round', 'black-hole-looks', 'weight-nobody-sees'] },

  { id: 'ripples-of-space', lab: 'curved', title: 'When space itself trembles', level: 2, line: 'Two black holes collide, and a thousand million years later a mirror moves by less than a proton.',
    set: { view: 'wave', left: 8 },
    shots: [
      { title: 'Two black holes', say: 'Two black holes circle each other, each some thirty times as heavy as the Sun. They stir spacetime, and the stirring runs outwards at the speed of light.', cam: { at: 'Two black holes', az: 30, el: 18, dist: 3 }, show: ['f'] },
      { title: 'What the wave does', say: 'A ring of beads floats in its path. When the wave passes, the ring is stretched one way and squeezed the other, then the other way round. No force pulls at the beads. The space between them changes.', cam: { at: 'Ring of beads', az: 20, el: 14, dist: 1.6 }, show: ['f', 'h'] },
      { title: 'Hugely exaggerated', say: 'Here you see it enormously enlarged. In truth a length changes by one part in a thousand million million million. Over the 4 kilometres of a detector that is {arm:4} of the width of a proton.', cam: { az: 25, el: 20, dist: 1 }, show: ['h', 'arm'], eq: 'h=\\frac{\\Delta L}{L}', holds: r => r.arm < 0.01 },
      { title: 'The chirp', say: 'The waves carry energy away. The two come closer, circle faster, and the wave gets higher and stronger, until they touch. Turned into sound, it is a short chirp.', ramp: { left: [2, 0.02] }, cam: { az: 35, el: 24, dist: 1.05, turn: 1 }, show: ['f', 'arm'], chart: 'chirp', secs: 12, holds: r => r.f > 60 },
      { title: 'A new sense', say: 'On 14 September 2015 this chirp passed through the Earth and was heard for the first time. Three Suns’ worth of mass had turned into waves of space. Hundreds of such events have been caught since.', set: { left: 0.3 }, cam: { az: 15, el: 16, dist: 1.05 }, show: ['f', 'h'] },
    ],
    yours: { text: 'How long before the collision does the pitch reach 50 waves a second?', keys: ['left'], set: { left: 1 } },
    deep: x`If space can be bent, the bending can also swing. Einstein calculated this in 1916 and doubted for years whether it was real. A mass that moves back and forth sends out waves that run at the speed of light and stretch lengths across their path by a tiny fraction $h$.

Two bodies that circle each other radiate at twice their rate of turning. The energy comes from their orbit, so they approach each other and get faster. In the simplest approximation the pitch grows with the time $\tau$ that is left before they meet:

$$f=\frac1\pi\left(\frac{5}{256\,\tau}\right)^{3/8}\left(\frac{G\mathcal M}{c^3}\right)^{-5/8}$$

$\mathcal M$ is a mixture of the two masses, the *chirp mass*. Whoever hears the chirp can read the masses from it.

The detectors LIGO and Virgo send laser light through two arms at right angles, back and forth many times, and let the two rays cancel. If one arm becomes longer than the other, light appears. The laboratory uses numbers like those of the first event: 36 and 29 solar masses, about 1.3 thousand million light years away. It follows the simple formula, which no longer holds for the last few turns.`,
    ask: { q: 'Why can one not feel a gravitational wave from a distant collision?', a: ['It is absorbed by the air', 'It changes your height by far less than the width of an atomic nucleus', 'It passes the Earth by'], right: 1, why: 'One part in 10²¹ of two metres is a millionth of the width of a proton. The wave goes through everything, almost without a trace.' },
    src: [S.ligo, S.will], also: ['orbit-that-turns', 'light-bends', 'black-hole-looks'] },

  { id: 'nature-picks-a-path', lab: 'paths', title: 'How nature picks a path', level: 2, line: 'A ball could fly in countless ways. It takes the one for which a certain number is smallest.',
    set: { view: 'throw', b: 0.7, w: 0 },
    shots: [
      { title: 'Which way?', say: 'A ball is thrown here and caught there, one second later. The orange way would do, and so would endlessly many others. Why does it always take the blue one?', cam: { turn: 0.6 }, show: ['S', 'S0'], holds: r => r.more > 0.5 },
      { title: 'A price for every way', say: 'Give each way a price: at every moment, energy of motion minus energy of height, added up over the flight. Physicists call it the action. For this way it is {S:2}.', cam: { at: 'Flight', az: 8, el: 8, dist: 1.4 }, show: ['S'], eq: 'S=\\int\\left(\\tfrac12 m v^2 - m g h\\right)dt' },
      { title: 'The bowl of all ways', say: 'Every point of this bowl is one way to fly. Its height is the price. Slide towards the true way, and the ball rolls to the bottom: no other way is cheaper.', ramp: { b: [0.7, 0] }, cam: { at: 'Bowl', az: 25, el: 30, dist: 1.7 }, show: ['S', 'S0', 'more'], secs: 11, holds: r => Math.abs(r.more) < 1e-6 },
      { title: 'Any deviation costs', say: 'A little wiggle, and the price goes up again. Near the bottom it hardly changes at all: that is how one recognises the true way. Newton’s laws follow from this one sentence.', set: { b: 0, w: 0.3 }, cam: { az: 12, el: 18, dist: 1 }, show: ['S', 'more'], chart: 'S', holds: r => r.more > 0.3 },
      { title: 'Does the ball know?', say: 'It looks as if the ball tried all ways and then chose. For three hundred years that seemed a strange way of speaking. Then quantum theory showed that something like it is true.', set: { w: 0 }, cam: { az: 20, el: 20, dist: 1.05, turn: 0.8 }, show: ['S0'] },
    ],
    yours: { text: 'Change bulge and wiggle together. Is there any way with a smaller action than the true one?', keys: ['b', 'w'], set: { b: 0.3, w: 0.2 } },
    deep: x`There are two ways of stating a law of motion. Newton’s goes from moment to moment: here is a force, so the speed changes like this. The other looks at the whole way from start to finish and compares it with all others. It was developed by Maupertuis, Euler, Lagrange and Hamilton.

To each path belongs a number, the **action**:

$$S=\int_{t_1}^{t_2}\big(E_{\text{motion}}-E_{\text{height}}\big)\,dt$$

The true path is the one near which $S$ does not change at first order: at the bottom of the bowl the ground is level. (With other forces, such as a spring, and for longer times it need not be the lowest point, only a level one.)

A ball that wants a small sum has two wishes. It would like to be high up, because there the second part is large and is subtracted. But climbing quickly makes the first part large. The best compromise is the parabola.

The great advantage: the same sentence works for everything. Write down the right action and you get the equations of light, of the electron, of curved spacetime. All known fundamental laws can be written in this way, and the symmetries of the action are what Noether’s theorem speaks about.`,
    ask: { q: 'What marks the true path among all others?', a: ['It is the shortest', 'A small change of the path hardly changes the action', 'It has the greatest speed'], right: 1, why: 'At the bottom of a bowl the ground is level. This is the exact condition, and Newton’s equation follows from it.' },
    src: [S.feynman, S.noether, S.paths], also: ['every-path-at-once', 'round-dish', 'push-and-mass'] },

  { id: 'every-path-at-once', lab: 'paths', title: 'Every path at once', level: 3, line: 'Quantum theory takes all ways and adds a small arrow for each. The straight line is what survives.',
    set: { view: 'sum', n: 12, win: 1 },
    shots: [
      { title: 'All the ways', say: 'From start to end a particle can go straight or by any detour. Feynman’s rule says: take them all. Each way gets an arrow of the same length. Its direction turns with the action of the way.', cam: { at: 'Paths', az: 10, el: 12, dist: 1.4 }, show: ['n'] },
      { title: 'Add the arrows', say: 'Put them head to tail. The arrows of the far detours turn faster and faster and curl up: they cancel. Near the middle they all point the same way. Only they really add up.', cam: { at: 'Arrows', az: 5, el: 8, dist: 1.5 }, show: ['sum', 'core'], eq: 'K=\\sum_{\\text{paths}} e^{iS/\\hbar}', holds: r => r.sum > 8 && r.sum < 20 },
      { title: 'That is why the action rules', say: 'The arrows agree where the action hardly changes from way to way. That is exactly the old rule of the true path. Nature does not choose. Everything else simply cancels itself.', cam: { az: 12, el: 16, dist: 1 }, show: ['core'] },
      { title: 'Towards the everyday', say: 'Now four hundred wavelengths fit in the way. The part that counts has become narrow: {core:1} per cent of the length. For a football it is unimaginably narrower. So it flies along one clear line.', set: { n: 400 }, cam: { at: 'Paths', az: 8, el: 10, dist: 1.3 }, show: ['n', 'core'], holds: r => r.core < 4 },
      { title: 'Squeeze the way', say: 'Block all but the ways near the middle. Now the detours are missing that would have cancelled each other elsewhere. The wave spreads out behind the gap. That is the uncertainty relation, seen from here.', set: { n: 12, win: 0.1 }, cam: { az: 20, el: 18, dist: 1.02 }, show: ['sum'], holds: r => r.sum < 12 },
    ],
    yours: { text: 'Raise the number of wavelengths. How does the width that counts shrink when you take four times as many?', keys: ['n', 'win'], set: { n: 25, win: 1 } },
    deep: x`In 1948 Richard Feynman gave quantum theory a third form, beside Heisenberg’s matrices and Schrödinger’s wave. To find the chance that a particle gets from A to B:

1. Take **every** path from A to B.
2. Give each an arrow of the same length whose direction is the action divided by $\hbar$.
3. Add all the arrows. The square of the length of the sum gives the chance.

The double slit is the simplest case: two paths, two arrows. Where they point the same way it is bright, where they are opposed it is dark.

For a thrown ball the action is about $10^{34}$ times $\hbar$. Move the path by the width of a hair, and the arrow spins round countless times. Everything cancels except the immediate neighbourhood of the path where $S$ is level. This is how Newton’s world grows out of the quantum world.

One should not take the picture too literally. The rule tells us how to calculate; whether the particle “really” takes all the ways is a question about words that no experiment decides. But as a tool nothing is better. The theories of all known particles are written in this form, with fields in the place of paths.`,
    ask: { q: 'Why do large detours not matter?', a: ['They are forbidden', 'Their arrows point in all directions and cancel each other', 'Their arrows are shorter'], right: 1, why: 'All arrows are equally long. But for neighbouring detours the direction changes so quickly that the sum is nearly nothing.' },
    src: [S.paths, S.feynman], also: ['nature-picks-a-path', 'dot-by-dot', 'light-two-slits'] },

  { id: 'particle-is-a-ripple', lab: 'field', title: 'What a particle is', level: 3, line: 'Not a tiny ball. As far as we know, every electron is a ripple in one and the same field.',
    set: { view: 'sheet', how: 'poke', m: 0, k: 3 },
    shots: [
      { title: 'A field is everywhere', say: 'Imagine a value in every point of space, like the height of this sheet. That is a field. In truth it fills space in all three directions. Poke it, and a ripple runs outwards.', reset: true, cam: { turn: 1 }, show: ['mass'] },
      { title: 'A ripple that travels', say: 'A group of waves runs across the sheet and keeps together. It has a place, a direction and an energy. From far away one would take it for a particle.', set: { how: 'group' }, reset: true, cam: { az: 20, el: 40, dist: 1 }, show: ['mass'], secs: 9 },
      { title: 'Where mass comes in', say: 'Now each point of the sheet also has a small spring of its own. A ripple needs a least energy even to exist, and it runs more slowly than light. That is what mass is in a field.', set: { m: 3, k: 2 }, reset: true, cam: { az: 28, el: 32, dist: 0.95 }, show: ['mass', 'E0'], eq: 'E^2=(pc)^2+(mc^2)^2', secs: 10, holds: r => Math.abs(r.E0 - 3) < 1e-6 },
      { title: 'Only whole ripples', say: 'The sheet can have any ripple, large or small. A quantum field cannot. Like Planck’s coins, each kind of wave holds zero, one or two portions, never one and a half. One portion is one particle.', cam: { az: 40, el: 24, dist: 0.95, turn: 1 }, show: ['E0'] },
      { title: 'Why all electrons are the same', say: 'No two snowflakes are alike, but all electrons are, exactly. Now it is clear why: they are not many things of one kind. They are ripples of one field, which fills the universe.', set: { how: 'poke', m: 1.5 }, reset: true, cam: { az: 10, el: 46, dist: 1.05 }, show: ['mass'] },
    ],
    yours: { text: 'Send a group with mass across the sheet. How does its speed change when you raise the number of ripples in it?', keys: ['k', 'm'], set: { how: 'group', m: 3, k: 1 } },
    deep: x`Around 1928 Dirac, Jordan and others understood that quantum theory and relativity fit together only if one gives up particles as the basic things. Energy can become particles, so their number is not fixed. What is fixed are the **fields**: one for electrons, one for photons, one for each kind of quark, and so on, seventeen kinds in all.

The simplest field obeys the equation that moves the sheet in the laboratory:

$$\frac{1}{c^2}\frac{\partial^2\phi}{\partial t^2}-\nabla^2\phi+\Big(\frac{mc}{\hbar}\Big)^2\phi=0$$

Every pattern of waves in it swings like a pendulum of its own. Quantum theory allows a pendulum only the energies $\hbar\omega(n+\tfrac12)$. The number $n$ is what we call the number of particles.

In this picture particles can be created and destroyed: a ripple appears, another vanishes, as when an atom sends out light. A force is a disturbance of a field that another particle feels. And antimatter comes out by itself: relativity demands that each charged field has two kinds of ripples, with opposite charge.

The sheet shows only the waves, not the portions. What a quantum field truly *is* cannot be drawn. But no theory has been tested more precisely.`,
    ask: { q: 'Why has every electron exactly the same mass and charge?', a: ['They were all made in the same place', 'They are all excitations of one and the same field', 'Different ones have died out'], right: 1, why: 'The properties belong to the field. An electron made today in a laboratory equals one from the first second of the universe.' },
    src: [S.dirac, S.feynman, S.pdg], also: ['empty-space-trembles', 'reach-of-a-force', 'seventeen-pieces', 'energy-in-coins'] },

  { id: 'empty-space-trembles', lab: 'field', title: 'Empty space is not empty', level: 3, line: 'Take everything out of a box, even the last light. Something is left that cannot be removed.',
    set: { view: 'vacuum', fine: 2 },
    shots: [
      { title: 'Nothing at all', say: 'Take away all matter, all light, all heat. What is left is the vacuum. In classical physics the field would now be flat as a mirror. In quantum theory it is not.', cam: { turn: 1 }, show: ['n', 'rms'] },
      { title: 'It cannot lie still', say: 'A wave that stands perfectly still at zero would have a sharp place and a sharp speed at once. That is forbidden, as for any pendulum. So every kind of wave keeps half a portion.', set: { fine: 6 }, cam: { az: 25, el: 34, dist: 0.95 }, show: ['n', 'rms'], eq: 'E_0=\\tfrac12\\hbar\\omega', holds: r => r.rms > 0.2 },
      { title: 'The closer you look', say: 'Admit finer and finer waves, and the trembling gets stronger. There is no smooth ground at the bottom. The nearer one looks, the wilder it is.', ramp: { fine: [6, 16] }, cam: { at: 'Middle', az: 30, el: 24, dist: 1.4 }, show: ['n', 'rms'], secs: 10, holds: r => r.rms > 0.8 },
      { title: 'How do we know?', say: 'It has effects. In hydrogen the trembling shifts one level by a millionth of its value. In 1947 Willis Lamb measured it. Two metal plates very close together are pushed towards each other, too.', set: { fine: 10 }, cam: { az: 10, el: 44, dist: 1 }, show: ['rms'] },
      { title: 'And one great embarrassment', say: 'All this trembling should have weight. Add it up in the simplest way, and it would tear the universe apart at once. Obviously it does not. Nobody knows why.', cam: { az: 40, el: 30, dist: 1.05, turn: 1 }, show: ['n'] },
    ],
    yours: { text: 'How many kinds of waves take part when the finest ripple is allowed to be 16 times shorter than the sheet?', keys: ['fine'], set: { fine: 16 } },
    deep: x`A pendulum in quantum theory has the energies $\hbar\omega(n+\tfrac12)$. Even with $n=0$ half a portion is left. A field is a collection of endlessly many pendulums, one for each pattern of waves. So its lowest state, the vacuum, is not a state without a field but the state without *particles*. Measure the field in a small region, and you find it now here, now there, on average zero.

The picture in the laboratory is one snapshot after another of such a state for a sheet, with the waves shorter than a chosen limit left out. The trembling is not a motion in time from which one could draw energy; nothing lower exists.

What can be measured are differences.

- The **Lamb shift**: the electron in hydrogen is shaken a little, and that shifts its levels.
- The **Casimir force**: between two plates fewer waves fit than outside. In 1997 it was measured to about five per cent.
- The magnetism of the electron, which agrees with the calculation to about one part in a million million.

But if one adds up the half portions down to the smallest conceivable lengths, one gets an energy some $10^{120}$ times larger than the one that drives the universe apart. It is often called the worst prediction in physics. More exactly: we do not know how to do this sum.`,
    ask: { q: 'Can one draw energy from the trembling of the vacuum?', a: ['Yes, without limit', 'No, because it is already the lowest state', 'Only in outer space'], right: 1, why: 'To give energy away, something must be able to go to a lower state. There is none below the vacuum.' },
    src: [S.lamb, S.casimir, S.weinbergcc], also: ['particle-is-a-ripple', 'never-at-rest', 'universe-grew-a-web'] },

  { id: 'reach-of-a-force', lab: 'field', title: 'How far a force can reach', level: 3, line: 'Magnets pull across a room, but the force in the atomic nucleus ends after a few millionths of a nanometre. Mass decides.',
    set: { view: 'reach', free: true, r: 2, gev: 0.1396 },
    shots: [
      { title: 'A force without end', say: 'A charge bends the field around it, and another charge feels the slope. The carrier of this force is the photon. It has no mass, and the force reaches as far as you like, only ever more thinly.', cam: { turn: 1 }, show: ['weak'], holds: r => Math.abs(r.weak - 100) < 0.01 },
      { title: 'A carrier with mass', say: 'Now give the carrier a mass. The field is stiff and does not like to be bent. The dent becomes narrow, and outside the ring almost nothing is felt.', set: { free: false }, cam: { at: 'Visitor', az: 25, el: 22, dist: 1.8 }, show: ['reach', 'weak'], chart: 'reach', eq: '\\text{reach}=\\frac{\\hbar}{m c}' },
      { title: 'Yukawa’s guess', say: 'The force between protons and neutrons ends after about {reach:1} femtometres. From that alone, Hideki Yukawa concluded in 1935 that there must be a particle some two hundred times heavier than the electron. It was found in 1947.', cam: { az: 12, el: 34, dist: 1 }, show: ['reach', 'size'], holds: r => Math.abs(r.reach - 1.414) < 0.01 },
      { title: 'Farther away', say: 'Move the visitor away, and the force does not merely thin out. It dies. At {p.r:1} femtometres only {weak:0} per cent of it are left compared with a massless carrier.', ramp: { r: [2, 5] }, cam: { at: 'Visitor', az: 30, el: 18, dist: 2 }, show: ['weak'], chart: 'reach', secs: 10, holds: r => r.weak < 20 },
      { title: 'The weak force', say: 'The carrier of the weak force weighs as much as eighty-six protons. Its reach is about one seven-hundredth of a proton’s width. That is why the Sun burns so slowly, and why we have had time to appear.', set: { gev: 80.4, r: 1 }, cam: { az: 5, el: 28, dist: 1 }, show: ['reach', 'weak'], holds: r => r.reach < 0.003 },
    ],
    yours: { text: 'Which mass must a carrier have so that its force reaches just across one proton?', keys: ['gev', 'r'], set: { free: false, gev: 0.2, r: 1 } },
    deep: x`A field without mass around a point charge falls off as $1/r$, and the force as $1/r^2$: the same amount spreads over ever larger spheres. If its particles have the mass $m$, the field is

$$\phi(r)\sim\frac{e^{-r/\lambda}}{r},\qquad \lambda=\frac{\hbar}{mc}$$

With $\hbar c = 197$ MeV fm it is easy to estimate: the pion with 140 MeV gives 1.4 femtometres, the W with 80,400 MeV gives 0.0025.

One often reads that the force carrier *borrows* energy for a short time and must return before it is noticed. This picture gives the right size, but it is only a picture. In the calculation the energy is conserved at every point; what appears in it are not particles that fly back and forth but disturbances of the field.

Today we know that the force between nucleons is a remainder of a stronger one, between the quarks. The carrier there, the gluon, has no mass, and still the force does not reach out of the proton. The reason is a different one: gluons act on each other and pull the field together into a tight cord. Mass is one way to make a force short, but not the only one.`,
    ask: { q: 'Gravity reaches across the whole universe. What does that suggest about its carrier, if there is one?', a: ['It is very heavy', 'It has no mass, or an extremely small one', 'It is charged'], right: 1, why: 'A mass would cut the force off at a certain distance. The graviton, if it exists, must have a mass of zero or extremely close to it.' },
    src: [S.yukawa, S.pion, S.pdg], also: ['particle-is-a-ripple', 'free-to-turn', 'uranium-to-lead', 'three-forces'] },

  { id: 'free-to-turn', lab: 'field', title: 'Why there has to be light', level: 3, line: 'Demand that everyone may set their dial as they like. Then a field is needed that links the places. Its simplest law is electromagnetism.',
    set: { view: 'dials', turn: 0, links: false, flux: 0 },
    shots: [
      { title: 'A dial in every place', say: 'The wave of an electron has a direction in every place, like the hand of a dial. Only differences between neighbours matter. Turn all dials together, and nothing changes.', cam: { turn: 0.8 }, show: ['E'], holds: r => Math.abs(r.E) < 1e-9 },
      { title: 'Now turn each one differently', say: 'But why should somebody here and somebody on the Moon have to agree? Let each turn their own dial as they like. The neighbours no longer match, and it costs energy. The freedom fails.', ramp: { turn: [0, 1] }, cam: { az: 20, el: 48, dist: 0.95 }, show: ['E', 'one'], secs: 10, holds: r => r.E > 20 },
      { title: 'The links make up for it', say: 'Unless there is something between the places that says how to translate one dial into the next. Turn a dial, and the links beside it change to match. The energy is {E:0} again.', set: { links: true }, cam: { at: 'Twisted square', az: 25, el: 40, dist: 2.2 }, show: ['E'], eq: '\\psi\\to e^{i\\chi(x)}\\psi,\\quad A\\to A+\\nabla\\chi', holds: r => Math.abs(r.E) < 1e-6 },
      { title: 'A twist that will not go away', say: 'Now the links can do something of their own. Go round one square and come back turned by an angle. No choice of dials can remove this twist. It is real. It is a magnetic field.', ramp: { flux: [0, 90] }, cam: { at: 'Twisted square', az: 10, el: 52, dist: 1.5 }, show: ['tw', 'E'], secs: 10, holds: r => Math.abs(r.tw - 90) < 0.1 && r.E > 0.5 },
      { title: 'All forces, one idea', say: 'So the wish for freedom demands a field that links the places, and its ripples are light. With dials that have more than one hand, the same idea gives the strong and the weak force.', cam: { az: 35, el: 36, dist: 1.05, turn: 1 }, show: ['tw'] },
    ],
    yours: { text: 'Twist the square, then turn all the dials. Which of the two numbers changes, and which does not?', keys: ['flux', 'turn', 'links'], set: { links: true, flux: 60, turn: 0 } },
    deep: x`This is the deepest idea in today’s physics, and it is called **gauge symmetry**. Hermann Weyl brought it into its quantum form in 1929.

The wave of an electron is $\psi=|\psi|e^{i\varphi}$. The angle $\varphi$ alone cannot be measured. If one demands that it may be chosen freely *in each place*, $\varphi\to\varphi+\chi(x)$, then the differences between neighbours lose their meaning, and the law of motion with them. It is saved if there is a second field $A$ that shifts by exactly $\nabla\chi$. That field is the potential of electromagnetism. What cannot be shifted away is its curl:

$$\mathbf B=\nabla\times\mathbf A$$

So electric and magnetic forces are the price of a freedom. Because a mass term for $A$ would violate the freedom, the photon has no mass.

In 1954 Yang and Mills replaced the simple angle by turns in an inner space with several directions. Such turns do not swap, and so the carriers act on each other. With three directions, the *colours*, one gets the strong force and its eight gluons; with two, the weak force.

The laboratory shows the idea on a grid, just as it is done on supercomputers to calculate the mass of the proton.`,
    ask: { q: 'What part of the links can be measured?', a: ['Each link on its own', 'Only the twist round a closed loop', 'Nothing at all'], right: 1, why: 'A single link depends on how the dials are set. The twist round a loop does not. It is the magnetic field through the loop.' },
    src: [S.yangmills, S.ab, S.pdg], also: ['reach-of-a-force', 'read-electric-field', 'why-mass', 'round-dish'] },

  { id: 'why-mass', lab: 'hat', title: 'Where the electron gets its mass', level: 3, line: 'One field is not zero in empty space. Whatever feels it cannot run at the speed of light.',
    set: { x: 1.3, kick: 'none' },
    shots: [
      { title: 'The first moment', say: 'The height of this bowl shows the energy of the Higgs field, for every value it can have. In the first fraction of a second the universe was so hot that the field rested at zero. No electron and no quark had mass.', reset: true, cam: { turn: 0.8 }, show: ['h', 'mt'], holds: r => r.h < 1 },
      { title: 'It cools', say: 'As the universe cools, the bowl changes its shape. The middle rises, and zero is no longer the lowest point. The field must roll away, in some direction. Which one is pure chance.', ramp: { x: [1.3, 0] }, cam: { az: 20, el: 30, dist: 0.95 }, show: ['h', 'rest'], chart: 'cool', secs: 14 },
      { title: 'The field of today', say: 'Since then it has rested in the ring, with the value {rest:0} gigaelectronvolts, everywhere in the universe. Empty space is filled with it. We do not notice, just as fish may not notice the water.', set: { x: 0 }, reset: true, skip: 3, cam: { at: 'Ball', az: 30, el: 22, dist: 2.2 }, show: ['h', 'rest'], holds: r => Math.abs(r.rest - 246.2) < 0.5 },
      { title: 'Mass is a coupling', say: 'Particles that feel the field strongly are heavy, those that feel it weakly are light, and those that do not feel it, like the photon, stay without mass. Mass is not a stuff. It is how strongly something feels.', cam: { at: 'Masses', az: 12, el: 14, dist: 1.7 }, show: ['mt', 'mw', 'me'], eq: 'm = y\\,\\frac{v}{\\sqrt2}', holds: r => r.mt > 150 },
      { title: 'Shake it', say: 'If the field is there, one should be able to shake it. The ripple up the slope is the Higgs particle, with {mh:0} gigaelectronvolts. In 2012 it was found at CERN, forty-eight years after it had been predicted.', set: { kick: 'up' }, reset: true, cam: { at: 'Ball', az: 15, el: 26, dist: 2.2 }, show: ['h', 'mh'], secs: 11, holds: r => Math.abs(r.mh - 125.2) < 0.3 },
    ],
    yours: { text: 'Warm the universe up slowly. At which temperature do the masses disappear?', keys: ['x'], set: { x: 0.6 } },
    deep: x`The gauge idea forbids masses, for the carriers of forces and, because of the weak force, for electrons and quarks too. But the W and the Z are heavy. In 1964 Englert and Brout, Higgs, and Guralnik, Hagen and Kibble found the way out. The *laws* keep their symmetry, but the *state* of the world does not. A field with the energy

$$V(\phi)=-\mu^2|\phi|^2+\lambda|\phi|^4$$

is symmetric all round, but its lowest points lie on a ring. The field has to rest somewhere on it. What touches the field then behaves as if it had a mass.

Two common pictures mislead. The field is **not** a syrup that slows things down: a moving electron keeps its speed. And it does **not** make most of *your* mass. Of the proton’s mass, only about one per cent comes from the Higgs field through the quarks. The rest is the energy of the strong force. But without the field the electron would weigh nothing, and there would be no atoms.

Not known are the reasons for the single numbers. Why is the top quark 340,000 times heavier than the electron? The theory takes these numbers from experiment. How the neutrinos get their masses is not settled either.

In the laboratory the change with temperature follows a simple formula that shows the idea, not the exact course.`,
    ask: { q: 'What would happen to the electron if the Higgs field were zero?', a: ['It would have no mass and always run at the speed of light', 'It would lose its charge', 'It would become heavier'], right: 0, why: 'Its mass is its link to the field. Without mass it could not be bound in an atom.' },
    src: [S.higgs, S.englert, S.atlas, S.cms, S.pdg], also: ['free-to-turn', 'seventeen-pieces', 'weight-of-a-proton', 'magnet-makes-up-its-mind'] },

  { id: 'seventeen-pieces', lab: 'particles', title: 'Everything from seventeen pieces', level: 2, line: 'You, the Moon and the farthest galaxy: all known matter fits on one small table.',
    set: { view: 'table', anti: false, who: 'none' },
    shots: [
      { title: 'The table', say: 'This is the Standard Model: the seventeen kinds of particles from which, as far as we know, everything visible is made. The larger the ball, the heavier the particle.', cam: { turn: 0.5 }, show: ['n'], holds: r => r.n === 17 },
      { title: 'You need only three', say: 'For everything around you, the first column is enough. Up and down quarks make protons and neutrons. Add electrons, and you have atoms, and then the whole of chemistry.', cam: { at: 'First family', az: 8, el: 8, dist: 1.4 }, show: ['l'] },
      { title: 'And two copies', say: 'Then the first family appears twice more, heavier and short-lived. The heaviest, the top quark, weighs about as much as a whole atom of tungsten. Nobody knows why there are three.', set: { who: 't' }, cam: { at: 't', az: 10, el: 10, dist: 2.2 }, show: ['m', 'y'], holds: r => r.y === 1995 || r.y === '1995' },
      { title: 'The carriers', say: 'The golden ones carry the forces: the photon electricity and magnetism, the gluons the strong force, W and Z the weak one. The purple one is the Higgs. Gravity is missing. It does not fit in yet.', set: { who: 'none' }, cam: { at: 'Carriers', az: 12, el: 8, dist: 1.5 }, show: ['n'] },
      { title: 'A mirror image', say: 'Each particle of matter has an antiparticle with the same mass and the opposite charge. When the two meet, both can vanish, and mostly light remains. Why there is so much matter and so little antimatter is not known.', set: { anti: true }, cam: { az: 0, el: 8, dist: 1.03 }, show: ['n'] },
    ],
    yours: { text: 'Look closer at the neutrinos. What is known about their mass?', keys: ['who'], set: { anti: false, who: 'ne' } },
    deep: x`The list grew for a hundred years: the electron in 1897, the top quark in 1995, the tau neutrino in 2000, the Higgs in 2012.

**Quarks** feel the strong force and never appear alone. An up quark has the charge $+\tfrac23$, a down quark $-\tfrac13$. A proton is up, up, down: $\tfrac23+\tfrac23-\tfrac13=1$. A neutron is up, down, down: $0$.

**Leptons** do not feel the strong force. The electron is one. The neutrinos have no charge and hardly touch anything. Some sixty thousand million of them from the Sun pass through your thumbnail each second.

**Bosons** carry the forces. Eight gluons count as one kind here, and the W exists with both charges.

Is this the end? Once masses for the neutrinos are added, the theory agrees with nearly every experiment on Earth, sometimes to ten digits and more. But it leaves out gravity. It says nothing about dark matter, which is five times as plentiful as all these particles together. It cannot say why the masses are what they are, why there are three families, or why matter was left over after the Big Bang. Whether the seventeen are made of something smaller is not known. Down to about $10^{-19}$ metres no sign of it has been seen.`,
    ask: { q: 'What are you made of, in terms of this table?', a: ['Up quarks, down quarks, gluons and electrons', 'All seventeen kinds equally', 'Protons, which are on the table too'], right: 0, why: 'Protons and neutrons are not on the table because they are made of quarks and gluons.' },
    src: [S.pdg], also: ['what-may-happen', 'weight-of-a-proton', 'why-mass', 'particle-is-a-ripple'] },

  { id: 'what-may-happen', lab: 'particles', title: 'What may happen and what may not', level: 2, line: 'Whatever is not forbidden happens sooner or later. A few simple accounts decide.',
    set: { view: 'judge', re: 'beta' },
    shots: [
      { title: 'A neutron falls apart', say: 'A free neutron lives about fifteen minutes. Then it turns into a proton, an electron and an antineutrino. Look at the balance below: every account is the same before and after.', reset: true, skip: 1.5, cam: { turn: 0.4 }, show: ['ok', 'free'], holds: r => r.ok === 'allowed' },
      { title: 'Leave out the neutrino', say: 'Without the antineutrino the electric charge would still fit. But the spin does not, nor does the number of leptons. And in the experiments energy was missing. That is why Pauli proposed the particle in 1930, long before it was seen.', set: { re: 'beta0' }, reset: true, skip: 1.5, cam: { at: 'Balance', az: 8, el: 10, dist: 1.6 }, show: ['ok', 'why'], secs: 11, holds: r => r.ok !== 'allowed' },
      { title: 'Why you do not fall apart', say: 'Could a proton turn into something lighter? Energy would allow it. But the number of quarks minus antiquarks would change, and that has never been seen. So atoms last, and so do you.', set: { re: 'proton' }, reset: true, skip: 1.5, cam: { az: 6, el: 14, dist: 1 }, show: ['ok', 'why'], holds: r => r.ok !== 'allowed' },
      { title: 'Matter meets antimatter', say: 'An electron and its antiparticle: charge zero, leptons zero. Everything is allowed to cancel. Two flashes of light fly off back to back. Hospitals use this every day to look into the body.', set: { re: 'annihilate' }, reset: true, cam: { at: 'Event', az: 5, el: 8, dist: 1.5 }, show: ['free'], eq: 'E = m c^2', holds: r => r.ok === 'allowed' && Math.abs(r.free - 1.022) < 0.001 },
      { title: 'And the way back', say: 'Light can turn into matter, too, if it brings at least 1.022 million electronvolts and a nucleus stands by to take the kick. Energy and mass are two names for one thing.', set: { re: 'pair' }, reset: true, cam: { at: 'Event', az: -5, el: 10, dist: 1.5 }, show: ['ok', 'free'], holds: r => r.ok === 'allowed' },
    ],
    yours: { text: 'Go through all the events. Which account is the one that keeps the electron alive for ever?', keys: ['re'], set: { re: 'electron' } },
    deep: x`Particle physics looks wild: things vanish and others appear. But it is kept in order by a few accounts that must balance.

- **Energy and momentum**, including the energy $mc^2$ that sits in every mass.
- **Electric charge.** The electron is the lightest charged particle, so it has nothing to decay into.
- **Quarks minus antiquarks**, divided by three also called the *baryon number*. It keeps the proton alive.
- **Leptons minus antileptons.**
- **Spin**: half-integer amounts cannot turn into whole ones.

Charge and energy rest on symmetries, by Noether’s theorem. The numbers of quarks and leptons are different: in the Standard Model they are conserved almost by accident, and many proposed theories break them, very rarely. That is why people watch fifty thousand tonnes of water in Japan, waiting for a single proton to decay. None has, so its average life must be longer than about $10^{34}$ years.

There used to be more rules. That mirror images behave alike was thought obvious, until Chien-Shiung Wu showed in 1956 and 1957 that the weak force breaks it completely. That each kind of lepton keeps its own account turned out to be only nearly true: neutrinos change their kind on the way from the Sun to the Earth.`,
    ask: { q: 'Why can a single flash of light in empty space not turn into an electron and a positron, however strong it is?', a: ['Charge would not be conserved', 'Energy and momentum cannot both be conserved without a third partner', 'Light has no energy'], right: 1, why: 'A nucleus nearby takes up the surplus momentum. Without it the two accounts cannot balance at the same time.' },
    src: [S.pdg, S.reines, S.wu, S.positron], also: ['seventeen-pieces', 'round-dish', 'uranium-to-lead', 'why-stars-shine'] },

  { id: 'weight-of-a-proton', lab: 'particles', title: 'The weight that comes from motion', level: 2, line: 'Add up what is inside a proton, and 99 per cent of the weight is missing. It is not in any piece.',
    set: { view: 'proton' },
    shots: [
      { title: 'Inside a proton', say: 'A proton holds three quarks that count: two up and one down. Between them runs the strong force. This is a sketch: in truth it is a teeming crowd of quarks, antiquarks and gluons.', cam: { turn: 1.5 }, show: ['p'] },
      { title: 'Put them on the scales', say: 'The three quarks together weigh {q:1} million electronvolts. The proton weighs {p:0}. The quarks are only {share:1} per cent of it. The rest is not in any of the pieces.', cam: { at: 'Quarks', az: 10, el: 10, dist: 4 }, show: ['q', 'p', 'share'], holds: r => r.share > 0.8 && r.share < 1.2 },
      { title: 'Energy has weight', say: 'The quarks are locked into a tiny space and race about at nearly the speed of light. The field between them is full of energy. And energy is mass. That is what the scales show.', cam: { az: 20, el: 14, dist: 0.95 }, show: ['p'], eq: 'm=\\frac{E}{c^2}' },
      { title: 'The cord that never lets go', say: 'Magnets pull less when they are farther apart. The force between two quarks does not. It stays about as strong as the weight of a loaded lorry. The cord tears only by making new quarks at its ends.', cam: { az: -10, el: 18, dist: 0.9, turn: 1 } },
      { title: 'So what are you?', say: 'Almost all of your weight is motion and field, held in tiny knots by the strong force. The Higgs field gives you about one kilogram. The rest is Einstein’s formula, at work in each nucleus.', cam: { az: 8, el: 10, dist: 1.02 }, show: ['share'] },
    ],
    yours: { text: 'Turn the scene and compare the two parts of the column: the quarks themselves, and everything else.', keys: ['view'], set: { view: 'proton' } },
    deep: x`Up and down quarks weigh about 2.2 and 4.7 MeV. Two ups and a down make 9 MeV. The proton has 938. In an atom it is quite different: a hydrogen atom weighs almost exactly as much as its proton and electron together, only about one part in seventy million less.

The strong force is described by *quantum chromodynamics*. Its carriers, the gluons, carry the charge themselves and pull at each other. At very short distances the force is weak, and the quarks move almost freely. At distances of about one femtometre it becomes so strong that no quark gets away. This gives a natural scale of energy, about 200 to 300 MeV, and from it the mass of the proton follows, even if the quarks had no mass at all.

In 2008 the masses of the proton and its relatives were calculated from the theory alone, on a grid of points in space and time, with supercomputers. They agreed with the measurements to a few per cent.

Another fact from this comparison: the neutron is 1.3 MeV heavier than the proton, because the down quark is heavier than the up quark, partly offset by the electric charge. Were it the other way round, protons would decay, hydrogen would not be stable, and there would be no stars like the Sun.`,
    ask: { q: 'You heat a closed pot of water. What happens to its mass?', a: ['Nothing', 'It grows, by an unmeasurably small amount', 'It shrinks'], right: 1, why: 'Energy has mass. For a litre of water heated to boiling it is about four thousand-millionths of a gram.' },
    src: [S.bmw, S.pdg, S.emc2], also: ['why-mass', 'seventeen-pieces', 'three-forces', 'weight-nobody-sees'] },

  { id: 'three-forces', lab: 'particles', title: 'Were all forces once one?', level: 3, line: 'The strengths of the three forces change with energy, and they move towards each other. Almost.',
    set: { view: 'forces', lq: 2 },
    shots: [
      { title: 'Three strengths', say: 'The strong, the weak and the electromagnetic force differ in strength. The lines show one divided by the strength: the higher, the weaker. At the left edge, they are as we measure them.', cam: { turn: 0.4 }, show: ['a0', 'a1', 'a2'], holds: r => r.a0 > r.a1 && r.a1 > r.a2 },
      { title: 'They are not constant', say: 'Look closer, with more energy, and the strengths change. The strong force becomes weaker, the electromagnetic one stronger. This has been measured, inside the blue strip.', cam: { az: -15, el: 10, dist: 0.85 }, show: ['a0', 'a2'], eq: '\\alpha^{-1}(Q)=\\alpha^{-1}(Q_0)-\\frac{b}{2\\pi}\\ln\\frac{Q}{Q_0}' },
      { title: 'Follow the lines', say: 'Now calculate on, to energies nearly a hundred thousand million times higher than any machine can reach. The three lines draw together. As if all three had been one single force at the beginning.', ramp: { lq: [2, 15] }, cam: { az: 10, el: 12, dist: 0.95 }, show: ['a0', 'a1', 'a2'], secs: 12 },
      { title: 'Almost', say: 'But they do not meet in one point. They miss each other by a little. Either there is no such unity, or there are particles we do not know yet that would bend the lines.', cam: { az: 25, el: 14, dist: 0.9 }, show: ['a0', 'a1', 'a2'], holds: r => Math.max(r.a0, r.a1, r.a2) - Math.min(r.a0, r.a1, r.a2) > 1 },
      { title: 'This is where knowledge ends', say: 'Everything to the right of the strip is calculation, not measurement. Between here and there lie thirteen powers of ten, about as many as between you and the orbit of Neptune.', cam: { az: 0, el: 8, dist: 1.03 } },
    ],
    yours: { text: 'Find the energy at which two of the three forces are equally strong.', keys: ['lq'], set: { lq: 13 } },
    deep: x`Why should a strength change with the energy? Because empty space takes part. Around an electric charge the vacuum is slightly polarised, like the water around a salt grain, and shields the charge. Come closer, and there is less shield in between: the charge looks larger. At the energy of the Z particle the strength of electromagnetism is 1/128 instead of 1/137.

With the strong force it is the other way round. Gluons carry the charge themselves and spread it out. Close in, one sees less of it. This *asymptotic freedom* was found in 1973 by Gross, Wilczek and Politzer, and confirmed at every particle collider since.

In 1974 Georgi, Quinn and Weinberg drew the three lines and found that they come close to each other near $10^{15}$ GeV. With additional particles, such as those of *supersymmetry*, they could be made to meet at one point. The Large Hadron Collider has looked for such particles since 2010 and has found none so far.

A unified force would have a consequence: the proton would not live for ever. The simplest theory of this kind was ruled out because no proton was seen to decay. The idea is beautiful, well motivated, and unproven.

(The electromagnetic line is drawn with the customary factor 5/3, which belongs to the unified theories. The curves use the simplest approximation.)`,
    ask: { q: 'What do the lines show to the right of the measured strip?', a: ['Measurements from cosmic rays', 'A calculation that assumes nothing new turns up on the way', 'The age of the universe'], right: 1, why: 'New particles would change the slopes. So the picture is a “what if”, and an honest one only if this is said.' },
    src: [S.gqw, S.gross, S.pdg], also: ['reach-of-a-force', 'weight-of-a-proton', 'seventeen-pieces', 'free-to-turn'] },
]
export default films
