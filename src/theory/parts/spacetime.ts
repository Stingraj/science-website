import { C, G, KE, M_EARTH, M_SUN, QE, R_SUN, YEAR } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export const light: Part = {
  id: 'fields', title: 'Fields and light', line: 'Empty space is not idle. It can push, pull and carry waves.',
  chapters: [
    { id: 'charge', title: 'Charge and field', line: 'Around every charge, space is changed. That change is the field.', needs: ['gravity'], film: 'read-electric-field', stand: 'tested',
      see: x`Rub a balloon on your hair, and it pulls the hair towards it, without touching it. Some things have a property called electric charge. There are two kinds, plus and minus. Like kinds push each other away, unlike ones attract. The force is enormous: between two protons, the nuclei of hydrogen, it is a million million million million million million times stronger than gravity. We rarely notice it, because plus and minus are almost everywhere mixed in equal parts: every atom has a heavy nucleus with plus and light electrons with minus around it.

But how does one charge know of the other? Michael Faraday, a bookbinder’s apprentice without much mathematics, had the saving idea: it does not have to know. The first charge changes the space around it. In every place there is now something like a slope. The second charge only feels the slope in the place where it is.

This something is called a field. At first it was only a way of speaking. Then it turned out that fields hold energy, that they need time to change, and that they can travel on their own when the charge has long gone. Today we think that fields are what the world is made of.`,
      words: [['charge', 'The property that makes things push or pull each other electrically. There is plus and minus.'], ['electron', 'The light, negatively charged particle in the shell of every atom.'], ['nucleus', 'The tiny, heavy core of an atom, charged plus. It holds nearly all the mass.'], ['field', 'Something that has a value in every place, such as the push a charge would feel there.']],
      num: { eq: x`F=\frac{1}{4\pi\varepsilon_0}\,\frac{q_1q_2}{r^2}`, say: x`The same form as gravity, but with the charges $q$ instead of the masses, and a huge factor in front: $9\times10^{9}$ instead of $7\times10^{-11}$.`, work: x`In a hydrogen atom the electron is 53 picometres from the proton. The electric force is {F:2} newtons. Gravity between the two is weaker by a factor of {r:2}.`, v: () => { const F = (KE * QE * QE) / 5.29e-11 ** 2, g = (G * 1.6726e-27 * 9.109e-31) / 5.29e-11 ** 2; return { F, r: F / g } } },
      maths: x`The field is the force for each unit of charge, $\mathbf E=\mathbf F/q$. Fields of several charges simply add. Two statements hold everything that is to be known about charges at rest:

$$\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0},\qquad\nabla\times\mathbf E=0$$

The first (**Gauss’s law**) says: field lines begin and end only on charges. Count the lines through a closed surface, and you know the charge inside. For a point charge the $1/r^2$ follows at once, because the sphere grows as $r^2$. The exponent 2 is thus a statement about space having three dimensions.

The second says that the field is the slope of a landscape, $\mathbf E=-\nabla V$. $V$ is the *potential*, and differences of $V$ are what a voltmeter shows.

The field holds the energy $\tfrac12\varepsilon_0E^2$ in every unit of volume.`,
      how: 'The exponent of the force has been tested to be 2 to within about one part in ten thousand million million.', limits: 'For a charge of no size the energy of its field would be infinite. Quantum theory tames this problem but does not quite solve it.',
      ask: { q: 'A charge is suddenly moved. When does a charge one metre away notice?', a: ['At once', 'After about three thousand-millionths of a second', 'Never'], right: 1, why: 'The change of the field travels at the speed of light. The field is not just a way of counting; it is something of its own.' }, src: [S.phys2, S.feynman] },

    { id: 'magnetism', title: 'Magnetism', line: 'Moving charges make magnetic fields, and changing magnetic fields move charges.', needs: ['charge'], film: 'radiation-belts', stand: 'tested',
      see: x`Magnetism seems to be something quite different from electricity. But in 1820 Hans Christian Ørsted noticed that a compass needle turns when a current flows nearby. Moving charges make a magnetic field. In a coil they run through the wire. In a fridge magnet the electrons themselves are tiny magnets. In a coil they run through the wire. In a fridge magnet it is the electrons themselves, each of them a tiny magnet.

On a charge a magnetic field acts only while the charge moves, and in an odd way: it pushes it sideways. So they run in circles and spirals. The Earth’s field catches particles from the Sun in this way and leads them to the poles, where they make the air glow.

Then Faraday found the way back. Move a magnet through a coil, and a current flows. Nothing touches. Most of the electricity in your socket is made like this.

So a changing magnetic field makes an electric one. Would it not be nice if the opposite were true, too: a changing electric field that makes a magnetic one? Someone had this thought and followed it to the end.`,
      words: [['magnetic field', 'The field of moving charges. It pushes moving charges sideways.'], ['induction', 'A changing magnetic field makes an electric one.']],
      num: { eq: x`F=q\,v\,B,\qquad r=\frac{m v}{q B}`, say: x`$B$ is the magnetic field in tesla, $v$ the speed of the charge $q$ across it, $r$ the radius of the circle it runs in.`, work: x`A proton with a tenth of the speed of light meets the Earth’s field near the equator, about $3\times10^{-5}$ tesla. It runs in circles with a radius of {r:2} metres: about ten kilometres, small compared with the Earth. So the field shields us.`, v: () => ({ r: (1.6726e-27 * 0.1 * C) / (QE * 3e-5) }) },
      maths: x`The full force on a charge is $\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)$. Because the magnetic part is always at right angles to the motion, it does no work.

Two more laws belong to this chapter. The one for the field that currents make comes in the next.

$$\nabla\cdot\mathbf B=0,\qquad\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$

The first: there are no magnetic charges. Cut a magnet in half, and you have two magnets. The second is **Faraday’s law**: around a changing magnetic flux runs an electric field, and the voltage round a loop is $-d\Phi/dt$. The minus sign (Lenz) means that the current works against the change. Otherwise one would have a perpetual motion machine.

Whether a force looks electric or magnetic depends on who is watching. Beside a wire with a current, a charge moving along with the electrons feels a purely electric force; for someone at rest it is magnetic. With a riddle of this kind, about a magnet and a coil, Einstein began his paper of 1905.`,
      how: 'Every electric motor and every generator is a daily test. Magnetic scanners in hospitals use fields about 50,000 times stronger than that of the Earth.', limits: 'Single magnetic poles have been looked for without success. Some theories expect them.',
      ask: { q: 'A magnet rests inside a coil. Does a current flow?', a: ['Yes, as long as the magnet is strong', 'No, only when something moves or changes', 'Only in the dark'], right: 1, why: 'Only a change of the magnetic field makes an electric one. Otherwise a resting magnet would supply energy for ever.' }, src: [S.phys2, S.feynman] },

    { id: 'light', title: 'What light is', line: 'Two fields that make each other, and run.', needs: ['magnetism', 'waves'], film: 'light-two-fields', stand: 'tested',
      see: x`A changing magnetic field makes an electric one. James Clerk Maxwell added the missing half around 1862: a changing electric field makes a magnetic one. And now something begins that nobody had expected.

Shake a charge. Its electric field changes. That makes a magnetic field, which is new, so it changes too, and that makes an electric field a little farther away. And so on. The two fields carry each other forward, away from the charge, out into empty space. Nothing is needed to carry them.

Maxwell worked out how fast such a wave must be. Into his formula went only two numbers that had been measured with coils and jars on a laboratory table. Out came 310,000 kilometres per second. He knew that number. It was the speed of light, as measured at that time.

One can hardly imagine what that moment was like. Electricity, magnetism and light, three subjects, were a single one. A quarter of a century later Heinrich Hertz made such waves with a spark. That was the first radio transmitter.`,
      words: [['electromagnetic wave', 'Electric and magnetic fields that make each other and travel. Light is one.']],
      num: { eq: x`c=\frac{1}{\sqrt{\varepsilon_0\,\mu_0}}`, say: x`$\varepsilon_0$ says how strong electric forces are and $\mu_0$ how strong magnetic ones are. Both can be measured without any light.`, work: x`With $\varepsilon_0=8.854\times10^{-12}$ and $\mu_0=1.2566\times10^{-6}$ one gets {c:4} metres per second. Green light with a wavelength of 550 nanometres therefore swings {f:3} times a second.`, v: () => ({ c: 1 / Math.sqrt(8.8541878e-12 * 1.25663706e-6), f: C / 550e-9 }) },
      maths: x`With Maxwell’s addition, the **displacement current**, the last of the four equations reads

$$\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}$$

In empty space take the curl of Faraday’s law and insert this:

$$\nabla^2\mathbf E=\mu_0\varepsilon_0\,\frac{\partial^2\mathbf E}{\partial t^2}$$

That is the wave equation, with $c^2=1/\mu_0\varepsilon_0$. From $\nabla\cdot\mathbf E=0$ follows that $\mathbf E$ stands at right angles to the direction of travel, $\mathbf B$ stands at right angles to both, and $E=cB$.

The wave carries energy, $\mathbf S=\mathbf E\times\mathbf B/\mu_0$, and momentum, the energy divided by $c$. Sunlight pushes with some 5 millionths of a newton on each square metre. It is little, but it pushes the dust tails of comets away from the Sun.

A charge that moves steadily does not radiate; an accelerated one does, with a power $q^2a^2/6\pi\varepsilon_0c^3$ (Larmor). According to this the electron in an atom should radiate, lose energy and crash into the nucleus in about a hundredth of a millionth of a millisecond. It does not. Keep this in mind.`,
      how: 'From radio to gamma rays, over more than twenty powers of ten in wavelength, all such waves have the same speed in empty space. Flashes from thousands of millions of light years away arrive together in all colours.', limits: 'Very faint light shows that something is still missing: it arrives in portions.',
      ask: { q: 'What is the difference between radio waves and visible light?', a: ['Radio waves need air', 'Only the wavelength', 'Light is faster'], right: 1, why: 'Same fields, same equations, same speed. Only our eyes make the difference.' }, src: [S.maxwell, S.phys2, S.feynman] },

    { id: 'polarisation', title: 'The direction of light', line: 'Light swings across its path, and one can ask in which direction.', needs: ['light', 'interference'], film: 'third-filter', stand: 'tested',
      see: x`Light swings, and it does so across the direction in which it runs: up and down, or left and right, or slanted. The light of the Sun and of lamps is a mixture of all of them. Our eyes do not notice. The eyes of bees do.

Some plastic films let only one direction through. Put on such sunglasses, and the glare from a wet road is gone, because it swings mostly flat. Hold two such glasses crossed in front of each other, and no light passes.

And now the experiment in the film. Between the two crossed ones, push a third, slanted one. Suddenly there is light again. A filter that can only *take away* makes more get through!

With waves it can be understood. A slanted filter keeps the slanted part of the swing, and a slanted swing has an upright and a flat part. But light also comes in portions that cannot be divided. For a single portion there is only *through* or *not through*. Then the filter does not sort: it asks a question. And with the answer it changes what it has asked. We shall meet exactly this again.`,
      words: [['polarisation', 'The direction in which light swings, across its path.']],
      num: { eq: x`P=\cos^2\theta`, say: x`The share $P$ of light that passes a filter if it swings at the angle $\theta$ to it.`, work: x`Light from a lamp loses half at the first filter. The second, turned by 45°, passes $\cos^2 45°$ = {a:2}, and so does the third. In all, 0.5 · 0.5 · 0.5 = {p:3} of the light arrives. Without the middle filter it is $\cos^2 90°=0$.`, v: () => ({ a: Math.cos(Math.PI / 4) ** 2, p: 0.125 }) },
      maths: x`Describe the swing by two numbers, the parts along $x$ and $y$: $\binom{a}{b}$ with $|a|^2+|b|^2=1$. If they are allowed to be complex, circular polarisation is included as well, $\tfrac{1}{\sqrt2}\binom{1}{i}$.

A filter at the angle $\theta$ is a projection onto the direction $\mathbf u=(\cos\theta,\sin\theta)$:

$$P_\theta=\begin{pmatrix}\cos^2\theta&\sin\theta\cos\theta\\\sin\theta\cos\theta&\sin^2\theta\end{pmatrix}$$

Projections have the property $P^2=P$: asking twice changes nothing. But $P_{0}P_{45}\ne P_{45}P_{0}$: the order matters. And $P_{90}P_0=0$, while $P_{90}P_{45}P_0\ne0$. That is the whole experiment in one line.

For a beam of light, $|P\psi|^2$ is the brightness. For a single photon the same number is a probability. The mathematics of the most puzzling theory we have is nothing else than this, applied to everything.`,
      how: 'You can try it with three filters for a few coins. LCD screens work in this way: tiny liquid crystals turn the polarisation of the light in each point.', limits: 'The wave picture explains beams of light. What happens to a single portion needs quantum theory.',
      ask: { q: 'Light has passed a filter at 30°. It meets another one, also at 30°. How much passes?', a: ['All of it (if the filter is perfect)', 'Three quarters', 'Half'], right: 0, why: 'After the first filter the light swings at 30°. The same question gets the same answer.' }, src: [S.phys3, S.feynman] },
  ],
}
export const spacetime: Part = {
  id: 'spacetime', title: 'Space and time', line: 'One fact about light, taken seriously, and clocks, lengths and gravity are no longer what they seemed.',
  chapters: [
    { id: 'speed-of-light', title: 'The same speed for everyone', line: 'You cannot run after light. It always leaves you at the same speed.', needs: ['light', 'inertia'], film: 'clock-of-light', stand: 'tested',
      see: x`If you walk forwards in a train, your speeds add up. So if a train turns on its lamp, the light should be faster by the speed of the train. It is not. The light runs at 299,792 kilometres per second, for the passenger *and* for someone on the platform. This has been measured very often and very precisely.

It is absurd. Both watch the same flash, one of them runs after it, and both find the same speed! Einstein was twenty-six and did not try to explain the fact away. He asked: what must be true about time and space so that it can be so?

Speed is way divided by time. If the speed must come out the same although one of them sees a longer way, then the *time* must be different. There is no way round it. The film shows it with a flash between two mirrors. In a clock that moves past us, the flash has a longer way to go. So the clock ticks more slowly. And with it everything on board: watches, hearts, thoughts.

Your time and mine are not the same time. That is not a trick of the eye. It is how the world is.`,
      words: [['relativity', 'All steady motions are equal: the same laws, and the same speed of light, for everyone.'], ['time dilation', 'Moving clocks run slow.']],
      num: { eq: x`\gamma=\frac{1}{\sqrt{1-v^2/c^2}}`, say: x`A clock that moves with the speed $v$ runs slower by the factor $\gamma$ (gamma).`, work: x`In the largest particle collider protons run at 0.99999999 of the speed of light. There $\gamma$ = {a:2}: one second for them is about two hours for us. In an airliner at 250 metres per second $\gamma$ exceeds 1 by only {b:2}.`, v: () => ({ a: 1 / Math.sqrt(1 - 0.99999999 ** 2), b: 0.5 * (250 / C) ** 2 }) },
      maths: x`We look for the change of coordinates between two observers that keeps $c$ the same. Demand that $x=ct$ goes over into $x'=ct'$ and $x=-ct$ into $x'=-ct'$, and that neither observer is special. The only possibility is the **Lorentz transformation**:

$$x'=\gamma\,(x-vt),\qquad t'=\gamma\Big(t-\frac{vx}{c^2}\Big)$$

For small speeds it becomes the old $x'=x-vt$, $t'=t$. Three things follow.

- **Slow clocks**: two ticks in one place of the moving clock are $\gamma\,\Delta t'$ apart for us.
- **Short lengths**: a moving rod is shortened to $\ell/\gamma$ along its motion.
- **No common now**: because of the term $vx/c^2$, events that are simultaneous for one are not so for the other.

Speeds no longer simply add up: $w=\dfrac{u+v}{1+uv/c^2}$. Set $u=c$ and you get $w=c$, always.`,
      how: 'Muons, short-lived relatives of the electron, lived in a storage ring 29 times longer than at rest, just as calculated. Particle colliders are built with these formulas; with the old ones they would not work.', limits: 'This holds where gravity plays no part. With gravity, one has to go on to the curved world of the next chapters.',
      ask: { q: 'A spaceship flies towards you at half the speed of light and sends a flash ahead. How fast does the flash arrive?', a: ['One and a half times the speed of light', 'Exactly the speed of light', 'Half the speed of light'], right: 1, why: 'Light has the same speed for everyone, whatever the source does. Its colour changes, though: it looks bluer.' }, src: [S.sr, S.bailey, S.phys3] },

    { id: 'spacetime', title: 'Spacetime', line: 'Space and time are not a stage and a clock. They are one thing, seen from different sides.', needs: ['speed-of-light'], film: 'twins', stand: 'tested',
      see: x`Look at a stick from the front: it is long. Look at it from the end: it is short. Nobody quarrels about how long it *really* is. What you see depends on where you stand, but behind it is one stick.

It is the same with time and space. If two people move differently, one finds more time between two events and the other finds less, and they also disagree about the distance. But there is one combination of the two on which all agree. Hermann Minkowski, once Einstein’s teacher, said it in 1908: space by itself and time by itself are doomed to fade away into shadows, and only a union of the two will survive.

In this union everyone draws a line from birth to death. Your watch measures the length of *your* line. If two people part and meet again, their lines have different lengths, and they have different ages. That is the story of the twins. The strange thing is only that the straight line is not the shortest here, but the longest.

And what is *now*, far away? There is no answer that holds for everybody. For distant places, now depends on how you move.`,
      words: [['spacetime', 'Space and time as one four-dimensional whole.'], ['event', 'A point in spacetime: a place and an instant.'], ['proper time', 'The time that your own watch shows.']],
      num: { eq: x`\tau=\sqrt{t^2-x^2/c^2}`, say: x`$\tau$ is the time on the traveller’s own watch between two events, $t$ and $x$ are time and distance as we measure them.`, work: x`A journey to a star 4 light years away at 0.8 of the speed of light takes 5 years for us. On board pass $\sqrt{5^2-4^2}$ = {a:1} years. At 0.99 of the speed of light it would be {b:2} years.`, v: () => ({ a: 3, b: Math.sqrt((4 / 0.99) ** 2 - 16) }) },
      maths: x`The quantity on which all agree is the **interval**

$$ds^2=c^2dt^2-dx^2-dy^2-dz^2$$

You can check that the Lorentz transformation leaves it unchanged. It is the same as a rotation, only with hyperbolic functions: $\gamma=\cosh\eta$, $\gamma v/c=\sinh\eta$.

If $ds^2>0$, one event can influence the other, and everyone agrees on the order. If $ds^2<0$, no signal can get from one to the other, and the order depends on the observer. The border $ds^2=0$ is the **light cone**. That causes always come before effects is saved by nothing being faster than light.

Quantities now come in fours. Energy and momentum belong together as time and space do, $p^\mu=(E/c,\mathbf p)$, and the invariant length of this arrow is the mass:

$$E^2-(pc)^2=(mc^2)^2$$

Likewise $\mathbf E$ and $\mathbf B$ are parts of one object, and what is electric to one is partly magnetic to another.`,
      how: 'In 1971 atomic clocks were flown round the world. In 2010 two clocks showed the effect at the speed of a cyclist.', limits: 'The simple formula for $\\tau$ holds as long as spacetime can be taken as flat. How spacetime behaves at the very smallest scale is not known.',
      ask: { q: 'For you, two lightning strikes, far apart, happen at the same instant. Is it certain that everyone finds them simultaneous?', a: ['Yes', 'No: someone who moves along the line between them finds one of them earlier', 'Only if they have good clocks'], right: 1, why: 'Simultaneous is not a property of the events alone. For distant events it depends on the motion of the observer.' }, src: [S.sr, S.hafele, S.chou] },

    { id: 'fast-view', title: 'Close to the speed of light', line: 'The sky crowds together ahead of you and turns blue.', needs: ['spacetime'], film: 'near-light-speed', stand: 'tested',
      see: x`What would you see through the window of a very fast ship? Not simply shorter houses, as is often said. Two other things are far more striking.

First, everything moves forwards. Rain that falls straight down seems to come from ahead when you run. In the same way the light of the stars comes from ahead when you fly fast enough, even that of the stars beside and behind you. The whole sky crowds into a circle in front, and behind you it is dark.

Second, the colours change. Ahead, the waves arrive in quicker succession: red becomes yellow, then blue, then invisible X-rays. The faint glow that fills the universe, left over from its hot beginning, would become a searing beam.

Could one reach the speed of light itself? No. The faster you are, the more energy each further step costs, and the last step would cost infinitely much. Only what has no mass moves at the speed of light. And it can do nothing else.`,
      words: [['Doppler effect', 'Waves arrive in quicker succession when the source comes closer, and more slowly when it goes away.'], ['aberration', 'The directions from which light comes shift forwards when you move.']],
      num: { eq: x`f'=f\,\sqrt{\frac{1+v/c}{1-v/c}}`, say: x`$f$ is the frequency of the light of a star straight ahead, $f'$ what you see when you fly towards it with the speed $v$.`, work: x`At 0.8 of the speed of light the root is {d:2}. Red light of 700 nanometres then arrives with $700/3$ = {l:3} nanometres: ultraviolet. A red star ahead would look blue-white, for you would see it by what used to be its infrared light.`, v: () => ({ d: Math.sqrt(1.8 / 0.2), l: 700 / 3 }) },
      maths: x`A light ray that makes the angle $\theta$ with the direction of flight has for the traveller the angle

$$\cos\theta'=\frac{\cos\theta+\beta}{1+\beta\cos\theta},\qquad\beta=v/c$$

Half of the sky ($\theta<90°$) is squeezed into the cone $\cos\theta'>\beta$. At $\beta=0.99$ this cone has a half-angle of 8 degrees. The frequency changes by the factor $D=\gamma(1+\beta\cos\theta)$, the brightness of a patch of sky even with $D^4$ (all the light of a single star with $D^2$, since its image shrinks).

The same effect makes jets from black holes seem one-sided: the jet that comes towards us is brightened enormously, the other one dimmed. And it makes electrons in a storage ring send out a narrow, intense beam ahead. This synchrotron light is one of the most important tools for studying materials.

A sphere always looks like a sphere, by the way: shortening and the different travel times of light together give a turned picture, not a squashed one (Penrose, Terrell 1959).`,
      how: 'Astronomers see the aberration every year: as the Earth goes round the Sun, all stars move in tiny ellipses of 20 seconds of arc. James Bradley discovered it around 1728.', limits: 'Nobody has flown so fast. The fastest probe, Parker, reaches 0.06 per cent of the speed of light. The picture is calculated from tested formulas.',
      ask: { q: 'Why can a ship never quite reach the speed of light?', a: ['The engines are not good enough', 'The energy needed grows beyond all limits', 'Space is too thin'], right: 1, why: 'With each step closer to c, gamma grows, and with it the energy. At c it would be infinite.' }, src: [S.sr, S.phys3] },

    { id: 'emc2', title: 'Mass is energy', line: 'E = mc². A gram of anything holds as much energy as a large power station gives in a day.', needs: ['fast-view'], film: 'why-stars-shine', stand: 'tested',
      see: x`A few months after his theory of relativity, Einstein sent off an appendix of three pages. In it stands what became the best-known formula in the world.

It says: mass is energy that sits still. A stretched spring is a little heavier than a slack one. A hot cup of tea is heavier than a cold one. You do not notice, because the factor between the two is so enormous. A tiny bit of mass is an immense amount of energy.

The Sun lives on this. In its core four hydrogen nuclei become one of helium. The helium weighs a little less than the four had weighed: 0.7 per cent is missing. It has not vanished. It has become light and heat. Every second the Sun gets lighter by four million tonnes, and it has been doing so for four and a half thousand million years.

And the other way round? If there is enough energy in one spot, new mass appears, new particles that were not there before. This is what happens in the great colliders. Things are not made for ever. What remains is the sum.`,
      words: [['rest energy', 'The energy a thing has just because it has mass.'], ['fusion', 'Light nuclei join, and a little mass becomes energy.']],
      num: { eq: x`E = m\,c^2`, say: x`$E$ is the energy that sits in the mass $m$. The factor $c^2$ is $9\times10^{16}$.`, work: x`One gram: $0.001\cdot(3\times10^{8})^2$ = {g:2} joules. The Sun shines with $3.83\times10^{26}$ watts. Divided by $c^2$, it loses {s:3} kilograms each second.`, v: () => ({ g: 0.001 * C * C, s: 3.828e26 / C ** 2 }) },
      maths: x`In relativity $E=\gamma mc^2$ and $\mathbf p=\gamma m\mathbf v$; one can check that they fit $E^2-(pc)^2=(mc^2)^2$. Expand for small speeds:

$$E=mc^2+\tfrac12mv^2+\tfrac38\frac{mv^4}{c^2}+\dots$$

The second term is Newton’s energy of motion. The first is there even at rest.

Einstein’s argument of 1905 goes like this. A body at rest sends out two equal flashes in opposite directions, with the energy $L$ in all. Seen from a moving frame, the flashes have the energy $\gamma L$. The body’s speed has not changed, but its energy of motion must have fallen by $(\gamma-1)L\approx\tfrac12\frac{L}{c^2}v^2$. So its mass has become smaller by $L/c^2$.

The **binding energy** of nuclei can be read off a balance. For helium-4: $2m_p+2m_n-m_\alpha$ = 28.3 MeV/$c^2$, about 7 MeV per nucleon. In chemistry it is a few eV per atom, a million times less. The curve of binding energy has its peak near iron and nickel. Lighter nuclei give energy when they join, heavier ones when they split.`,
      how: 'In 1932 Cockcroft and Walton split lithium and found the balance of mass and energy to be right. Today it has been checked to better than one part in a million.', limits: 'None known. But the mass of a system is not simply the sum of the masses of its parts, as the proton will show.',
      ask: { q: 'A torch shines until its battery is empty. No matter leaves it. What does the scale say?', a: ['Exactly the same weight', 'It has become a very little lighter', 'It has become heavier'], right: 1, why: 'The light has carried off energy, and with it mass. For a small battery it is about a tenth of a thousand-millionth of a gram.' }, src: [S.emc2, S.phys3] },

    { id: 'falling', title: 'The happiest thought', line: 'Whoever falls does not feel their weight. From this follows that time runs differently above and below.', needs: ['emc2', 'gravity'], film: 'clock-deep-down', stand: 'tested',
      see: x`Remember the riddle: why is the mass that resists a push the same as the mass that is pulled by gravity? Because of this, everything falls equally fast. On the Moon an astronaut dropped a hammer and a feather. They landed together.

In 1907 Einstein was sitting in the patent office in Bern when he had, as he said, the happiest thought of his life. Someone who falls from a roof does not feel any weight while falling. Beside them float their tools, as if there were no gravity. And the other way round: in a rocket that speeds up in empty space, everything presses to the floor as on Earth. From inside, one cannot tell the two apart.

So gravity is not a force like others. You can make it disappear by simply letting yourself fall. What does that mean for the person on the ground? It is *they* who are being pushed: by the ground, upwards, all the time.

From this follows something that can be measured. Deeper down time passes more slowly. Your feet are younger than your head, by a tiny amount. And exactly this slope of time makes the apple fall.`,
      words: [['equivalence principle', 'In a small closed room, gravity cannot be told from acceleration.'], ['free fall', 'Motion under gravity alone. One feels no weight.']],
      num: { eq: x`\frac{\Delta t}{t}=\frac{g\,h}{c^2}`, say: x`A clock at the height $h$ gains the share $gh/c^2$ compared with one on the ground. $g$ is the strength of gravity.`, work: x`One storey, 3 metres: {a:2}. In a life of 80 years someone on the first floor gets older than the neighbour below by {b:2} seconds, about a millionth of a second. On Mount Everest it would be {c:2} seconds.`, v: () => ({ a: (9.81 * 3) / C ** 2, b: ((9.81 * 3) / C ** 2) * 80 * YEAR, c: ((9.81 * 8849) / C ** 2) * 80 * YEAR }) },
      maths: x`In a rocket with the acceleration $g$ a flash needs the time $h/c$ to get from the floor to the ceiling. By then the ceiling has gained the speed $gh/c$. The light arrives with a Doppler shift: $\Delta f/f=-gh/c^2$. By equivalence the same holds in a tower. If fewer crests arrive above per second than leave below, although none gets lost, then the clocks must run at different rates.

Near a mass this leads to the **metric**, to first order

$$ds^2=\Big(1+\frac{2\Phi}{c^2}\Big)c^2dt^2-\dots,\qquad\Phi=-\frac{GM}{r}$$

Now demand that a free body takes the path of greatest proper time, $\delta\int d\tau=0$. For small speeds

$$\int d\tau\approx\int\Big(1+\frac{\Phi}{c^2}-\frac{v^2}{2c^2}\Big)dt$$

Making this as large as possible means making $\int(\tfrac12v^2-\Phi)\,dt$ as small as possible (more precisely: stationary). That gives $\ddot{\mathbf x}=-\nabla\Phi$: Newton’s law of gravity. The apple falls because time is bent.`,
      how: 'That all things fall equally fast has been tested in a satellite to about one part in a thousand million million. Clocks show the effect today over a height of a few millimetres.', limits: 'The equality holds in a small room. In a large one gravity gives itself away: two falling balls drift slowly towards each other, because both fall to the centre of the Earth. That is the curvature.',
      ask: { q: 'You stand on bathroom scales in a lift whose rope breaks. What do the scales show while it falls?', a: ['Your usual weight', 'Zero', 'Twice your weight'], right: 1, why: 'You and the scales fall together, so nothing presses on them. Falling means being weightless.' }, src: [S.pound, S.chou, S.ashby, S.will] },

    { id: 'curvature', title: 'Curved spacetime', line: 'Matter tells spacetime how to bend. Spacetime tells matter how to move.', needs: ['falling', 'spacetime'], film: 'light-bends', stand: 'tested',
      see: x`Two people start at the equator, a kilometre apart, and both walk straight north. They never turn. And yet they come closer and closer, and at the pole they bump into each other. Did a mysterious force pull them together? No. They walked on something curved.

This is Einstein’s explanation of gravity. Nothing pulls at the Earth. It goes straight on, as straight as it can. But the Sun has bent spacetime, and the straightest way through it is a circle, as we see it.

The best test is light. By Newton’s rule it should bend a little at the Sun, by Einstein’s twice as much, because space is curved as well as time. In 1919 two expeditions measured it during an eclipse. Einstein’s number was right.

So the stage on which everything happens is no stage at all. It takes part. It can be bent, stretched and made to tremble. Gravity is not something *in* spacetime. Gravity is its shape.`,
      words: [['curvature', 'How much the geometry differs from a flat one.'], ['general relativity', 'Einstein’s theory of gravity: masses bend spacetime, and everything moves as straight as it can.']],
      num: { eq: x`r_s=\frac{2GM}{c^2}`, say: x`The *Schwarzschild radius* $r_s$ measures how strongly a mass $M$ bends spacetime. Where $r_s/r$ is small, so is the bending.`, work: x`For the Earth $r_s$ is {e:2} metres, for the Sun {s:3} metres. At the surface of the Sun $r_s/r$ = {q:2}: spacetime there is almost flat. Light that grazes it turns by $2r_s/R$, that is {a:3} seconds of arc.`, v: () => { const e = (2 * G * M_EARTH) / C ** 2, s = (2 * G * M_SUN) / C ** 2; return { e, s, q: s / R_SUN, a: ((2 * s) / R_SUN) * 206264.8 } } },
      maths: x`The geometry is held in the **metric** $g_{\mu\nu}(x)$, with $ds^2=g_{\mu\nu}dx^\mu dx^\nu$. Free bodies follow *geodesics*:

$$\frac{d^2x^\mu}{d\tau^2}+\Gamma^\mu_{\alpha\beta}\frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau}=0$$

$\Gamma$ is built from first derivatives of the metric. From second derivatives comes the curvature $R^\mu{}_{\nu\alpha\beta}$. It says how neighbouring geodesics approach each other, and it cannot be made to vanish by falling. We know it as tides.

**Einstein’s equation** of November 1915 links it to all that is there:

$$R_{\mu\nu}-\tfrac12R\,g_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}$$

On the left stands the geometry, on the right energy, momentum and pressure. It is ten equations in one, and nonlinear, since the field itself holds energy. For a ball at rest Karl Schwarzschild found the exact solution within weeks, as a soldier at the front:

$$ds^2=\Big(1-\frac{r_s}{r}\Big)c^2dt^2-\frac{dr^2}{1-r_s/r}-r^2d\Omega^2$$`,
      how: 'Bending of light, time delay of radar echoes near the Sun, turning orbits, slow clocks, gravitational waves, pictures of black holes: every test has been passed so far.', limits: 'At the centre of black holes and at the beginning of the universe the equation gives infinite values. There it cannot be the last word.',
      ask: { q: 'According to Einstein, what holds the Earth on its orbit?', a: ['An invisible pull of the Sun', 'Nothing holds it: it moves straight on in a bent spacetime', 'The pressure of the sunlight'], right: 1, why: 'An orbit is the straightest possible way through the spacetime that the Sun has bent.' }, src: [S.eddington, S.will, S.feynman] },

    { id: 'mercury', title: 'The proof in the sky', line: 'A tiny error in an orbit, known for half a century, comes out exactly.', needs: ['curvature'], film: 'orbit-that-turns', stand: 'tested',
      see: x`Good theories explain what was known. Great ones explain what did not fit.

Mercury did not fit. Its long orbit turns slowly in space, like a flower drawn with one line. Most of that comes from the pull of the other planets. But a tiny rest remained: 43 seconds of arc in a hundred years. That is as much as the thickness of a finger seen from about a hundred metres, and one has to wait a century for it.

Astronomers searched for a hidden planet and even gave it a name, Vulcan. It was not there.

In November 1915 Einstein put the Sun’s mass and Mercury’s orbit into his new equation. There was nothing he could adjust. Out came 43. He later told a friend that something had snapped inside him, that he had palpitations of the heart.

This is how physics works at its best. The number was there first. The theory did not know it. And they agreed.`,
      words: [['perihelion', 'The point of an orbit closest to the Sun.']],
      num: { eq: x`\Delta\varphi=\frac{6\pi GM}{c^2\,a\,(1-e^2)}`, say: x`$\Delta\varphi$ is the angle by which the orbit turns with each round, $a$ is half its long axis and $e$ says how stretched it is.`, work: x`For Mercury ($a=5.79\times10^{10}$ m, $e=0.2056$) that is {a:3} seconds of arc for each round. In a century it goes round {n:3} times: together {t:3} seconds of arc.`, v: () => { const a = ((6 * Math.PI * G * M_SUN) / (C ** 2 * 5.791e10 * (1 - 0.2056 ** 2))) * 206264.8, n = 36525 / 87.969; return { a, n, t: a * n } } },
      maths: x`In Schwarzschild’s geometry the motion of a body with angular momentum $L$ (per mass) obeys, with $u=1/r$,

$$\frac{d^2u}{d\varphi^2}+u=\frac{GM}{L^2}+\frac{3GM}{c^2}u^2$$

Without the last term this is Newton’s problem, with the ellipse $u=\frac{GM}{L^2}(1+e\cos\varphi)$ as its solution. The small term shifts the frequency of the swinging in $\varphi$: instead of $1$ it is $\sqrt{1-6G^2M^2/c^2L^2}$. After a full turn $r$ is therefore not yet back at its smallest value, and this lack is $\Delta\varphi$ above.

For light, set the first term on the right to zero, since for it $L\to\infty$. The remaining equation gives the bending $4GM/c^2b$.

The effect grows as $1/a^{5/2}$ per unit of time. In the double pulsar PSR J0737−3039, whose two stars circle each other in 2.45 hours, the orbit turns by almost 17 degrees a year.`,
      how: 'Radar and space probes have confirmed the 43 seconds to a few parts in a hundred thousand. In 2020 the same turning was seen in a star that circles the black hole at the centre of our galaxy.', limits: 'The formula holds for weak bending. Close to a black hole one must follow the full equation step by step, as the laboratory does.',
      ask: { q: 'Why did this result convince so many, although it only explained an old number?', a: ['Because nothing in the theory could be adjusted to make it fit', 'Because it was very large', 'Because nobody had measured it before'], right: 0, why: 'With enough adjustable numbers one can fit anything. Here there were none.' }, src: [S.will, S.s2] },

    { id: 'black-holes', title: 'Black holes', line: 'Where spacetime is bent so far that every way leads inwards.', needs: ['mercury', 'spacetime'], film: 'black-hole-looks', stand: 'tested',
      see: x`Squeeze a mass more and more. The way out gets steeper and steeper. At some point even light no longer manages it. Then you have a black hole.

It is not a hole in something, and it does not suck things in like a vacuum cleaner. If the Sun became a black hole tomorrow, the Earth would go on circling as before, only in the dark. But there is an edge, the event horizon. Whoever crosses it does not notice anything special at that moment. But there is no way back. Not because the wall is too high, but because inside, the future points towards the centre. You can no more avoid the centre than you can avoid tomorrow.

Seen from outside, something else happens. The falling thing gets slower and slower and redder and redder, and seems to freeze at the edge. Both descriptions are right.

What is at the centre? According to the equation, infinite curvature: a singularity. But infinity in an equation usually means that the equation has reached its limit. Here we truly do not know.`,
      words: [['black hole', 'A region from which nothing gets out, not even light.'], ['event horizon', 'The edge of a black hole. Beyond it there is no way back.'], ['singularity', 'A point where the equations give infinite values and lose their meaning.']],
      num: { eq: x`r_s=\frac{2GM}{c^2}\approx 3\ \text{km}\times\frac{M}{M_\odot}`, say: x`Three kilometres for each solar mass $M_\odot$.`, work: x`The black hole at the centre of our galaxy has 4.3 million solar masses. Its horizon has a radius of {r:3} metres, less than a tenth of the distance from the Earth to the Sun. To make the Earth a black hole, one would have to squeeze it to {e:2} metres.`, v: () => ({ r: (2 * G * 4.3e6 * M_SUN) / C ** 2, e: (2 * G * M_EARTH) / C ** 2 }) },
      maths: x`In Schwarzschild’s coordinates something seems to go wrong at $r=r_s$. But that is the fault of the coordinates, as with longitude at the North Pole. With the time of someone who falls in from rest far away (*Gullstrand–Painlevé*),

$$ds^2=c^2dT^2-\Big(dr+\sqrt{\tfrac{2GM}{r}}\,dT\Big)^2-r^2d\Omega^2$$

It reads like flat space that flows inwards like a river, with the speed $\sqrt{2GM/r}$. At $r_s$ the river reaches $c$. Light swims against the current with $c$ and no longer gets ahead.

Inside, $r$ takes the role of time. The longest time anyone can have before the end is $\pi GM/c^3$: 15 microseconds for each solar mass, about 66 seconds for the hole in our galaxy.

Rotating holes were described by Roy Kerr in 1963. After it has settled, a black hole is fixed by mass, turning and charge alone. That all other details are gone will become a problem as soon as quantum theory joins in.

In 1965 Penrose proved that a singularity must appear once even light sent outwards is forced inwards (a *trapped surface*), whatever the shape of the collapse.`,
      how: 'The orbits of stars at the centre of our galaxy, gravitational waves of colliding holes, and since 2019 the pictures of the Event Horizon Telescope.', limits: 'What happens at the centre and what becomes of the information that falls in are open questions.',
      ask: { q: 'You fall into a very large black hole. What do you notice when you cross the horizon?', a: ['A hard wall', 'Nothing special in that moment', 'Your watch stops'], right: 1, why: 'For very large holes the tides at the horizon are weak. The horizon is not a thing but a border in time: from here on there is no way out.' }, src: [S.eht, S.s2, S.will] },

    { id: 'gravitational-waves', title: 'Waves of space', line: 'If space can be bent, it can also ring.', needs: ['black-holes', 'waves'], film: 'ripples-of-space', stand: 'tested',
      see: x`Shake a charge, and light flies off. Shake a mass, and space itself trembles. The tremor runs outwards at the speed of light and makes everything on its way a little longer and shorter, in turn.

It is unbelievably weak. If you wave your arms, you send out such waves, but nobody will ever measure them. It takes whole stars that fall into each other. In September 2015 a tremor arrived here that two black holes had sent off more than a thousand million years earlier. For a fifth of a second it changed the length of a 4 kilometre tube by a small fraction of the width of a proton. And two detectors, 3,000 kilometres apart, noticed it.

Why is that so exciting? Until then we had only looked at the universe. Now we can also hear it. Black holes that meet give no light. Without this new sense nobody would ever have known.

Since then hundreds of such collisions have been recorded. In 2017 two neutron stars were among them: burnt-out stars squeezed to the size of a city. Telescopes then saw the glow of freshly made heavy elements, probably gold among them.`,
      words: [['gravitational wave', 'A tremor of space that runs at the speed of light.']],
      num: { eq: x`h=\frac{\Delta L}{L}`, say: x`$h$ is the share by which a length $L$ changes when the wave passes.`, work: x`The first wave had $h=10^{-21}$ at its peak. For an arm of 4 kilometres that is {d:1} metres, {p:2} of the width of a proton. For the distance to the nearest star, 4.2 light years, it would be {s:2} metres: about half a hair.`, v: () => ({ d: 4e-18, p: 4e-18 / 1.68e-15, s: 4.2 * 9.46e15 * 1e-21 }) },
      maths: x`Write $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$ with small $h$. Then Einstein’s equation in empty space becomes the wave equation

$$\Big(\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2\Big)h_{\mu\nu}=0$$

Two independent patterns remain: stretched along $x$ and squeezed along $y$ ($h_+$), or the same turned by 45 degrees ($h_\times$). For light the two polarisations differ by 90 degrees. The 45 reflects that the graviton, if it exists, would have spin 2.

Because momentum is conserved, there is no simplest (dipole) radiation, only from the change of the *quadrupole* $Q$: $h\sim\dfrac{2G}{c^4r}\ddot Q$. The factor $G/c^4\approx10^{-44}$ explains why it needs whole stars.

Two bodies on circular orbits lose energy in this way, and their distance shrinks as $\dot a=-\dfrac{64}{5}\dfrac{G^3m_1m_2(m_1+m_2)}{c^5a^3}$. In 1974 Hulse and Taylor found a pulsar with a companion, and in the following years its orbit shrank as calculated (with a correction for its long ellipse). It agreed to better than one per cent, long before the waves were caught directly.`,
      how: 'LIGO’s arms compare lengths with laser light. A signal counts only if it appears in several detectors with the right delay and the right shape.', limits: 'Whether there are single portions of these waves, gravitons, nobody knows. Detecting one seems out of reach.',
      ask: { q: 'Why did two detectors have to see the wave?', a: ['One to measure, one to store', 'To rule out local disturbances and to find the direction', 'Because each measures only half of it'], right: 1, why: 'Lorries, wind and waves of the sea shake one detector, but not both in the same way within a hundredth of a second.' }, src: [S.ligo, S.will] },
  ],
}
