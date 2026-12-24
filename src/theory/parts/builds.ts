import { A0, C, H, KB, QE } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export default {
  id: 'quantum-builds', title: 'What quantum theory builds', line: 'Atoms, bonds, metals, lasers and a new kind of computer, all from the same few rules.',
  chapters: [
    { id: 'atom', title: 'The atom', line: 'An electron round a nucleus is a standing wave. Its shapes are the alphabet of the world.', needs: ['schrodinger', 'uncertainty', 'spin', 'lines'], film: 'atom-looks-like', stand: 'tested',
      see: x`Forget the little solar system. In an atom no little ball circles. The electron is a standing wave round the nucleus, and the wave has a shape. The lowest one is a round, soft ball. The next ones have two lobes, or four, or a ring. If one looks for the electron, one finds it somewhere in this cloud, more often where it is dense.

Why does the electron not fall into the nucleus? You know the answer. A wave squeezed into a small place has a high energy. The nucleus pulls it in, being locked in pushes it out, and the balance between the two is the size of the atom.

If the nucleus were a pea in the middle of a stadium, the cloud would reach beyond the highest seats. People like to say that the rest is empty. That is not quite right. The wave fills it.

The shapes come from nothing but the equation and the roundness of space. They decide in which directions an atom can hold hands with others. The bent form of water, the six corners of a snowflake and the rings in your blood pigment have their origin here.`,
      words: [['orbital', 'The shape of an electron’s standing wave in an atom.']],
      num: { eq: x`a_0=\frac{4\pi\varepsilon_0\hbar^2}{m\,e^2}`, say: x`$a_0$ is the Bohr radius: the distance from the nucleus at which the electron of hydrogen is found most often.`, work: x`$a_0$ = {a:3} picometres. The proton in the middle has a radius of 0.84 femtometres. So the atom is {r:2} times wider than its nucleus. If the nucleus were a pea of 8 millimetres, the cloud would be {s:3} metres across.`, v: () => { const r = A0 / 0.84e-15; return { a: A0 * 1e12, r, s: 0.008 * r } } },
      maths: x`In spherical coordinates $\psi=R_{n\ell}(r)\,Y_{\ell m}(\theta,\varphi)$. The angular part belongs to the angular momentum, $L^2=\hbar^2\ell(\ell+1)$ and $L_z=\hbar m$ with $m=-\ell\dots\ell$. The radial part $u=rR$ obeys a one-dimensional equation with the landscape

$$V_{\text{eff}}=-\frac{e^2}{4\pi\varepsilon_0r}+\frac{\hbar^2\ell(\ell+1)}{2m_er^2}$$

with $m_e$ as the mass of the electron. The solutions die out far away only for $E_n=-13.6\,\text{eV}/n^2$ with $\ell\le n-1$. That gives $n^2$ shapes for each $n$, and $2n^2$ with the two spin states.

The ground state is $\psi=e^{-r/a_0}/\sqrt{\pi a_0^3}$. It is densest at the nucleus itself, but the chance per *shell*, $4\pi r^2|\psi|^2$, peaks at $a_0$. Its angular momentum is zero.

That $E$ does not depend on $\ell$ is special to the pure $1/r$ force. Small corrections split the levels: relativity and spin ($\sim\alpha^2E$, fine structure), the magnetism of the nucleus (the 21-centimetre line) and the trembling of the vacuum (Lamb shift).`,
      how: 'The calculated levels of hydrogen agree with the measured ones to about twelve digits. In 2013 an experiment enlarged the wave of excited hydrogen atoms so that its rings could be seen directly.', limits: 'Only for one electron can the equation be solved exactly. For all others one calculates approximately, often very well.',
      ask: { q: 'Why does the electron not fall into the nucleus?', a: ['It circles too fast', 'Squeezed closer, its wave would need more energy than the fall would bring', 'The nucleus pushes it away'], right: 1, why: 'That is the uncertainty relation at work. The ground state is the best compromise.' }, src: [S.schrodinger, S.phys3] },

    { id: 'exclusion', title: 'Never two alike', line: 'Two electrons can never do exactly the same thing. That is why there is chemistry, and why you do not fall through the floor.', needs: ['atom', 'entanglement'], film: 'never-two-alike', stand: 'tested',
      see: x`All electrons are perfectly alike. Not like two eggs, which one could still tell apart with a magnifying glass. Really the same, without any mark. If you swap two of them, nothing has happened.

From this follows something enormous. For things that cannot be told apart, quantum theory allows just two kinds of behaviour. The one kind likes to do the same as the others. The other kind refuses: what one does, no second one can do. Electrons belong to the second kind.

So in an atom they cannot all sit on the lowest step. Two have room there, one with spin up and one with spin down. The third must go higher. This fills shell after shell, and each time a new one begins, the chemistry repeats itself. That is the periodic table.

And you? You consist mostly of light clouds, and so does the chair. Why do you not sink into each other? The charges play a part. But the main reason is that the electrons would have to share the same states, and they refuse. You sit on a law of quantum theory.`,
      words: [['Pauli principle', 'Two electrons can never be in the same state.'], ['fermion', 'A particle that keeps others of its kind away, such as the electron, proton or neutron.'], ['boson', 'A particle that likes to do what others of its kind do, such as the photon.']],
      num: { eq: x`N_n=2\,n^2`, say: x`So many electrons fit into the shell with the number $n$: $n^2$ shapes, each with two spins.`, work: x`The first shell holds {a:1} electrons, the second {b:1}, the third {c:2}. (The fourth begins before the third is full. That is why the third row of the table has only 8 elements.) Neon with 10 electrons has two full shells and does not react with anything. Sodium has one more, and it gives this one away at the first opportunity.`, v: () => ({ a: 2, b: 8, c: 18 }) },
      maths: x`If two particles cannot be told apart, $|\psi(1,2)|^2=|\psi(2,1)|^2$. In three dimensions there are then only two possibilities, since swapping twice changes nothing:

$$\psi(2,1)=\pm\,\psi(1,2)$$

With minus, $\psi(1,1)=0$: the same state twice is impossible. For $N$ fermions one writes a determinant (*Slater*), which vanishes as soon as two rows are equal.

Which sign holds? The **spin–statistics theorem** (Pauli 1940): half-integer spin goes with minus, integer spin with plus. It follows from relativity together with the demand that energies are bounded from below. A simple proof is not known; Feynman apologised for that.

In a box, fermions fill all states up to the Fermi energy, $E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}$. In copper that is 7 eV, which corresponds to 80,000 kelvin. The pressure of this sea holds up white dwarfs. Beyond 1.4 solar masses it is no longer enough (Chandrasekhar).

That matter is stable at all, and does not get denser and denser the more there is of it, was proved only in 1967 by Dyson and Lenard. The proof needs the Pauli principle.`,
      how: 'Physicists have looked for forbidden jumps in copper, where an electron would fall onto a full step. None has been seen, though they would have shown up if only one in 10,000 million million million million were possible.', limits: 'In two dimensions there are more possibilities than two (anyons). They have been observed in thin layers.',
      ask: { q: 'What would happen if electrons did not obey the Pauli principle?', a: ['Nothing much', 'All of them would sit on the lowest step, and atoms would be small and nearly all alike', 'Atoms would shine more brightly'], right: 1, why: 'Without the rule there would be no shells and no variety of chemistry. And matter would shrink enormously.' }, src: [S.pauli, S.lieb, S.phys3] },

    { id: 'bond', title: 'How atoms hold hands', line: 'When two atoms meet, their waves add up. If the sum has more room, they stay together.', needs: ['exclusion', 'superposition'], film: 'caffeine-shape', stand: 'tested',
      see: x`Why do atoms stick together? They are electrically neutral, after all. For a long time nobody knew. In 1927 two young physicists, Walter Heitler and Fritz London, calculated it, for the simplest molecule there is: two hydrogen atoms.

If the atoms come close, the electron of the one can also be at the other. Its wave spreads over both. More room means less energy: being locked in loosens. Besides, the electron now likes to stay between the two nuclei and is attracted by both. The two electrons share this comfortable state, one with spin up, the other with spin down.

A third one does not fit in. That is why hydrogen forms pairs and not lumps.

If the waves meet with opposite signs, there is a gap between the nuclei, and the atoms push each other away. So the same two atoms can attract or repel each other, depending on a sign.

This is all of chemistry in one sentence: *waves of electrons that look for a better place together*. The shape of the molecule in the film, its smell, its colour and what it does in your body follow from it.`,
      words: [['chemical bond', 'Atoms held together by electrons whose waves spread over both.']],
      num: { eq: x`E_\pm = E_0 \pm t`, say: x`Two equal steps $E_0$ that touch become two new ones. The deeper one binds, the higher one drives apart. $t$ says how strongly the waves overlap.`, work: x`For hydrogen the bond is worth 4.48 electronvolts. The warmth of a room, $kT$, is {k:2} electronvolts, {r:2} times less. That is why molecules do not fall apart by themselves, but do so in the heat of the Sun, where $kT$ at the surface is already {s:2}.`, v: () => { const k = (KB * 293) / QE; return { k, r: 4.48 / k, s: (KB * 5772) / QE } } },
      maths: x`Take one state $|A\rangle$ at each atom. In the space of both, the energy is a small matrix

$$H=\begin{pmatrix}E_0&-t\\-t&E_0\end{pmatrix}\ \Rightarrow\ E_\pm=E_0\pm t,\quad\psi_\mp=\frac{|A\rangle\pm|B\rangle}{\sqrt2}$$

The even combination has the lower energy $E_0-t$. Two electrons fit in, together with the spin singlet, which is odd under exchange, as it must be. The gain is $2t$ minus their repulsion. In helium four electrons would have to be placed, two of them in the upper state, and the gain is gone.

If the atoms are different, $E_A\ne E_B$, the electrons sit more at the deeper one: a *polar* bond. In the extreme one electron moves over completely, as in salt.

Several shapes at one atom can mix. One $s$ and three $p$ give four equal arms at angles of 109.5°, the tetrahedron of carbon. From six electrons that run round a ring come benzene and the flat rings in the film.

Precise calculations use *density functional theory* (Hohenberg, Kohn, Sham). It replaces the wave of all electrons by their density in three dimensions.`,
      how: 'For the hydrogen molecule the calculated binding energy agrees with the measured one to about eight digits.', limits: 'The equation is known, but for large molecules it can only be solved approximately. Predicting reactions exactly is still hard.',
      ask: { q: 'Why does helium not form molecules like hydrogen?', a: ['Its nucleus is too heavy', 'Its four electrons would also have to fill the upper state, and then nothing is gained', 'It is too cold'], right: 1, why: 'Only two electrons fit into the binding state. The other two undo the gain.' }, src: [S.heitler, S.phys3] },

    { id: 'solids', title: 'Metal, glass, silicon', line: 'In a crystal the steps of all the atoms merge into bands. What fills them decides whether it conducts.', needs: ['bond', 'tunnelling'], film: 'levels-become-bands', stand: 'tested',
      see: x`Two atoms side by side: from each step come two. With three atoms three, with a thousand a thousand, all close together. In a crystal with countless atoms the steps merge into a broad band. Between the bands gaps remain, in which no electron can be.

Now fill in the electrons, two for each place, from below. If the top band is only half full, there are free places right above, and the electrons can start moving with the slightest push. That is a metal: it conducts, and it shines.

If the last band is just full, there is no free place without a big jump over the gap. Then nothing moves. That is an insulator, such as glass or diamond.

And if the gap is small? Then heat or light can lift a few electrons over. That is a semiconductor, such as silicon. Add one foreign atom to a million, and it conducts about a million times better. One can control it, switch it and stack it. All computers live on this gap.

The strange thing is: an electron in a perfect crystal hits nothing. Its wave runs through millions of atoms as if they were not there.`,
      words: [['energy band', 'Very many steps lying so close together that they form a continuous range.'], ['band gap', 'A range of energies that no electron in the crystal can have.'], ['semiconductor', 'A material with a small gap, whose conductivity can be controlled.']],
      num: { eq: x`\lambda=\frac{hc}{E_{\text{gap}}}`, say: x`A photon can lift an electron over the gap only if its energy is at least $E_{\text{gap}}$. Then $\lambda$ is the longest wavelength that is absorbed.`, work: x`Silicon has a gap of 1.12 electronvolts: it swallows light up to {s:4} nanometres, so all visible light, and looks dark. Diamond has 5.5 electronvolts, that is {d:3} nanometres in the ultraviolet: visible light goes through. A blue light-emitting diode needs a gap of about {b:2} electronvolts.`, v: () => ({ s: ((H * C) / (1.12 * QE)) * 1e9, d: ((H * C) / (5.5 * QE)) * 1e9, b: (H * C) / 450e-9 / QE }) },
      maths: x`In a chain with the spacing $a$ and hopping $t$, $E\psi_n=E_0\psi_n-t(\psi_{n+1}+\psi_{n-1})$. The solutions are **Bloch waves** $\psi_n=e^{ikna}$ with

$$E(k)=E_0-2t\cos ka$$

A band of width $4t$. In general, in every periodic potential $\psi_k(x)=e^{ikx}u_k(x)$ with a periodic $u_k$. At $k=\pi/a$ waves running left and right are mixed by the lattice. There are two standing waves, one with its bellies on the atoms and one between them, with different energies: the gap.

An electron moves with $v=\frac1\hbar dE/dk$ and reacts to forces as if it had the mass $m^*=\hbar^2/(d^2E/dk^2)$. Near the top of a band this is negative, and it is easier to speak of positive **holes**.

A full band carries no current, since for every $k$ there is a $-k$. Resistance comes only from what disturbs the order: vibrations and flaws.

If the bands themselves are twisted, as a Möbius strip is, there are materials that insulate inside and always conduct at the edge (*topological insulators*).`,
      how: 'With photoelectrons one can today photograph the bands directly: which energy belongs to which momentum. The curves look as calculated.', limits: 'The picture treats electrons as if they hardly noticed each other. In some materials they block each other instead, and then it fails completely.',
      ask: { q: 'Why is diamond transparent and silicon not?', a: ['Diamond is harder', 'The gap of diamond is too large for visible light to lift an electron over it', 'Silicon is a metal'], right: 1, why: 'What cannot be swallowed goes through. For ultraviolet light diamond is opaque, too.' }, src: [S.bloch, S.phys3] },

    { id: 'laser', title: 'Light in step', line: 'Light can call forth more light that is exactly like itself.', needs: ['exclusion', 'lines', 'heat'], film: 'atoms-glow', at: 1, stand: 'tested',
      see: x`An atom on a higher step sends off its photon sooner or later, by chance and in any direction. This is how lamps shine: billions of atoms, each for itself. It is like the murmur of a crowd.

In 1916 Einstein noticed that there must be another way. If a photon of just the right colour passes by, the excited atom joins in. It gives off its own photon *at once*, and it is the exact twin of the first: same colour, same direction, in step. Photons are bosons. They like to do what others do.

One becomes two, two become four. Put two mirrors around, so that the light runs through the atoms again and again, and see to it that more atoms are on the upper step than on the lower one. Then an avalanche begins. The murmur becomes one voice.

That is a laser. When Theodore Maiman built the first one in 1960, it was called a solution looking for a problem. Today it reads prices, cuts steel, carries the Internet, operates on eyes and measures the trembling of space.`,
      words: [['stimulated emission', 'A passing photon makes an excited atom give off an exact twin.'], ['laser', 'A light source in which all photons swing in step.']],
      num: { eq: x`\frac{N_2}{N_1}=e^{-\Delta E/kT}`, say: x`In thermal balance there are always fewer atoms above ($N_2$) than below ($N_1$).`, work: x`For red light, $\Delta E$ = {e:3} electronvolts, at 293 kelvin the ratio is {n:1}: practically no atom is above. Even at 6,000 kelvin it is only {m:2}. Heat alone can never make a laser. One has to pump.`, v: () => { const e = (H * C) / 633e-9 / QE; return { e, n: Math.exp((-e * QE) / (KB * 293)), m: Math.exp((-e * QE) / (KB * 6000)) } } },
      maths: x`Atoms with two steps in the light field $u(f)$. There are three processes: absorption $B_{12}uN_1$, stimulated emission $B_{21}uN_2$ and spontaneous emission $A_{21}N_2$. In balance they must cancel, and $N_2/N_1=e^{-hf/kT}$. Solve for $u$ and compare with Planck:

$$B_{12}=B_{21},\qquad\frac{A_{21}}{B_{21}}=\frac{8\pi hf^3}{c^3}$$

Einstein could derive this without knowing quantum mechanics. In the language of fields it is simple: the rate for emission into a mode that already holds $n$ photons is proportional to $n+1$. The $n$ is stimulated, the $1$ spontaneous emission, caused by the trembling of the vacuum.

Light grows on its way if $N_2>N_1$ (*population inversion*). With two steps one never gets that, because absorption and emission are equally strong. One needs a third or fourth step from which the atoms fall quickly to a long-lived upper one.

The factor $f^3$ explains why X-ray lasers are so hard: spontaneous emission always comes first.`,
      how: 'It is in many of the scanners at supermarket tills. The best lasers keep step for longer than it takes light to go to the Moon and back.', limits: 'A laser does not make energy. Of what is pumped in, only part comes out, from less than a thousandth to more than half.',
      ask: { q: 'What is special about the photon from stimulated emission?', a: ['It is faster', 'It is exactly like the one that caused it', 'It has more energy'], right: 1, why: 'Same colour, same direction, same phase. That is why laser light stays together over great distances.' }, src: [S.maiman, S.phys3] },

    { id: 'condensates', title: 'When all are one', line: 'In great cold very many particles can share a single wave. Then quantum theory becomes visible.', needs: ['laser', 'solids'], film: 'atoms-that-gather', stand: 'tested',
      see: x`Photons like to gather in the same state. Some atoms do, too. If one cools them far enough, their waves get longer and longer, until they overlap. At a certain temperature the crowd suddenly tips over: a great part of all atoms falls into the lowest state. Then thousands or millions of them share *one* wave.

Einstein predicted it in 1925. Seventy years later it was done with rubidium, at less than a millionth of a degree above absolute zero.

Helium does something like this at 2 degrees above zero. Then it flows without any friction. It creeps up the walls of the vessel and over the rim.

And electrons? They are fermions and avoid each other. But in some metals, in the cold, they form pairs, held together by a gentle deformation of the crystal. A pair counts as a boson. All pairs fall into one common state, and the current flows without resistance, for years, without a battery. This is a superconductor. In most magnetic scanners in hospitals there is a coil of it.

Usually quantum theory hides in the small. Here one can hold it in one’s hand.`,
      words: [['Bose–Einstein condensate', 'Very many atoms that share one wave.'], ['superfluid', 'A liquid that flows without friction.'], ['superconductor', 'A material that carries current without any resistance.']],
      num: { eq: x`\lambda_{\text{th}}=\frac{h}{\sqrt{2\pi mkT}}`, say: x`The average wavelength of atoms with the mass $m$ at the temperature $T$. When it gets as large as the distance between the atoms, the condensate forms.`, work: x`Rubidium atoms ($1.44\times10^{-25}$ kilograms) at 293 kelvin have {a:2} metres, much less than the atom itself. At 100 billionths of a kelvin it is {b:2} metres, about a thousand times the size of an atom.`, v: () => { const l = (T: number) => H / Math.sqrt(2 * Math.PI * 1.443e-25 * KB * T); return { a: l(293), b: l(1e-7) } } },
      maths: x`Bosons follow $n(E)=1/(e^{(E-\mu)/kT}-1)$ with $\mu\le0$. Summed over all *excited* states of a free gas, at most

$$n_{\max}=\frac{\zeta(3/2)}{\lambda_{\text{th}}^3},\quad\zeta(3/2)=2.612$$

fit in. All further atoms must go to the ground state. Its share is $1-(T/T_c)^{3/2}$, in a harmonic trap $1-(T/T_c)^3$.

The condensate is described by a single function $\Psi=\sqrt{n}\,e^{i\varphi}$ of ordinary space. The slope of its phase is the flow, $\mathbf v=\frac\hbar m\nabla\varphi$. Since $\varphi$ can only change by whole turns round a loop, the flow round a hole comes in steps of $h/m$. A small slowing down is not possible.

In superconductors (Bardeen, Cooper, Schrieffer 1957) vibrations bind electrons with opposite momentum and spin. A gap $\Delta\approx1.76\,kT_c$ opens, which protects the state. The magnetic flux through a ring comes in steps of $h/2e$, and the 2 proves the pairs. Magnetic fields are pushed out: inside, the photon behaves as if it had mass. Keep this in mind for the Higgs field.`,
      how: 'Condensates that meet show interference stripes that can be photographed. Currents in superconducting rings have been followed for years without any measurable loss.', limits: 'For some ceramics that superconduct up to 133 kelvin at normal pressure there is still no generally accepted explanation.',
      ask: { q: 'Why can a current in a superconductor flow for years?', a: ['The metal is very pure', 'All pairs share one state, and there is no small step by which it could slow down', 'It is recharged by the cold'], right: 1, why: 'To brake, the whole state would have to change by a large step, and at low temperature there is no energy for that.' }, src: [S.bec, S.bcs, S.phys3] },

    { id: 'computing', title: 'Computing with waves', line: 'A quantum computer does not try all answers at once. It makes the wrong ones cancel.', needs: ['entanglement', 'phase', 'watching'], film: 'eight-boxes', stand: 'open',
      see: x`Three ordinary bits hold one of eight numbers. Three qubits can be in a superposition of all eight. With 50 qubits it is a million billion numbers. Does the machine then calculate with all of them at once?

One often reads that, and it is only half the truth. For if you look, you find *one* answer, by chance. The rest is gone. Trying everything and then reading off the best one does not work.

The art lies elsewhere. Each possibility has a phase, the hidden hand. A clever recipe turns the hands so that the waves of the wrong answers cancel and those of the right one add up. *Then* one looks. The film shows it with eight boxes: after two rounds the right box has almost all the chance.

Such recipes are known only for a few tasks. One would break today’s common codes, another searches faster. For most tasks, a quantum computer is of no use at all.

And building it is hard. Every trace that leaks out destroys the play of the phases. Today’s machines make a mistake about once in a thousand steps. With clever codes one can repair that, but it takes many qubits to make one good one.`,
      words: [['quantum gate', 'A step of calculation that turns the state of one or two qubits.'], ['error correction', 'Spreading one qubit over many, so that errors can be noticed and repaired.']],
      num: { eq: x`P_k=\sin^2\!\big((2k+1)\,\theta\big),\qquad \sin\theta=\frac{1}{\sqrt N}`, say: x`The chance $P_k$ of finding the marked box among $N$ after $k$ rounds of Grover’s search.`, work: x`With 8 boxes: at the start {a:3}, after one round {b:3}, after two {c:3}, after three only {d:2}. One can overdo it. For a million boxes one needs about {n:3} rounds instead of 500,000 tries on average.`, v: () => { const t = Math.asin(1 / Math.sqrt(8)), P = (k: number) => Math.sin((2 * k + 1) * t) ** 2; return { a: P(0), b: P(1), c: P(2), d: P(3), n: (Math.PI / 4) * 1000 } } },
      maths: x`A calculation is a unitary matrix $U$ on $2^n$ dimensions, put together from gates. It is reversible until one measures.

**Grover**: start with the equal superposition $|s\rangle$. Each round consists of two mirrorings: one flips the sign of the marked state, the other mirrors all amplitudes at their average. Two mirrorings make a rotation, by $2\theta$ in the plane of $|s\rangle$ and the marked state. That gives the formula above and $\frac\pi4\sqrt N$ rounds. It has been proved that it cannot be done faster.

**Shor**: to factor $N$ one looks for the period $r$ of $a^x\bmod N$. A superposition of all $x$, together with the function, is a state with this period. The quantum Fourier transform makes a peak at multiples of $1/r$. The number of steps grows about as $(\log N)^3$, while the best known ordinary method grows almost exponentially.

**Errors**: one cannot copy a qubit, but one can entangle it with others, so that *questions about the errors* do not touch the information. If the error rate of the gates lies below a threshold (about 1 per cent for the surface code), longer codes make the errors as small as one wishes.`,
      how: 'Search and factoring have been shown with a few qubits. In 2024 a larger code was for the first time clearly better than a smaller one, on a chip with about a hundred qubits.', limits: 'Whether there will be large, reliable machines, and when, is open. That there is no fast ordinary method for factoring is a guess, not a proof.',
      ask: { q: 'What does a quantum computer do that an ordinary one cannot?', a: ['It tries all answers and shows the best', 'It lets the waves of wrong answers cancel', 'It works faster with every programme'], right: 1, why: 'Only where such a cancelling can be arranged is there an advantage.' }, src: [S.grover, S.shor, S.phys3] },
  ],
} satisfies Part
