import { C, HBAR, ME, QE } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export default {
  id: 'deepest', title: 'The deepest level we know', line: 'Why there are laws at all, what particles really are, and where forces and mass come from.',
  chapters: [
    { id: 'action', title: 'Nature picks a path', line: 'All of mechanics in one sentence: of all possible paths, nature takes the one where a certain number hardly changes.', needs: ['energy', 'curvature'], film: 'nature-picks-a-path', stand: 'tested',
      see: x`Newton’s rule goes step by step: a force now, a small change now, then the next step. There is quite another way to say the same thing, and it reaches much deeper.

Throw a ball from here to there, in exactly one second. Imagine all the ways it could take: flat, high, with loops. For each way, work out one number. Take at each moment the energy of motion, subtract the energy of height, and add it all up along the way. This number is called the action.

The way the ball really takes is the one with the smallest action (more exactly: the one where small changes to the path make no difference to it). That is all. All of mechanics is in it.

It sounds as if the ball knew the goal beforehand and tried out the ways. How could it know? In classical physics that remains a riddle. Quantum theory will solve it, in two chapters.

What makes this idea so powerful: it works for everything. Light, planets, electric fields, curved spacetime, the inside of an atom. Everywhere there is one short formula for the action, and the whole theory follows from it. When physicists look for the law of the world today, they look for its action.`,
      words: [['action', 'A number for each possible path: energy of motion minus energy of place, added up over time.']],
      num: { eq: x`S=\int\Big(\tfrac12mv^2-mgh\Big)\,dt`, say: x`$S$ is the action of a path. Its unit is energy times time, the same as that of Planck’s constant. This is no accident.`, work: x`A ball of 0.1 kilograms goes 5 metres in one second. On the true path, an arc 1.23 metres high, the action is {t:3} joule seconds. On the straight line along the ground it is {l:3}, more by {d:2}. In units of $\hbar$ this difference is {h:1}: a huge number.`, v: () => { const m = 0.1, g = 9.81, l = (m * 25) / 2, t = l - (m * g * g) / 24; return { t, l, d: l - t, h: (l - t) / HBAR } } },
      maths: x`Let $L(x,\dot x)=T-V$ be the *Lagrangian*. Change the path a little, $x\to x+\varepsilon\eta(t)$, with fixed ends. From $\delta S=0$ and integration by parts comes the **Euler–Lagrange equation**

$$\frac{d}{dt}\frac{\partial L}{\partial\dot x}=\frac{\partial L}{\partial x}$$

For $L=\tfrac12m\dot x^2-V$ this is $m\ddot x=-V'$. The advantage: $L$ is a single number, not an arrow, and one may use any coordinates.

For a free relativistic body $S=-mc^2\int d\tau$. The path of least action is the one of greatest proper time: the straight line of the twin who stays at home. For fields one integrates a density over space and time, for example for light $\mathcal L=\tfrac12\varepsilon_0(E^2-c^2B^2)$, and for gravity simply the curvature, $\mathcal L\propto R\sqrt{-g}$. From this follow Maxwell’s and Einstein’s equations.

With $p=\partial L/\partial\dot x$ and $H=p\dot x-L$ one gets **Hamilton’s** form, $\dot x=\partial H/\partial p$, $\dot p=-\partial H/\partial x$, which led to quantum mechanics.`,
      how: 'It is the same statement as Newton’s law, so every test of the one is a test of the other. The path of light through lenses follows the same principle: Fermat found it in 1662.', limits: 'With friction the principle does not work directly, because then energy is passed on to countless atoms that are not in the formula.',
      ask: { q: 'What is special about the path that nature takes?', a: ['It is the shortest', 'Small changes to it leave the action unchanged', 'It takes the least time'], right: 1, why: 'For light it is often also the quickest, but in general it is the action that counts. Usually it is smallest there, but not always.' }, src: [S.feynman, S.paths] },

    { id: 'symmetry', title: 'Why anything is conserved', line: 'Energy is conserved because the laws are the same today as yesterday. Behind every conserved thing stands a symmetry.', needs: ['action', 'turning'], film: 'round-dish', stand: 'tested',
      see: x`At the beginning of this path three things turned up that nature never touches: energy, momentum and turning. Why just these? For a long time they were simply facts.

In 1918 the mathematician Emmy Noether found the reason. As a woman she had for years not been allowed to hold lectures under her own name in Göttingen. Her theorem is one of the most beautiful things in all of science:

**Whenever the laws do not change under some shift, something is conserved.**

The laws are the same here and over there. Therefore momentum is conserved. The laws are the same in every direction. Therefore turning is conserved. The laws are the same today and tomorrow. Therefore energy is conserved.

You can watch it in the film. In a round dish the ball keeps its turning, because all directions are alike. Dent the dish, and the turning is lost.

Since then physicists have looked for laws in a new way. They no longer ask first: which forces are there? They ask: which symmetries does the world have? The forces, as you will see, then come almost by themselves.`,
      words: [['Noether’s theorem', 'Every continuous symmetry of the laws comes with something that is conserved.']],
      num: { eq: x`\text{same in time}\Rightarrow E,\quad \text{same in space}\Rightarrow p,\quad\text{same in all directions}\Rightarrow L`, say: x`Shift, slide or turn an experiment. If the result does not change, a quantity is conserved for each of these.`, work: x`A test for the dish: a ball at 0.5 metres with 1.2 metres per second across has $L/m$ = {a:2}. If it later comes to 0.2 metres in a *round* dish, its speed across must be $0.6/0.2$ = {b:1} metres per second. In a dented dish nobody can say that beforehand.`, v: () => ({ a: 0.6, b: 3 }) },
      maths: x`Let $L(x,\dot x)$ not change under $x\to x+\varepsilon\,\delta x$. Then on a true path

$$0=\delta L=\frac{\partial L}{\partial x}\delta x+\frac{\partial L}{\partial\dot x}\delta\dot x=\frac{d}{dt}\Big(\frac{\partial L}{\partial\dot x}\,\delta x\Big)$$

where the Euler–Lagrange equation was used in the last step. So $Q=p\,\delta x$ is constant. For a shift $\delta x=1$ this is $p$; for a rotation $\delta\mathbf x=\mathbf n\times\mathbf x$ it is $\mathbf n\cdot\mathbf L$ (here $\mathbf L=\mathbf x\times\mathbf p$ is the turning, not the Lagrangian). If $L$ does not contain time explicitly, $H=p\dot x-L$ is constant: the energy.

In quantum theory it is even shorter. If the operator $\hat Q$ creates the symmetry, $U=e^{-i\varepsilon\hat Q/\hbar}$, and $H$ does not change under it, then $[H,\hat Q]=0$ and hence $d\langle Q\rangle/dt=0$. Momentum *is* the generator of shifts, energy the generator of time.

For fields one gets a density and a current, $\partial_\mu j^\mu=0$. What flows out of a region is missing inside: conservation is local.

The universe as a whole expands and is thus *not* the same at all times. That is why its energy is not conserved, or cannot even be defined.`,
      how: 'The masses, charges and spins of all particles are, from this point of view, labels of symmetries. Every search for a breach of energy, momentum or charge has failed so far.', limits: 'The theorem holds for smooth changes. Mirror images and the reversal of time are of another kind, and the weak force does break them.',
      ask: { q: 'Energy is conserved because …', a: ['… someone laid it down', '… the laws of nature do not change with time', '… nothing can be lost'], right: 1, why: 'If gravity were weaker on Mondays, one could lift water on Mondays and let it run down on Tuesdays, and would have energy from nothing.' }, src: [S.noether, S.feynman] },

    { id: 'paths', title: 'Every way at once', line: 'To predict a particle, one must count all ways. Nearly all of them cancel. What remains is the path we see.', needs: ['symmetry', 'phase'], film: 'every-path-at-once', stand: 'tested',
      see: x`How does the ball know which way has the smallest action? Richard Feynman had the answer in 1948, and it is dizzying: it does not know. One must count *all* ways.

Remember the two slits. The electron went both ways, and the waves were added. Now cut a third slit, a fourth, a hundred. Put up a second wall with slits, and a third. In the end there are nothing but holes, that is: empty space. So even in empty space the electron takes every way there is, straight, crooked, by way of the Moon.

Each way gets a small arrow, all equally long. Its direction turns with the action of that way. Then put all the arrows together.

Far from the best way, the action changes quickly from one way to the next. The arrows point everywhere and cancel. Near the best way it hardly changes, and there the arrows point the same way and add up. So the ball flies where the action is smallest, *because everything else cancels itself*.

For a ball this works so sharply that we see one line. For an electron there is room around it. That is one great difference between their world and ours. The other you know already: large things are always being watched.`,
      words: [['path integral', 'Adding up an arrow for every possible way.']],
      num: { eq: x`K=\sum_{\text{all paths}}e^{\,iS/\hbar}`, say: x`$S$ is the action of a path, $e^{iS/\hbar}$ an arrow of length 1 whose angle is $S/\hbar$. The square of the sum $K$ gives the chance.`, work: x`A detour with an extra action of $\pi\hbar$ has its arrow turned by half a circle: it cancels. For an electron at 1 per cent of the speed of light, over 1 centimetre, that already happens with a bulge of {e:1} metres. For a dust grain of a millionth of a gram at 1 millimetre a second it is {d:1} metres.`, v: () => { const bulge = (m: number, v: number, L: number) => { const t = L / v; return Math.sqrt((Math.PI * HBAR * t) / (2 * m)) }; return { e: bulge(ME, 0.01 * C, 0.01), d: bulge(1e-9, 1e-3, 0.01) } } },
      maths: x`Divide the time into $N$ steps of length $\epsilon$ and insert a complete set of places at each:

$$K(b,a)=\lim_{N\to\infty}\Big(\frac{m}{2\pi i\hbar\epsilon}\Big)^{N/2}\!\int\!dx_1\cdots dx_{N-1}\,e^{\frac i\hbar S[x]}$$

For one short step this gives back Schrödinger’s equation, so both descriptions are equivalent.

For $S\gg\hbar$ the *stationary phase* counts: only paths with $\delta S=0$ remain, within about $\delta x\sim\sqrt{\hbar t/m}$. That is classical mechanics as a limit, and with it the riddle of the goal is solved.

A magnetic field adds $q\int\mathbf A\cdot d\mathbf x$ to the action. The arrows of two paths round a coil then differ by the angle $q\Phi/\hbar$, even if the field is zero all along both paths (**Aharonov–Bohm**).

If one replaces $t$ by $-i\tau$, the arrows become real weights $e^{-S/\hbar}$. Then it is the same sum as in statistical physics, $e^{-E/kT}$, with one dimension more. On this rests the calculation of the proton’s mass on computers. The typical paths, by the way, are infinitely jagged.`,
      how: 'The Aharonov–Bohm effect has been seen with electrons round tiny, fully shielded magnets. The predictions of particle physics can all be derived in this way.', limits: 'With the arrows, the sum over infinitely many ways is not strictly defined in general mathematically. The calculations work, but part of the proofs is missing. And whether the particle really takes all the ways, no experiment decides.',
      ask: { q: 'Why does a football not visibly take all ways?', a: ['It is not a quantum object', 'Its action is so large compared with Planck’s constant that nearly all ways cancel', 'Gravity forbids it'], right: 1, why: 'Even a tiny detour turns its arrow millions of times. Only one line is left.' }, src: [S.paths, S.ab, S.feynman] },

    { id: 'fields', title: 'Everything is field', line: 'There are no little balls. There is one electron field, and every electron is a swing of it.', needs: ['paths', 'emc2', 'condensates'], film: 'particle-is-a-ripple', stand: 'tested',
      see: x`Why are all electrons exactly alike? If a factory made them, there would be small differences. But an electron from the Sun and one from your fingertip agree in everything.

The answer: they are not separate things. There is *one* electron field. It fills all of space, like the sea. What we call an electron is a wave on it. Two waves on the same sea are made of the same water.

This is how light already worked: the electromagnetic field, and photons as its portions. It applies to everything. There is an electron field, and one for each of the other kinds of particle that you will soon meet. The world consists of some seventeen fields lying on top of each other everywhere, also between your fingers.

Every field can only swing in whole portions. One portion is one particle, two are two. If one field pushes another, a portion can be lost here and turn up there. In this way particles are born and vanish. So it is not surprising that in colliders new things fly out: energy goes into a field that was at rest until then.

Wave or particle? The old quarrel is over. It is a field, and it can only be excited in portions.`,
      words: [['quantum field', 'A field that fills all space and swings only in whole portions. The portions are the particles.'], ['excitation', 'A swing of a field: one portion, one particle.']],
      num: { eq: x`E=\sqrt{(pc)^2+(mc^2)^2}`, say: x`The energy of one portion of a field with the mass $m$ and the momentum $p$. The mass is the price of a portion even at rest.`, work: x`To excite the electron field once costs at least 0.511 megaelectronvolts. Because of the charge it must be done in pairs: {p:4} megaelectronvolts, so gamma rays with a wavelength below {l:3} picometres, and a nucleus nearby that takes up the recoil. The light of the Sun has a million times too little. That is why light does not turn into matter every day.`, v: () => { const e = (ME * C * C) / QE / 1e6; return { p: 2 * e, l: (6.62607015e-34 * C) / (2 * e * 1e6 * QE) / 1e-12 } } },
      maths: x`Take a field $\phi(\mathbf x,t)$ with the simplest action that fits relativity:

$$\mathcal L=\tfrac12\dot\phi^2-\tfrac{c^2}2(\nabla\phi)^2-\tfrac12\Big(\frac{mc^2}{\hbar}\Big)^2\phi^2$$

Its waves obey $\omega^2=c^2k^2+(mc^2/\hbar)^2$. Multiply by $\hbar^2$, and it is $E^2=p^2c^2+m^2c^4$. What Einstein found for bodies is the pitch of a field here.

Break $\phi$ down into its waves. Each $\mathbf k$ is an independent oscillator with the frequency $\omega_k$. And an oscillator has, as we know, the energies $\hbar\omega_k(n_k+\tfrac12)$. The number $n_k$ *is* the number of particles with the momentum $\hbar\mathbf k$. The operators $a_k^\dagger$ and $a_k$, which go up and down the ladder, create and destroy them, with $[a_k,a_{k'}^\dagger]=\delta_{kk'}$. That gives bosons. For fermions one needs $\{a,a^\dagger\}=1$, and hence $n=0$ or $1$.

Joining quantum theory and relativity *forces* antiparticles. Without them, effects could run ahead of causes. **Dirac’s** equation of 1928, $(i\hbar\gamma^\mu\partial_\mu-mc)\psi=0$, contained them, four years before the positron was found. It also gave the spin and the magnetism of the electron for free.`,
      how: 'In 1932 Carl Anderson saw a track in his cloud chamber that bent the wrong way: the positron. Today, medical scanners (PET) use its annihilation every day.', limits: 'Why there are just these fields and no others is something nobody knows.',
      ask: { q: 'Why are all electrons in the universe exactly alike?', a: ['They were all made at the same time', 'They are excitations of one and the same field', 'They influence each other'], right: 1, why: 'Just as two notes of the same pitch on the same string do not differ in their material.' }, src: [S.dirac, S.positron, S.pdg] },

    { id: 'vacuum', title: 'The restless void', line: 'Even where there is nothing, the fields tremble.', needs: ['fields', 'uncertainty'], film: 'empty-space-trembles', stand: 'tested',
      see: x`Pump out all the air. Shield all light. Cool everything down to the coldest point. What is left?

The fields are left. They cannot be switched off. And a field that rests exactly at zero does not exist, for the same reason that nothing can lie quite still: rest at a precise value would be both place and speed at once. So the fields tremble, everywhere, all the time. The void is the quietest state there is, but it is not silence.

One often reads that particles constantly pop up out of nothing and vanish again. That is a picture for a term in a calculation, not something that anybody has seen. The state of the void does not change at all. But if one measures the field, one finds a different value each time.

Its effects are real. It shifts the colours of hydrogen by a tiny amount. It makes excited atoms give off light. Two metal plates very close together are pushed towards each other.

And the smaller the region one looks at, the wilder it gets. If one adds up all of this trembling, the result is absurdly large. There something is not understood. We shall come back to it.`,
      words: [['vacuum', 'The state with the lowest energy: no particles, but trembling fields.']],
      num: { eq: x`\frac FA=\frac{\pi^2\hbar c}{240\,d^4}`, say: x`Two perfect mirrors at the distance $d$ attract each other with this pressure $F/A$ (the Casimir effect).`, work: x`At 1 micrometre the pressure is {a:2} newtons per square metre, as if one large raindrop were spread over a whole tabletop. At 100 nanometres it is 10,000 times as much, {b:2}, and at 10 nanometres {c:2}: more than the pressure of the air.`, v: () => { const P = (d: number) => (Math.PI ** 2 * HBAR * C) / (240 * d ** 4); return { a: P(1e-6), b: P(1e-7), c: P(1e-8) } } },
      maths: x`In the ground state $\langle\phi\rangle=0$, but averaged over a region of size $\ell$ (for $\ell\ll\hbar/mc$)

$$\langle\phi_\ell^2\rangle\sim\frac{\hbar}{c\,\ell^2}$$

The smaller, the wilder. Without a shortest length the energy $\sum_k\tfrac12\hbar\omega_k$ is infinite. In most calculations one can subtract it, as only differences count.

For the Casimir effect one compares the sum with and without plates. Between the plates only waves with $k_z=n\pi/d$ fit. The difference is finite: $E/A=-\pi^2\hbar c/720d^3$. The same force can also be calculated without any mention of the vacuum, as a force between the fluctuating charges in the plates (Lifshitz). So it does not prove that the energy of the void as such is real.

Charges are surrounded by such fluctuations, too, and look weaker from afar. Quantum electrodynamics takes this into account order by order in $\alpha\approx1/137$. For the magnetism of the electron one gets

$$\frac{g-2}2=\frac{\alpha}{2\pi}-0.328\Big(\frac\alpha\pi\Big)^2+\dots=0.001\,159\,652\,18\dots$$

in agreement with the measurement in all digits that can be compared.`,
      how: 'Willis Lamb measured the shift in hydrogen in 1947, Steve Lamoreaux the force between metal surfaces in 1997, to about 5 per cent.', limits: 'Whether and how the energy of the void acts on gravity is one of the greatest open questions.',
      ask: { q: 'What is the vacuum in quantum field theory?', a: ['Nothing at all', 'The state of lowest energy, in which the fields still fluctuate', 'A thin gas of particles'], right: 1, why: 'There is no particle in it. But the fields themselves are still there and have no fixed value.' }, src: [S.lamb, S.casimir, S.pdg] },

    { id: 'exchange', title: 'How a force gets across', line: 'A force is one field leaning on another. How far it reaches depends on the mass of its portions.', needs: ['vacuum', 'charge'], film: 'reach-of-a-force', stand: 'tested',
      see: x`How does one electron push another away? The first presses a dent into the electromagnetic field around it. The second feels the dent. In the language of portions one says: they exchange photons.

One often sees a picture for this: two people on ice throw a ball to each other and drift apart. It is a crutch. It does not explain attraction, and no ball really flies that one could catch. What is exchanged are not real particles but a disturbance of the field. Still, the bookkeeping with small drawings, invented by Feynman, works splendidly.

What does the reach depend on? On the mass of the field’s portions. The photon has none. So its field dies off only slowly, and light and magnetism reach across the universe. If the portions are heavy, the field falls away quickly, like a sound in cotton wool. The weak force has portions as heavy as an atom of strontium. It ends far inside a proton.

In 1935 Hideki Yukawa turned this round: the force in the atomic nucleus reaches about as far as a proton or neutron is wide. So there must be a particle of about 200 electron masses! Twelve years later it was found.`,
      words: [['exchange particle', 'The portion of the field that carries a force, such as the photon.'], ['weak force', 'The force that can turn one kind of particle into another. It is weak because its carriers are heavy.']],
      num: { eq: x`V(r)\propto\frac{e^{-r/\lambda}}{r},\qquad\lambda=\frac{\hbar}{m c}`, say: x`$m$ is the mass of the exchange particle, $\lambda$ the reach of the force.`, work: x`The pion with 140 megaelectronvolts gives $\lambda=197/140$ = {p:2} femtometres, about the distance of the nucleons in a nucleus. The W with 80,400 megaelectronvolts gives {w:2} femtometres, {r:2} times smaller than a proton is wide (1.7 femtometres). The photon with mass 0: no limit.`, v: () => ({ p: 197.327 / 139.57, w: 197.327 / 80369, r: 1.68 / (197.327 / 80369) }) },
      maths: x`A source at rest in a massive field obeys

$$\Big(\nabla^2-\frac1{\lambda^2}\Big)\phi=-g\,\delta^3(\mathbf r)\ \Rightarrow\ \phi=\frac{g}{4\pi r}\,e^{-r/\lambda}$$

With $m=0$ this is Coulomb’s law. In momentum space the exchange stands for the factor $1/(q^2+m^2c^2)$. For small momentum transfer $q\ll mc$ it is constant, and the force acts as if at one point, with the strength $G_F/\sqrt2=g^2/8M_W^2$ (in units with $\hbar=c=1$). So the weak force is weak only because $M_W$ is large. Its $g$ is about twice as large as the electric charge.

The sign depends on the spin of the carrier. Spin 1 (photon): like charges repel. Spin 0 and spin 2: they attract. Gravity attracts everything, so if there are gravitons, they have spin 2.

**Feynman diagrams** are abbreviations for terms in a power series: each vertex a factor $g$, each inner line a propagator. The inner lines are not particles on their way, but parts of a sum in which every momentum occurs, even those that no real particle could have.`,
      how: 'The pion was discovered in 1947 in cosmic rays. The W and the Z were found at CERN in 1983, with the masses that had been predicted.', limits: 'The force between nucleons is not fundamental but a remnant of the strong force between quarks. Yukawa’s picture describes only its outer part.',
      ask: { q: 'Why do we notice nothing of the weak force in everyday life?', a: ['It acts only in stars', 'Its carriers are so heavy that it reaches only a tiny part of a proton’s width', 'It is cancelled by gravity'], right: 1, why: 'At high energies, where the mass no longer matters, it is about as strong as electricity.' }, src: [S.yukawa, S.pion, S.pdg] },

    { id: 'gauge', title: 'Freedom creates forces', line: 'Demand that nobody can prescribe a common zero for the phase. Then there must be light.', needs: ['exchange', 'phase', 'symmetry'], film: 'free-to-turn', stand: 'tested',
      see: x`This is perhaps the deepest thought on the whole path. Take your time.

Every electron wave has a phase, a hidden hand. Where it points alone means nothing. If one turned *all* hands in the universe by the same angle, nobody could notice.

But why should somebody on Mars turn his hand just as I do? Let everyone be free to choose the zero for their own place. Then something goes wrong: if neighbouring hands are turned differently, it looks as if the wave were changing, though it is only the way of counting.

To compare hands in two places, one needs a translator who says: his zero is turned by this much against yours. There must be such a translator between all neighbouring places. In other words: a *field*.

Now look for the simplest law that this field can obey and that fits relativity. The answer is Maxwell’s equations. It is the electromagnetic field! It is there *because* the phase may be chosen freely. Light is the price of this freedom.

The film shows it. Many tensions between the hands are only a matter of counting. But round a loop something can remain that nobody can turn away. That is the real field.

The weak force, and the strong force that holds the nucleus together, come about in the same way, only with several hands at once.`,
      words: [['gauge symmetry', 'The freedom to choose the zero of the phase anew in every place.'], ['gauge field', 'The field that compares phases in neighbouring places. It is what carries a force.']],
      num: { eq: x`\text{twist round a loop}=\frac{q}{\hbar}\,\Phi`, say: x`$\Phi$ is the magnetic flux through the loop. The phase of a particle with the charge $q$ is turned by this angle after one round, whatever zeros one chooses.`, work: x`A full turn needs $\Phi=h/q$. For electrons that is {a:3} tesla square metres. In the Earth’s field ($5\times10^{-5}$ tesla) a loop with an area of {b:2} square micrometres is enough. In a superconductor pairs run, so half is enough.`, v: () => { const f = 6.62607015e-34 / QE; return { a: f, b: (f / 5e-5) * 1e12 } } },
      maths: x`The action of a charged field, $|\partial_\mu\psi|^2$, does not change under $\psi\to e^{i\alpha}\psi$ with constant $\alpha$. This symmetry gives the conservation of charge (Noether). If $\alpha(x)$ depends on the place, an extra term $i(\partial_\mu\alpha)\psi$ appears. One saves the symmetry with a new derivative

$$D_\mu=\partial_\mu+\frac{iq}\hbar A_\mu,\qquad A_\mu\to A_\mu-\frac\hbar q\,\partial_\mu\alpha$$

$A_\mu$ tells how to compare phases in neighbouring places; geometrically it is a *connection*. Round a small loop $F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu$ remains, which does not depend on the choice: the curvature, with $\mathbf E$ and $\mathbf B$ as its parts. The simplest action with the right symmetry is

$$\mathcal L=-\tfrac1{4\mu_0}F_{\mu\nu}F^{\mu\nu}$$

and that is Maxwell’s theory. A mass term $m^2A_\mu A^\mu$ is not allowed. That is why the photon has none.

**Yang and Mills** 1954: let $\psi$ have several components that may be mixed freely in every place by matrices of a group. Then $A_\mu$ is a matrix, too, and $F$ contains in addition $[A_\mu,A_\nu]$: the field carries its own charge and acts on itself. The group $SU(3)$ gives the strong force with 8 gluons, $SU(2)\times U(1)$ the weak and electric ones. General relativity can be read in the same way: there, everyone is free to choose their frame.`,
      how: 'Aharonov and Bohm predicted that electrons react to a magnetic field that they never touch, only encircle. It was measured with ever better shielding until 1986.', limits: 'The principle explains the form of the forces, not their strength, and not why it is just these three groups.',
      ask: { q: 'Where does the electromagnetic field come from, seen in this way?', a: ['From the Big Bang', 'It is needed so that the phase can be chosen freely in every place', 'From the mass of the electron'], right: 1, why: 'Without the field, only one common choice for the whole universe would be allowed.' }, src: [S.yangmills, S.ab, S.pdg] },

    { id: 'quarks', title: 'Inside the proton', line: 'The weight of your body is almost entirely the energy of trapped quarks and gluons.', needs: ['gauge', 'emc2'], film: 'weight-of-a-proton', stand: 'tested',
      see: x`An atom consists of a nucleus and a cloud, the nucleus of protons and neutrons, and each of these of three quarks. Now put the three quarks on a scale. Together they weigh one per cent of the proton. Where is the rest?

The strong force between quarks is of its own kind. If they are close together, they hardly notice each other. Magnets pull less when they are farther apart. This force does not. It stays as strong as the weight of a loaded lorry. The gluons that carry it have no mass, but they pull on each other and draw the field together into a thread, like a rubber band. So the force stays inside the proton. If one pulls on, it tears, and at the tear new quarks appear. That is why nobody has ever seen a single quark.

So the quarks are trapped. And what is trapped trembles: the narrower, the wilder. In a proton this motion is almost as fast as light. Its energy and that of the field, divided by $c^2$: that is the mass of the proton.

So when you stand on a scale, it does not show you how much *stuff* you are made of. Almost all of it is energy, motion and field in tiny cages. E = mc², read backwards.`,
      words: [['quark', 'The building block of protons and neutrons. It never appears alone.'], ['gluon', 'The portion of the field that holds quarks together.'], ['confinement', 'Quarks can never be pulled out singly.']],
      num: { eq: x`m=\frac{E}{c^2}`, say: x`$E$ is all the energy in the proton: the rest energies of the quarks, their motion and the gluon field.`, work: x`Two up quarks with 2.2 megaelectronvolts each and a down quark with 4.7 make {q:2}. The proton has 938.3. So the quarks account for {p:2} per cent. Of a person of 70 kilograms, that is less than one kilogram, including the electrons.`, v: () => ({ q: 9.1, p: 910 / 938.272 }) },
      maths: x`Quantum chromodynamics is the gauge theory of $SU(3)$: quarks come in three *colours*, and eight gluon fields translate between them.

$$\mathcal L=-\tfrac14F^a_{\mu\nu}F^{a\,\mu\nu}+\sum_q\bar q\,(i\gamma^\mu D_\mu-m_q)\,q$$

Because the gluons themselves carry colour, the surroundings of a charge act the other way round than in electrodynamics. The strength *decreases* at small distances (**asymptotic freedom**, Gross, Wilczek and Politzer 1973):

$$\alpha_s(Q)\approx\frac{2\pi}{\big(11-\tfrac23n_f\big)\ln(Q/\Lambda)}$$

with $n_f$ as the number of kinds of quark. A scale $\Lambda\approx200\text{–}300$ MeV appears, although there is none in the equation if the quark masses are left out: *dimensional transmutation*. The mass of the proton is a number times $\Lambda$. It would remain nearly the same if the light quarks had no mass at all.

That the potential between heavy quarks grows as $V(r)\approx-\tfrac43\hbar c\,\alpha_s/r+\sigma r$ with $\sigma\approx0.9$ GeV/fm is found by calculations on a lattice of points. A strict proof is missing; the Clay Institute has put up a million dollars for a closely related question.`,
      how: 'Electrons shot into protons in 1968 bounced off something small and hard inside. In 2008 the masses of the light particles were calculated from the theory to within a few per cent.', limits: 'How spin and mass are distributed exactly inside the proton is still being measured.',
      ask: { q: 'Where does most of the mass of your body come from?', a: ['From the Higgs field', 'From the energy of the trapped quarks and gluons', 'From the electrons'], right: 1, why: 'The Higgs field gives the quarks and electrons their small own masses. That is about one per cent.' }, src: [S.bmw, S.gross, S.pdg] },

    { id: 'weak', title: 'The force that changes things', line: 'It can turn one kind of particle into another, it knows left from right, and without it the Sun would not shine.', needs: ['quarks'], film: 'what-may-happen', stand: 'tested',
      see: x`Three forces push and pull. The fourth does something else: it transforms. A neutron becomes a proton, a down quark an up quark. In the process an electron flies off, and something else, something almost unnoticeable.

This something was a desperate invention. In radioactive decay some energy was always missing. In 1930 Wolfgang Pauli proposed that an invisible particle carried it off. He is said to have remarked that he had done something terrible: he had postulated a particle that cannot be detected. Twenty-six years later it was detected, beside a nuclear reactor. It is the neutrino.

Neutrinos hardly touch anything. Every second, some 60 thousand million from the Sun pass through each square centimetre of your skin, by day from above and by night from below, through the Earth.

And the weak force is the only one that can tell left from right. In 1957 Chien-Shiung Wu showed that a decaying nucleus prefers one direction, which in a mirror would be the other one. Hardly anybody had expected it. Only the year before, Tsung-Dao Lee and Chen-Ning Yang had noticed that nobody had ever checked. The mirror image of our world is a world that does not exist.

Without this force the Sun would not burn, since at its first step a proton must turn into a neutron.`,
      words: [['neutrino', 'A very light particle without charge that hardly touches anything.'], ['beta decay', 'A neutron becomes a proton, and an electron and an antineutrino fly off.']],
      num: { eq: x`n\to p+e^-+\bar\nu_e`, say: x`A neutron becomes a proton, an electron and an antineutrino. All sums must come out: energy, charge, number of quarks, number of leptons.`, work: x`Energy: 939.565 − 938.272 − 0.511 = {q:3} megaelectronvolts are left for motion. Charge: $0=1-1+0$. Leptons: $0=0+1-1$. A free neutron lives 880 seconds on average, so after ten minutes {s:2} of them are still there.`, v: () => ({ q: 939.565 - 938.272 - 0.511, s: Math.exp(-600 / 880) }) },
      maths: x`The weak force is a gauge theory, too. Its charged part acts only on *left-handed* particles (spin against the direction of motion, for particles without mass). They come in pairs, $\binom{\nu_e}{e}_L$ and $\binom ud_L$, that are mixed by $SU(2)$. This is the greatest possible breach of mirror symmetry.

The quarks that take part are not exactly those with a definite mass, but mixtures. The matrix between them (Cabibbo, Kobayashi, Maskawa) has, with three families, a phase that cannot be removed. With it, matter and antimatter behave slightly differently. This was the reason to predict the third family.

Neutrinos are mixtures as well. One born as an electron neutrino is a superposition of three masses whose phases run at different speeds:

$$P(\nu_e\to\nu_\mu)=\sin^2 2\theta\,\sin^2\!\Big(\frac{\Delta m^2c^3L}{4\hbar E}\Big)$$

(for two kinds). On the way they change their nature. This was seen in 1998 and 2001 and proves that neutrinos have mass, below about 0.5 eV/$c^2$ according to direct measurements. In the original Standard Model they have none.

Do protons decay? Many theories expect it. Tanks with 50,000 tonnes of water have seen nothing: on average a proton lives longer than $10^{34}$ years, at least for the kinds of decay that are easiest to see.`,
      how: 'Neutrinos: seen since 1956, from the Sun since the late 1960s, and in 1987 from an exploding star. The breaking of mirror symmetry is found in every beta decay.', limits: 'How heavy neutrinos are, and whether they are their own antiparticles, is unknown.',
      ask: { q: 'Why did Pauli invent the neutrino?', a: ['He had seen a track', 'Energy was missing in beta decay', 'He needed it for the Sun'], right: 1, why: 'Rather an invisible particle than a breach of the conservation of energy. He was right.' }, src: [S.reines, S.wu, S.superk, S.pdg] },

    { id: 'higgs', title: 'Why the smallest things have mass', line: 'One field is not zero in empty space. What feels it becomes heavy.', needs: ['weak', 'together', 'condensates'], film: 'why-mass', stand: 'tested',
      see: x`There was a hole in the theory. The idea of the free phase forbids the carriers of forces to have mass. For light this is right. But the carriers of the weak force are as heavy as whole atoms.

The rescue came from cold metals. Remember: in a superconductor the electron pairs form a common sea, and in this sea the photon behaves as if it were heavy. What if all of space is such a sea?

In 1964 several people had this idea, among them Peter Higgs, François Englert and Robert Brout. There is a field that is *not zero* in its lowest state. It is as with the magnet that had to choose a direction. The rules are symmetric, but the state is not. In the very hot early universe the field was zero, and no electron, quark, W or Z had mass. Then it cooled down, and the field rolled into its valley.

Since then everything lives in it. What does not feel the field, like light, runs at the highest speed. What feels it becomes heavy: the W and the Z, the electron, the quarks. It is not like honey that slows things down, for steady motion is not hindered. Rather, resting itself now costs energy. (Most of your own mass has another origin, as you know: the trapped quarks and gluons.)

If such a field exists, one must be able to make it swing. In 2012 this swing was found: the Higgs particle.`,
      words: [['Higgs field', 'A field that has a value everywhere, even in empty space. It gives elementary particles such as the electron their mass.'], ['Higgs particle', 'One portion of a swing of this field.']],
      num: { eq: x`m=\frac{y\,v}{\sqrt2}`, say: x`$v=246$ gigaelectronvolts is the value of the Higgs field in empty space, $y$ says how strongly a particle feels it.`, work: x`For the top quark (172.6) $y$ = {t:2}: it feels the field almost with strength one. For the electron (0.000511) it is {e:2}. Why the two differ by a factor of {r:2}, nobody knows. The theory only takes note of it.`, v: () => { const y = (m: number) => (m * Math.SQRT2) / 246.22; return { t: y(172.57), e: y(0.000511), r: 172.57 / 0.000511 } } },
      maths: x`Let $\Phi$ be a complex pair of fields with

$$V(\Phi)=-\mu^2|\Phi|^2+\lambda|\Phi|^4$$

The lowest point is not at zero but at $|\Phi|=v/\sqrt2$, $v=\mu/\sqrt\lambda=246$ GeV. Four real components: three run along the valley, one up the wall. For a global symmetry the three would be particles without mass (*Goldstone*). With a gauge field they are swallowed: they become the third direction of swing of the $W^+$, $W^-$ and $Z$, which light does not have and does not need. From $|D_\mu\Phi|^2$ comes

$$M_W=\tfrac12gv,\qquad M_Z=\tfrac12\sqrt{g^2+g'^2}\,v,\qquad \frac{M_W}{M_Z}=\cos\theta_W$$

One combination remains without mass: the photon. The fourth component is the Higgs particle with $m_H=\sqrt{2\lambda}\,v=125$ GeV.

For fermions, a mass would mix left and right, which $SU(2)$ forbids. The coupling $y\,\bar\psi_L\Phi\psi_R$ is allowed and gives $m=yv/\sqrt2$.

With the measured $m_H$ and the top mass, $\lambda$ becomes slightly negative at very high energy if nothing new comes. Then our vacuum would be only *metastable*, with a lifetime enormously longer than the age of the universe.`,
      how: 'ATLAS and CMS found the particle in July 2012. Since then it has been checked that it acts more strongly on heavier particles, in proportion to their mass, as predicted.', limits: 'Why the field has just this value, and why it feels the electron so weakly, is unknown. That the electron and the light quarks get their mass in this way has not been measured yet, nor has the full shape of the valley. The mass of the neutrinos may have another origin.',
      ask: { q: 'What does the Higgs field do?', a: ['It slows particles down like honey', 'It gives them an energy at rest, that is, mass', 'It creates gravity'], right: 1, why: 'Honey would slow every motion. In the Higgs field, steady motion stays steady. Only the resistance to changes is new.' }, src: [S.higgs, S.englert, S.atlas, S.cms] },

    { id: 'standard-model', title: 'Seventeen pieces', line: 'Everything you have ever touched consists of three particles. In all we know seventeen kinds.', needs: ['higgs'], film: 'seventeen-pieces', stand: 'tested',
      see: x`Now all the pieces are on the table.

For everything you know you need only three: the up quark, the down quark and the electron. From two ups and a down comes the proton, from one up and two downs the neutron. Add the neutrino, and the first family is complete.

Then something strange. This family exists two more times, each heavier than the last. The muon is an electron, only 207 times heavier. The top quark weighs as much as an atom of tungsten. Apart from the neutrinos, all of them quickly decay into the first family. What are they good for? *Who ordered that?* asked the physicist Isidor Rabi when the muon was found. Nobody has been able to say.

Then come the carriers of forces: the photon, the gluon, the W and the Z. And the Higgs.

That makes seventeen kinds. For each kind of matter there is an antiparticle as well. That is the Standard Model. It fits on a T-shirt, and for fifty years it has passed nearly every test. Only the masses of the neutrinos had to be added.

It is the most successful theory that human beings have ever made. And we know for certain that it is not complete.`,
      words: [['Standard Model', 'The theory of the seventeen known kinds of particles and three of the four forces.'], ['lepton', 'The electron, its two heavier sisters and the three neutrinos.'], ['antiparticle', 'The twin with opposite charge. When both meet, they vanish, and their energy flies off as light or other particles.']],
      num: { eq: x`12\ \text{matter}+4\ \text{carriers}+1\ \text{Higgs}=17`, say: x`Six quarks, six leptons, the photon, the gluon, the W and the Z, and the Higgs particle. Colours and antiparticles are not counted separately.`, work: x`Charge of the proton: $\tfrac23+\tfrac23-\tfrac13$ = {p:1}. Of the neutron: $\tfrac23-\tfrac13-\tfrac13$ = {n:1}. The charge of the proton and that of the electron cancel to better than one part in $10^{20}$, although quarks and electrons are quite different things. That can hardly be chance.`, v: () => ({ p: 1, n: 0 }) },
      maths: x`On one line, in the form that is printed on mugs:

$$\mathcal L=-\tfrac14F_{\mu\nu}F^{\mu\nu}+i\bar\psi\gamma^\mu D_\mu\psi+\big(\bar\psi_iy_{ij}\Phi\psi_j+\text{h.c.}\big)+|D_\mu\Phi|^2-V(\Phi)$$

In turn: the gauge fields of $SU(3)\times SU(2)\times U(1)$, matter and its forces, the masses, the Higgs field.

19 numbers must be measured: 3 strengths of forces, 9 masses of quarks and charged leptons, 4 mixing numbers, 2 for the Higgs field and the angle $\theta$ of the strong force. That $\theta$ is smaller than $10^{-10}$, though it could have any value, is an open puzzle. With massive neutrinos at least 7 more come in.

The charges cannot be chosen freely. If one adds up $Y$, $Y^3$ and the like over one family, the sums must vanish; otherwise the gauge symmetry is destroyed by quantum effects (*anomalies*). They do vanish, but only if there are quarks in three colours *and* leptons. With this, the charge of the proton is opposite to that of the electron.

From the width of the $Z$ one counts the light kinds of neutrino: $2.996\pm0.007$. So there are exactly three families of the usual sort.`,
      how: 'Millions of measurements, some to ten digits and more. The last piece, the Higgs, was found in 2012.', limits: 'Gravity is missing, dark matter is missing, the masses of neutrinos were added afterwards, and nobody knows why there is more matter than antimatter.',
      ask: { q: 'How many kinds of particle does ordinary matter, such as this table, consist of?', a: ['Seventeen', 'Three (with the gluons and photons between them)', 'About a hundred, the elements'], right: 1, why: 'Up quark, down quark and electron. The gluons hold the nuclei together, the photons the atoms.' }, src: [S.pdg, S.feynman] },

    { id: 'unification', title: 'Were the forces once one?', line: 'The strengths of the forces change with energy, and they run towards each other.', needs: ['standard-model'], film: 'three-forces', stand: 'open',
      see: x`Electricity and magnetism turned out to be one thing. Then, around 1970, electricity and the weak force were found to be connected as well. Is that how it goes on? Is there in the end only one force?

There is a clue. The strength of a force is not a fixed number. Whoever looks more closely, with more energy, finds the electric force a little stronger and the strong force a little weaker. The clouds of fluctuations round each charge see to that. It has been measured.

Now extend the lines, far beyond everything that can be measured. They run towards each other. At a fantastic energy, some ten thousand million times beyond our largest collider, they come close together. But they do *not* quite meet in one point.

With certain additional kinds of particles they could. That is a hint, no more. For forty years people have searched for these particles and found none.

If the forces are one, quarks and electrons should be related, too, and the proton would have to decay at some point. Nobody has seen that either.

So here we leave firm ground. What you see beyond the measured points in the film is a calculation about an area where nobody has ever been.`,
      words: [['unification', 'The idea that different forces are sides of a single one.'], ['running coupling', 'The strength of a force changes with the energy at which one looks.']],
      num: { eq: x`\frac{1}{\alpha(E)}=\frac{1}{\alpha(E_0)}-\frac{b}{2\pi}\ln\frac{E}{E_0}`, say: x`$\alpha$ is the strength of a force. $b$ counts the kinds of particle that contribute. For the three forces it is 41/10, −19/6 and −7.`, work: x`At 91 gigaelectronvolts the inverse strengths are 59.0, 29.6 and 8.5. (The first is not the 128 of electricity: only a part of it is meant, counted in the way that unified theories need.) At $10^{14}$ gigaelectronvolts they are {a:3}, {b:3} and {c:3}: from 50 apart to less than 5, but not equal.`, v: () => { const l = Math.log(1e14 / 91.19) / (2 * Math.PI), f = (a: number, b: number) => a - b * l; return { a: f(59.0, 4.1), b: f(29.6, -19 / 6), c: f(8.5, -7) } } },
      maths: x`To lowest order $\mu\,\dfrac{dg_i}{d\mu}=\dfrac{b_i}{16\pi^2}g_i^3$. For a gauge group with $n_f$ kinds of quark $b=-\big(11-\tfrac23n_f\big)$ in the case of $SU(3)$. The $-11$ comes from the gauge fields that act on themselves; matter has the opposite sign. The electric part must be counted with the factor $\sqrt{5/3}$ so that it fits into a larger group.

The smallest such group is $SU(5)$ (Georgi and Glashow 1974). In it one family fits neatly into two pieces, $\bar{\mathbf 5}+\mathbf{10}$, and that the charges of proton and electron are opposite follows automatically. In $SO(10)$ one family fits into a *single* piece, $\mathbf{16}$, together with a right-handed neutrino. This beauty is the strongest argument for it.

The price: new gauge fields turn quarks into leptons, for example $p\to e^+\pi^0$, with $\tau_p\sim M_X^4/(\alpha^2m_p^5)$. The simplest $SU(5)$ predicted about $10^{30}$ years. Since the lower limit is $2.4\times10^{34}$ years, it is ruled out in this form.

With **supersymmetry**, one more partner for every particle, the lines meet at about $2\times10^{16}$ GeV. No such partner has been found, however; for the simplest cases the limits lie above 2 TeV.`,
      how: 'That the strengths change has been measured up to more than 1,000 gigaelectronvolts. Everything beyond is extrapolation.', limits: 'There is no evidence for a grand unification. It is a beautiful idea that has not been confirmed.',
      ask: { q: 'What do we know for certain about a common origin of all three forces?', a: ['It has been proved', 'Only that their strengths change and approach each other. The rest is conjecture', 'It has been disproved'], right: 1, why: 'The simplest version has been disproved by the long life of the proton. Others are open.' }, src: [S.gqw, S.pdg] },
  ],
} satisfies Part
