import { KB } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export default {
  id: 'waves', title: 'Waves and crowds', line: 'How things swing, how waves add up, and what happens when there are very many of them.',
  chapters: [
    { id: 'swinging', title: 'Swinging', line: 'Whatever is pushed back towards its place begins to swing.', needs: ['energy'], film: 'pendulum-keeps-time', stand: 'tested',
      see: x`A child on a swing, a guitar string, a bridge in the wind, an atom in a crystal: they all do the same. Move them out of their place, and something pushes them back. They come back too fast, overshoot, and are pushed back again.

Two numbers describe it: how far it goes and how often. The second is called frequency. For small swings it does not depend on the first. A swing that has nearly come to rest needs just as long for one round as before. That made the pendulum the best clock for three hundred years.

And if you push in time with the swing, small pushes add up to a large motion. This is resonance. It breaks wine glasses, tunes radios and makes a voice boom in the shower.

Pay attention to this chapter, although it seems harmless. Nearly everything in modern physics is made of swinging things. Light is, sound is, and in the end so are you.`,
      words: [['frequency', 'How many swings there are in one second. The unit is the hertz.'], ['resonance', 'Strong swinging when the pushes come in time.'], ['amplitude', 'How far a swing goes from its middle.']],
      num: { eq: x`f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}`, say: x`$f$ is the frequency, $k$ the stiffness (the force for each metre of displacement) and $m$ the mass.`, work: x`A person of 70 kilograms sits down in a car, and it sinks by 1 centimetre. So $k=70\cdot9.81/0.01$ = {k:3} newtons per metre. If the car weighs 1,200 kilograms, it bounces with $f$ = {f:2} swings a second.`, v: () => { const k = (70 * 9.81) / 0.01; return { k, f: Math.sqrt(k / 1200) / (2 * Math.PI) } } },
      maths: x`Near the bottom of any smooth valley the landscape is a parabola: $V(x)\approx V_0+\tfrac12kx^2$ with $k=V''(x_0)$. So *every* small swing follows the same equation:

$$m\ddot x=-kx\quad\Rightarrow\quad x(t)=A\cos(\omega t+\varphi),\quad \omega=\sqrt{k/m}=2\pi f$$

That is the reason why this one problem turns up everywhere. The energy $\tfrac12m\dot x^2+\tfrac12kx^2=\tfrac12kA^2$ goes back and forth between motion and stretching.

It is handy to write the swing as the shadow of a turning arrow in the plane of complex numbers: $x=\text{Re}\,A e^{i(\omega t+\varphi)}$. The angle $\omega t+\varphi$ is the **phase**.

With friction and a driving force, $\ddot x+\gamma\dot x+\omega_0^2x=f_0\cos\omega t$, the amplitude is $f_0/\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}$, with a peak near $\omega_0$ that is the sharper, the smaller the friction.`,
      how: 'Quartz crystals in watches swing 32,768 times a second. The best clocks count the swings of light that is in resonance with atoms.', limits: 'For large swings the frequency does depend on the size: a pendulum that swings out by 90 degrees needs 18 per cent longer.',
      ask: { q: 'You hang a heavier weight on the same spring. What happens to the swinging?', a: ['It gets faster', 'It gets slower', 'It stays the same'], right: 1, why: 'More mass is harder to turn round, and the spring pushes no harder than before.' }, src: [S.phys1, S.feynman] },

    { id: 'waves', title: 'Waves', line: 'A wave carries energy and news across a room, but no stuff goes along.', needs: ['swinging'], film: 'string-sounds', stand: 'tested',
      see: x`In a stadium people stand up and sit down again, and a wave runs round. Nobody has left their seat. That is the secret of all waves: what travels is not the stuff but the pattern.

A wave has a length, from crest to crest, and a frequency, how many crests pass each second. Multiply them, and you have its speed. Low notes are long waves of several metres, high notes are short ones of a few centimetres.

Now lock a wave in, like the one on a guitar string that is held at both ends. It runs to the end, comes back and meets itself. Most waves cancel out in this way. Only those remain that fit: one belly, two bellies, three. So the string does not give any note, but a fixed series.

Remember this picture: *a wave that is locked in can only have certain notes.* It is the key to the atom. Everything that looks strange about the steps of energy in there will be this guitar string over again.`,
      words: [['wave', 'A pattern that travels while the stuff stays where it is.'], ['wavelength', 'The distance from one crest to the next.'], ['standing wave', 'A wave locked between ends. Only certain lengths fit.']],
      num: { eq: x`v=\lambda f,\qquad \lambda_n=\frac{2\ell}{n}`, say: x`$v$ is the speed of the wave, $\lambda$ the wavelength, $f$ the frequency. On a string of length $\ell$ only the wavelengths $\lambda_n$ fit, with $n=1,2,3\dots$`, work: x`The A string of a guitar is 65 centimetres long and gives 110 hertz. Its longest wave is $2\cdot0.65$ = {l:2} metres, so waves run along it at {v:3} metres per second. In air, at 343 metres per second, the same note is {a:3} metres long.`, v: () => ({ l: 1.3, v: 143, a: 343 / 110 }) },
      maths: x`For a string with tension $T$ and mass per length $\mu$, Newton’s law for a tiny piece gives the **wave equation**

$$\frac{\partial^2u}{\partial t^2}=v^2\,\frac{\partial^2u}{\partial x^2},\qquad v=\sqrt{T/\mu}$$

In words: where the string is bent, it is pulled straight. Every function $u(x-vt)$ is a solution, whatever its shape: patterns travel. The equation is **linear**, so the sum of two solutions is a solution again.

With both ends fixed, the solutions are $u_n=\sin(n\pi x/\ell)\cos(\omega_nt+\varphi_n)$ with $\omega_n=n\pi v/\ell$. Every motion of the string is a sum of these. How much of each note is in it follows from an integral, $a_n=\tfrac2\ell\int u\sin(n\pi x/\ell)\,dx$. This is **Fourier’s** discovery: every shape is a sum of pure waves. Quantum theory uses exactly this tool.`,
      how: 'The pattern of standing waves can be seen by eye, with sand on a plate or a stroboscope on a string.', limits: 'Large waves no longer simply add up. A breaking wave at the beach, or the bang of an aircraft, follows harder equations.',
      ask: { q: 'You press a guitar string down in the middle. What happens to the note?', a: ['It gets twice as high', 'It gets half as high', 'Only the sound colour changes'], right: 0, why: 'Half the length means half the wavelength, and at the same speed twice the frequency: an octave.' }, src: [S.phys1, S.feynman] },

    { id: 'interference', title: 'When waves meet', line: 'Two waves can add up to more, or to nothing at all.', needs: ['waves'], film: 'light-two-slits', stand: 'tested',
      see: x`Throw two stones into a pond. The rings run through each other as if the other were not there. But where they meet, something remarkable happens. Crest on crest makes a higher crest. Crest on trough makes: nothing. The water stands still, although two waves are passing.

This is called interference, and it is the fingerprint of waves. Stones or tennis balls cannot do it. If you throw two handfuls of sand, there are never fewer grains in a place because of the second handful.

So here is a test. Something comes through two openings. Is it a stream of little balls, or a wave? Look at the wall behind. If there are places that get *less* when the second opening is opened, it is a wave.

Soon after 1800 Thomas Young did this with light, and saw stripes. Light plus light can give darkness. That is how we know that light is a wave.

And then, a hundred years later, somebody did the same with tiny pieces of matter.`,
      words: [['interference', 'Waves adding up where they meet, to more or to less.'], ['phase', 'Where in its swing a wave is: at the crest, at zero, in the trough.']],
      num: { eq: x`d\,\sin\theta=n\,\lambda`, say: x`$d$ is the distance between the two slits, $\lambda$ the wavelength and $\theta$ the angle at which bright stripe number $n$ appears.`, work: x`Red light of 650 nanometres falls on two slits 0.1 millimetres apart. On a wall 2 metres behind, the stripes are $650\times10^{-9}\cdot2/0.0001$ = {mm:2} millimetres apart (here in metres: {m:2}).`, v: () => ({ mm: 13, m: 0.013 }) },
      maths: x`Write the waves from the two slits as arrows, $A e^{i\varphi_1}$ and $A e^{i\varphi_2}$. The brightness is the square of the length of the sum:

$$I=|Ae^{i\varphi_1}+Ae^{i\varphi_2}|^2=2A^2\,(1+\cos\Delta\varphi)$$

It goes from $0$ to $4A^2$, four times that of one slit, and is $2A^2$ on average. No energy is lost, it is only distributed differently. The difference of phase comes from the difference of the ways: $\Delta\varphi=2\pi\,d\sin\theta/\lambda$.

With many slits the arrows form a polygon, and the bright directions become very sharp. That is a grating, with which one takes light apart into colours. With a single slit of width $w$, thought of as very many sources side by side, one gets $I\sim(\sin\beta/\beta)^2$ with $\beta=\pi w\sin\theta/\lambda$. The narrower the slit, the wider the wave spreads behind it. Keep this in mind: it is the uncertainty relation in disguise.`,
      how: 'Everyone can see it: in the colours of soap bubbles, on the back of a CD, in noise-cancelling headphones that add a second sound to the first.', limits: 'Interference needs waves that keep in step. Two lamps show no stripes, because their phases jump too quickly.',
      ask: { q: 'Two equally loud loudspeakers play the same pure note, and at your ear the two cancel: you hear nothing. What happens if you switch one of them off?', a: ['It stays silent', 'You hear the other one', 'It becomes even quieter'], right: 1, why: 'Only the sum was zero. Take one wave away, and the other is heard.' }, src: [S.phys3, S.feynman] },

    { id: 'heat', title: 'Heat is motion', line: 'Warm means: the atoms jostle. That is all.', needs: ['energy'], film: 'what-is-pressure', stand: 'tested',
      see: x`What is the difference between a hot and a cold spoon? You can see nothing. But if you could see the atoms, the matter would be clear: in the hot spoon they tremble more wildly.

Heat is not a stuff that flows into things. It is the disordered motion of the atoms, and temperature tells how much energy each of them has on average. In the air around you the molecules fly at some 500 metres per second. They hit every square centimetre of your skin more often in a second than there are grains of sand on Earth, and what you feel of it is a steady push: pressure.

There is a coldest point, minus 273.15 degrees, at which the atoms have given away all the motion they can. A hottest point is not known.

That matter is made of atoms was doubted until about 1905. Then Einstein explained why grains of dust in water dance about: they are pushed by molecules, now more from the left, now more from the right. From the dance one could count the atoms. Then nobody doubted any more.`,
      words: [['temperature', 'How much energy of motion each atom has on average.'], ['absolute zero', 'The lowest temperature: 0 kelvin, or −273.15 °C.'], ['molecule', 'Atoms joined together, such as the two of hydrogen and one of oxygen in water.']],
      num: { eq: x`\tfrac12 m\,\overline{v^2}=\tfrac32\,k T`, say: x`On the left the average energy of motion of a molecule, on the right the temperature $T$ in kelvin times Boltzmann’s constant $k=1.38\times10^{-23}$ joules per kelvin.`, work: x`A nitrogen molecule weighs $4.65\times10^{-26}$ kilograms. At 20 °C, that is 293 kelvin, it typically flies at $\sqrt{3kT/m}$ = {v:3} metres per second. In a litre of air there are {n:2} molecules.`, v: () => ({ v: Math.sqrt((3 * KB * 293) / 4.65e-26), n: 101325e-3 / (KB * 293) }) },
      maths: x`Molecules in a box with side $\ell$: one that flies with $v_x$ hits the wall every $2\ell/v_x$ and gives it the momentum $2mv_x$. Added up over all $N$:

$$pV=\tfrac13Nm\overline{v^2}=NkT$$

The gas law follows from Newton’s mechanics alone.

The speeds are not equal. Collisions spread them out, and in balance they follow **Maxwell’s** distribution, $f(v)\sim v^2e^{-mv^2/2kT}$. Behind it stands the most important formula of statistical physics, **Boltzmann’s factor**: a state with the energy $E$ is occupied with a chance proportional to

$$e^{-E/kT}$$

It explains why air gets thinner upwards ($E=mgh$), why reactions run faster in warmth, and why water has steam above it well below boiling. Every way of storing energy that enters as a square has $\tfrac12kT$ on average. Where this rule fails, quantum theory begins.`,
      how: 'Jean Perrin counted atoms from the dance of small grains in 1908. Today microscopes show single atoms.', limits: 'The simple gas law ignores the size of the molecules and the forces between them. It fails near condensation. At very low temperatures quantum rules take over.',
      ask: { q: 'Two gases have the same temperature, one with light molecules and one with heavy ones. Which molecules are faster?', a: ['The light ones', 'The heavy ones', 'All equally fast'], right: 0, why: 'Same temperature means the same energy each. The lighter one must be faster. That is why hydrogen gas escapes from our air, while oxygen stays.' }, src: [S.phys2, S.perrin, S.joule] },

    { id: 'entropy', title: 'Why time has a direction', line: 'Nothing forbids the broken cup to mend itself. It is only absurdly unlikely.', needs: ['heat'], film: 'past-looks-different', stand: 'tested',
      see: x`Film two billiard balls that collide and run the film backwards. Nobody will notice. Film a falling cup, and everybody will. And yet a cup is made of atoms that all follow rules which look the same in both directions. Where does the difference come from?

From counting. There are few ways to be a whole cup, compared with the countless ways to be a heap of shards. Shuffle a sorted pack of cards, and it becomes a mess. That does not happen because there is a force towards disorder. There are simply far more messes than orders.

The number of ways in which the atoms can produce what we see is called entropy (more exactly, its logarithm). In everything that happens by itself, the total grows. Heat flows from hot to cold, milk spreads in coffee, buildings fall down. Not because the opposite is forbidden, but because it is less likely than winning the lottery every week for a lifetime.

This is the only great law of physics that knows a difference between yesterday and tomorrow. It means that the universe must have started in a very special, very orderly state. Why it did is one of the deepest open questions.`,
      words: [['entropy', 'A measure of how many arrangements of the atoms look the same to us.']],
      num: { eq: x`S = k\,\ln W`, say: x`$S$ is the entropy, $W$ the number of ways in which the atoms can be arranged without our noticing a difference, $k$ Boltzmann’s constant. It is carved on Boltzmann’s gravestone.`, work: x`How likely is it that 100 molecules all happen to be in the left half of a box? One in $2^{100}$, that is one in {w:2}. If they were shuffled anew a million million times a second, one would wait {y:2} years. A real room has not a hundred molecules but some $10^{27}$.`, v: () => ({ w: 2 ** 100, y: 2 ** 100 / 1e12 / 3.156e7 }) },
      maths: x`If a body at the temperature $T$ takes up the heat $dQ$ slowly, its entropy grows by $dS=dQ/T$. Let $Q$ flow from $T_h$ to $T_c$. Then

$$\Delta S=\frac{Q}{T_c}-\frac{Q}{T_h}>0\quad\text{for }T_h>T_c$$

This limits every engine. Of the heat $Q_h$ at most the share $1-T_c/T_h$ can become work (**Carnot** 1824), because the rest is needed to carry the entropy away.

With $W$ as the count of microscopic states, temperature itself gets a meaning: $\dfrac1T=\dfrac{\partial S}{\partial E}$. It says how much new freedom a portion of energy brings. Energy flows to where it creates more.

How can equations that do not know past and future lead to such a law? Boltzmann assumed that particles are not yet correlated *before* they collide. This is where the arrow comes in. In the end it rests on the special beginning, the *past hypothesis*. Forgetting information costs something, too: at least $kT\ln2$ for each bit erased (Landauer).`,
      how: 'No perpetual motion machine has ever worked. In tiny systems with few particles, short breaches of the rule have been measured, as often as the theory says.', limits: 'The law is a statement about chances. For large things the chance of a breach is so small that nobody will ever see one.',
      ask: { q: 'A refrigerator makes things colder and more orderly. Does it break the law of entropy?', a: ['Yes, that is why it needs electricity', 'No: at its back it gives off more disorder as heat than it removes inside', 'No, because entropy does not apply to machines'], right: 1, why: 'Only the total must grow. The kitchen receives more heat than the inside loses. Living things do the same.' }, src: [S.boltzmann, S.phys2, S.feynman] },

    { id: 'together', title: 'More is different', line: 'Many simple things together can do what none of them can do alone.', needs: ['entropy'], film: 'magnet-makes-up-its-mind', stand: 'tested',
      see: x`One water molecule is not wet. It is not liquid and cannot freeze. Only many together can. Iron atoms are tiny magnets, but a lump of iron becomes a magnet only when they agree on a direction. Cool the iron down, and at 770 degrees they suddenly begin to, although each one only looks at its neighbours. The colder it gets, the more of them agree.

Such sudden changes happen when two wishes are balanced. Warmth wants disorder, the neighbours want to agree. Above a certain temperature the one wins, below it the other. Right at the edge something wonderful happens: there are islands of all sizes, large and small, nested in each other, and the details of the material no longer matter. Certain magnets, water at 374 degrees under high pressure and certain mixtures of liquids follow the same numbers.

When the iron decides, something else happens as well. The rules prefer no direction. But the iron must choose one. The symmetry is still in the rules, but it is no longer in the thing. This idea, a broken symmetry, will return in a place where you would not expect it: in empty space.`,
      words: [['symmetry', 'Something can be changed, and the laws stay the same.'], ['phase transition', 'A sudden change of behaviour at a certain temperature, such as melting.'], ['broken symmetry', 'The rules prefer no direction, but the thing has chosen one.']],
      num: { eq: x`T_c=\frac{2J}{k\,\ln(1+\sqrt2)}`, say: x`For the simplest model, tiny magnets on a flat grid that point up or down. $2J$ is the energy won when two neighbours agree instead of disagreeing, $T_c$ the temperature of the change.`, work: x`With $J/k$ as the unit of temperature, order sets in below $2/\ln(1+\sqrt2)$ = {T:4}. Each magnet has four neighbours, so a naive estimate would give 4. The estimate is too high by {p:2} per cent, because the magnets fluctuate.`, v: () => { const T = 2 / Math.log(1 + Math.SQRT2); return { T, p: (4 / T - 1) * 100 } } },
      maths: x`In the **Ising model** each place has $s_i=\pm1$, and $E=-J\sum_{\langle ij\rangle}s_is_j$. In balance the system minimises the free energy $F=E-TS$. At low $T$ the energy wins, at high $T$ the entropy.

Landau described such changes without knowing the atoms. Let $m$ be the average order. Symmetry allows only even powers:

$$F(m)=a\,(T-T_c)\,m^2+b\,m^4$$

Above $T_c$ this is a bowl with its lowest point at $m=0$. Below, the middle rises, and two new valleys appear at $m=\pm\sqrt{a(T_c-T)/2b}$. The state must choose one. If $m$ is not a number but an arrow in a plane, the valleys form a ring.

Near $T_c$ islands of size $\xi$ appear, and $\xi$ grows beyond all limits. Then only the dimension and the symmetry matter, not the material. Kenneth Wilson explained why, by looking at the system step by step from farther away (**renormalisation group**). The same tool is used today for quantum fields.`,
      how: 'Lars Onsager solved the flat model exactly in 1944. The common numbers of very different materials at the change have been measured to several digits.', limits: 'How complicated things such as life arise from simple rules is understood only in parts.',
      ask: { q: 'Why does a piece of iron lose its magnetism when it is heated red-hot?', a: ['The atoms lose their magnetism', 'The heat motion shakes the tiny magnets out of step', 'The iron melts'], right: 1, why: 'Each atom stays a magnet. Above 770 °C they just no longer agree on a direction.' }, src: [S.phys2, S.feynman] },
  ],
} satisfies Part
