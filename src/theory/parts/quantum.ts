import { C, H, HBAR, KB, ME, QE, RYDBERG_EV } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export const begin: Part = {
  id: 'quantum-begins', title: 'The quantum begins', line: 'Four riddles that the old physics could not solve, and one constant that solved them all.',
  chapters: [
    { id: 'coins', title: 'Energy comes in portions', line: 'Nature gives light only in whole coins. The coin for blue is larger than the one for red.', needs: ['heat', 'light'], film: 'energy-in-coins', stand: 'tested',
      see: x`Around 1900 physics seemed nearly finished. Only a few small clouds were left. One of them was the light of a hot stove.

Everything that is hot glows: first red, then yellow, then white. When people calculate with the old physics how much light of each colour there should be, they get nonsense. For blue it was too much, for ultraviolet far too much, and the sum was infinite. Every open fire should have burnt the onlookers to death.

Max Planck found a way out that he himself did not like. Suppose light is not given off in any amount but only in portions, like coins. And suppose the portion for fast swings is larger than for slow ones. Then a stove at a thousand degrees can easily pay for invisible heat rays, seldom for red, hardly ever for blue, and practically never for ultraviolet. The nonsense disappears, and the calculated curve fits the measured one perfectly.

The constant that says how large the coins are is called $h$. It is so small that we never notice. A candle gives off some hundred thousand million million portions of visible light a second. This is why light seems to flow. It is really a hail.`,
      words: [['quantum', 'The smallest portion of something. The plural is quanta.'], ['Planck’s constant', 'The number h that says how large the portions of nature are.']],
      num: { eq: x`E = h f = \frac{hc}{\lambda}`, say: x`$E$ is the energy of one portion, $f$ the frequency and $\lambda$ the wavelength of the light. $h=6.626\times10^{-34}$ joule seconds.`, work: x`Green light of 550 nanometres: one portion has {e:3} joules, or {v:3} electronvolts (the handy unit for atoms). At 1,000 kelvin the heat offers each swing about $kT$ = {k:2} electronvolts on average. That is {r:2} times too little.`, v: () => { const e = (H * C) / 550e-9, k = (KB * 1000) / QE; return { e, v: e / QE, k, r: e / QE / k } } },
      maths: x`Count the standing waves of light in a box: for each volume there are $8\pi f^2/c^3$ per interval of frequency. If each held $kT$, the energy would be $\int f^2df=\infty$.

With portions, the state with $n$ of them has the weight $e^{-nhf/kT}$, and the average energy is

$$\bar E=\frac{\sum_n nhf\,e^{-nhf/kT}}{\sum_n e^{-nhf/kT}}=\frac{hf}{e^{hf/kT}-1}$$

Multiplied by the number of waves, this gives **Planck’s law**

$$u(f)=\frac{8\pi h f^3}{c^3}\,\frac{1}{e^{hf/kT}-1}$$

For $hf\ll kT$ it turns into the old formula. The integral is now finite and gives the total $\sim T^4$, with $\sigma=2\pi^5k^4/15c^2h^3$. Planck could read off $h$ and $k$ from the measured curve and with them the size of atoms and the charge of the electron, better than anyone before.

The unit $eV$: the energy an electron gains when it passes through one volt, $1.602\times10^{-19}$ joules.`,
      how: 'The best example of all is the sky: the faint glow left from the hot beginning of the universe follows Planck’s curve to within a few parts in a hundred thousand.', limits: 'Planck did not know why the portions exist. He hoped to get rid of them again.',
      ask: { q: 'Which portion of light has the most energy?', a: ['One of red light', 'One of blue light', 'One of radio waves'], right: 1, why: 'Blue swings faster than red, and the energy grows with the frequency. That is why ultraviolet light burns the skin and red light does not.' }, src: [S.planck, S.codata, S.phys3] },

    { id: 'photons', title: 'Light in pieces', line: 'Light also arrives in portions. Each one hits a single electron.', needs: ['coins'], film: 'red-light-fails', stand: 'tested',
      see: x`Shine light on a metal such as potassium, and electrons can jump out. With waves one would expect: more light, more shaking, faster electrons. And with weak light one would have to wait a while until enough has gathered.

Nothing of this is true. Red light does nothing, no matter how bright. Violet light works at once, however faint. More light gives more electrons, but no faster ones.

Einstein’s explanation of 1905 is short. Light does not only leave in portions, it travels and arrives in portions. One portion hits one electron. If it is enough to get out, the electron flies. If not, nothing happens, and a second portion hardly ever comes at the right moment to help. It is like a machine that takes only one coin: a hundred small ones, one after another, are of no use.

But wait. Light makes stripes behind two slits, so it is a wave. That is as certain as before. Now it is also a hail of particles. Both have been proved, and they contradict each other. For twenty years nobody knew what to do with that.`,
      words: [['photon', 'One portion of light.']],
      num: { eq: x`E_{\text{kin}}=hf-W`, say: x`An electron keeps the energy of the photon minus the fee $W$ for leaving the metal.`, work: x`Potassium has $W=2.3$ electronvolts. Violet light of 400 nanometres brings {e:3}. So {k:2} electronvolts are left, and the electron flies off with {v:2} metres per second. The limit lies at {l:3} nanometres: green light just manages it, red light does not.`, v: () => { const e = (H * C) / 400e-9 / QE; return { e, k: e - 2.3, v: Math.sqrt((2 * (e - 2.3) * QE) / ME), l: ((H * C) / (2.3 * QE)) * 1e9 } } },
      maths: x`If photons are particles with $E=hf$ and no mass, relativity says $E=pc$, and so

$$p=\frac{h}{\lambda}$$

Arthur Compton tested this in 1922 with X-rays. A photon that hits an electron at rest must obey the conservation of energy and momentum, like billiard balls. It loses energy, and its wavelength grows by

$$\Delta\lambda=\frac{h}{m_ec}\,(1-\cos\theta)$$

The measurement agreed. $h/m_ec=2.43$ picometres is the *Compton wavelength* of the electron.

How do waves and portions fit together? The wave says where photons are *likely* to be found: their number at a place is proportional to $|\mathbf E|^2$. If the light is made so faint that only one photon is on its way at a time, each leaves one point, and the points build up the stripes.`,
      how: 'Millikan measured for ten years to prove Einstein wrong, and confirmed the formula. Today every digital camera counts electrons that photons have set free.', limits: 'With extremely strong lasers two or more photons can act together on one electron. That was seen only after the laser had been invented.',
      ask: { q: 'You make violet light a hundred times fainter. What happens to the electrons?', a: ['They get slower', 'There are fewer of them, just as fast', 'They appear only after a while'], right: 1, why: 'Fewer portions, each as large as before.' }, src: [S.photo, S.millikan, S.phys3] },

    { id: 'lines', title: 'The barcode of the atoms', line: 'Every element shines in its own fixed colours. So an atom must have steps.', needs: ['photons'], film: 'atoms-glow', stand: 'tested',
      see: x`Throw a pinch of salt into a flame, and it glows yellow. It is always the same yellow, sodium’s. If one spreads the light of a glowing gas into its colours, one does not see a rainbow but a few sharp lines. Each element has its own pattern, like a barcode. With it one can say from here what a star is made of. Helium was discovered in this way: first in the Sun, then on Earth.

But why lines? An electron that circles a nucleus should be able to have any energy. Besides, it should radiate and fall into the nucleus in no time. Atoms should not exist at all.

Niels Bohr cut the knot in 1913 with two bold claims. There are only certain steps on which an electron can stay, and there it does not radiate. And when it jumps from one step to a lower one, it gives the difference away as a single portion of light. Each jump, one line.

It worked wonderfully for hydrogen, to several digits. But Bohr could not say why there were steps. You already have the answer in your hands, if you think of the guitar string.`,
      words: [['spectral line', 'A sharp colour that belongs to one jump of an electron.'], ['energy level', 'One of the fixed steps of energy an atom can have.']],
      num: { eq: x`E_n=-\frac{13.6\ \text{eV}}{n^2}`, say: x`The steps of the hydrogen atom, $n=1,2,3\dots$ The minus means: so much energy is needed to tear the electron away.`, work: x`From step 3 to step 2: $13.6\cdot(\tfrac14-\tfrac19)$ = {e:3} electronvolts. This is light with a wavelength of {l:3} nanometres: the red that makes the great gas clouds in the sky glow.`, v: () => { const e = RYDBERG_EV * (1 / 4 - 1 / 9); return { e, l: ((H * C) / (e * QE)) * 1e9 } } },
      maths: x`Bohr’s model: a circular orbit with $m v^2/r=e^2/4\pi\varepsilon_0r^2$, and the angular momentum only in whole steps, $mvr=n\hbar$ with $\hbar=h/2\pi$. From this follow

$$r_n=n^2a_0,\quad a_0=\frac{4\pi\varepsilon_0\hbar^2}{me^2}=52.9\ \text{pm},\qquad E_n=-\frac{me^4}{8\varepsilon_0^2h^2}\frac{1}{n^2}$$

The number 13.6 eV is built from constants of nature alone. The speed on the first orbit is $v/c=\alpha=e^2/4\pi\varepsilon_0\hbar c\approx1/137$. This pure number, the *fine-structure constant*, measures the strength of electromagnetism. Nobody knows why it has this value.

The picture with orbits is wrong, as we shall see. An electron has no path. In the ground state its angular momentum is not $\hbar$ but zero. That the energies come out right is due to a hidden symmetry of the $1/r$ force. For helium the model already fails.`,
      how: 'One line of hydrogen has been measured to 15 digits. In 1914 Franck and Hertz showed the steps in another way: electrons that fly through mercury vapour lose energy only in fixed amounts.', limits: 'Bohr’s model was a half-way house. It explains hydrogen but neither other atoms nor why some lines are brighter than others.',
      ask: { q: 'A gas lamp shows a few sharp lines, a light bulb a full rainbow. Why?', a: ['The bulb is brighter', 'In the thin gas single atoms with fixed steps shine; in the hot wire countless atoms shine together', 'The gas is colder'], right: 1, why: 'In a solid the steps of the many atoms merge into broad bands. Single atoms keep their sharp ones.' }, src: [S.bohr, S.phys3] },

    { id: 'matter-waves', title: 'Matter is a wave, too', line: 'If light can be a hail, electrons can be a wave. And so can you.', needs: ['lines', 'interference'], film: 'why-footballs', stand: 'tested',
      see: x`Light is a wave and behaves like particles. In 1924 the young Louis de Broglie turned it round in his doctoral thesis: then perhaps particles behave like waves. He gave a formula for the wavelength: Planck’s constant divided by mass times speed. His professors did not know what to make of it and asked Einstein. He wrote that the young man had lifted a corner of the great veil.

Three years later electrons were shot at a crystal, and they made the pattern of a wave.

Now the steps of the atom become clear. An electron in an atom is a wave that is locked in. And a wave that is locked in can only have certain notes. One belly fits, or two, or three, but not two and a half. That is why there are steps. That is why there is a lowest one, below which nothing can fall. An atom is a tiny musical instrument.

And large things? They have a wave as well. But it is so fine that no slit in the world could show it. A football has a wavelength a million million million million times smaller than an atom.`,
      words: [['matter wave', 'The wave that belongs to every particle. The faster and heavier, the shorter.']],
      num: { eq: x`\lambda=\frac{h}{m\,v}`, say: x`$m$ is the mass, $v$ the speed and $\lambda$ the wavelength.`, work: x`An electron at 600 electronvolts flies at {v:3} metres per second. Its wavelength is {l:3} picometres: like an atom. A football of 430 grams at 25 metres per second has {b:2} metres.`, v: () => { const v = Math.sqrt((2 * 600 * QE) / ME); return { v, l: (H / (ME * v)) * 1e12, b: H / (0.43 * 25) } } },
      maths: x`For light $E=\hbar\omega$ and $p=\hbar k$ with $k=2\pi/\lambda$. De Broglie demanded the same for matter. A pure wave $e^{i(kx-\omega t)}$ then stands for a particle with a sharp momentum.

How fast does it move? The crests run with $\omega/k=E/p$, which is not the speed of the particle. But a **group** of waves with slightly different $k$ moves with

$$v_g=\frac{d\omega}{dk}=\frac{dE}{dp}=\frac{p}{m}$$

That is just the speed of the particle. In the relativistic case, too: from $E^2=p^2c^2+m^2c^4$ follows $dE/dp=pc^2/E=v$.

If one bends the wave into a circle and demands that it closes, $2\pi r=n\lambda$, one gets $mvr=n\hbar$: Bohr’s rule. In truth the wave is not a line but fills space, and its three-dimensional notes are the orbitals.

For electrons at 100,000 volts, with the relativistic momentum, $\lambda=3.7$ pm. With this one sees single atoms.`,
      how: 'Electrons, neutrons, whole atoms and molecules of up to 2,000 atoms have shown interference.', limits: 'What is it that waves? De Broglie did not know. The answer in the next chapter was a shock.',
      ask: { q: 'Why does an electron microscope show finer details than a light microscope?', a: ['Electrons are smaller than photons', 'The waves of fast electrons are far shorter than light waves', 'It has better lenses'], right: 1, why: 'No wave can show details much finer than its wavelength. For light that is some hundred nanometres, for electrons a few picometres. Its lenses are in fact worse.' }, src: [S.debroglie, S.davisson, S.arndt, S.fein] },
  ],
}
export const rules: Part = {
  id: 'quantum-rules', title: 'The rules of quantum theory', line: 'What the waves mean, what may be known, and what a measurement does.',
  chapters: [
    { id: 'chance', title: 'A wave of chance', line: 'The wave does not say where the electron is. It says how likely it is to turn up there.', needs: ['matter-waves'], film: 'dot-by-dot', stand: 'tested',
      see: x`Send electrons one by one through two slits. Each makes a single dot. After thousands of them the dots form stripes. The stripes are the pattern of a wave that went through *both* slits. Each dot is a whole electron in *one* place.

What, then, is this wave? Is the electron smeared out? No, nobody has ever found half an electron. In 1926 Max Born saw what the wave tells us: chances. Where it is strong, the electron often turns up. Where it is zero, never.

That sounds harmless, like the weather forecast. But there is a huge difference. When we say *30 per cent chance of rain*, we mean that we do not know enough. Here, as far as anyone knows, there is nothing more to know. Two electrons prepared in exactly the same way land in different places, for no reason that anyone has found.

And it is not simply chance either. Chances only add up. The *waves* of chance can cancel each other: there are places where no electron lands although two ways lead there. Einstein never accepted that chance should be the last word. He does not play dice, he said of God. But the experiments have given him no help so far: nobody has found anything that decides the single case. But by strict rules.`,
      words: [['wave function', 'The wave that holds everything that can be known about a quantum system. Written ψ, “psi”.'], ['probability', 'How often something happens if it is repeated very many times.']],
      num: { eq: x`P=|\psi_1+\psi_2|^2`, say: x`$\psi_1$ and $\psi_2$ are the waves of the two ways. Add first, then square. $P$ is the chance.`, work: x`At a certain place each slit alone would give a chance of 1 in 100, so each wave has the size $0.1$. Where the crests meet: $(0.1+0.1)^2$ = {a:2}, four times as much as one slit. Where a crest meets a trough: $(0.1-0.1)^2$ = {b:1}. On average it is {c:2}, twice as much as one slit, as it should be.`, v: () => ({ a: 0.04, b: 0, c: 0.02 }) },
      maths: x`The wave function $\psi(\mathbf r,t)$ is a complex number in every place. **Born’s rule**: the probability of finding the particle in the volume $dV$ is $|\psi|^2dV$. Since it must be somewhere,

$$\int|\psi|^2\,dV=1$$

Each measurement gives one value. The average over many equal experiments is $\langle x\rangle=\int\psi^*x\,\psi\,dV$.

A common factor $e^{i\alpha}$ changes nothing. But the *difference* of phase between two parts is real and shows up as interference:

$$|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\,\text{Re}(\psi_1^*\psi_2)$$

This third term is what sets waves of chance apart from ordinary chances. If one keeps the usual rule for putting systems together, the numbers must be complex: a theory with real numbers only cannot give the same predictions for certain experiments with several entangled pairs (shown in 2021 and tested soon after).

For two particles $\psi(\mathbf r_1,\mathbf r_2)$ lives in six dimensions. So it is not a wave in ordinary space like sound. What it *is*, is still debated.`,
      how: 'The build-up dot by dot was filmed in 1989. The rule has been tested with three slits, too: there is no extra term beyond pairs, to better than one per cent.', limits: 'The theory gives the chances and says nothing about what decides the single case. Most physicists think that nothing does.',
      ask: { q: 'Radioactive atoms of one kind are exactly alike. One decays today, the other in a year. Why?', a: ['The first one was older', 'There is no reason known. Only the chance is fixed', 'It was shaken more'], right: 1, why: 'Atoms do not age. In every second each has the same chance of decaying, whatever its past.' }, src: [S.born, S.bach, S.tonomura] },

    { id: 'schrodinger', title: 'The equation of the waves', line: 'One equation tells how the waves of chance move. From it follow the steps of energy.', needs: ['chance', 'waves'], film: 'steps-of-energy', stand: 'tested',
      see: x`Newton gave the rule for how things move. What is the rule for waves of chance? Erwin Schrödinger found it at Christmas 1925, in the mountains.

What does it say? First: a wave that bends strongly has much energy of motion. Short waves, fast particles. Second: in every place, the energy of motion and the energy of the place together must make up the whole. In a deep place the wave bends more, in a high one less. In a place that is *too* high for the energy, it does not end at once but fades away.

Now lock the wave in. It has to die out on both sides. If you try some energy, it usually does not work: the wave shoots off to infinity on one side. Only for very special energies does it fit on both sides. Those are the steps. Nobody has put them in. They come by themselves, just as the notes of a string do.

From this one equation follow the colours of the atoms, the strength of steel, the green of leaves and the silicon in your computer. Solving it, though, is hard. For anything larger than hydrogen, computers are needed.`,
      words: [['Schrödinger’s equation', 'The rule for how a wave function changes.'], ['ground state', 'The lowest step. There is nothing below it.']],
      num: { eq: x`E_n=\frac{h^2}{8\,m\,w^2}\,n^2`, say: x`The steps of a particle of mass $m$ in a box of width $w$ with hard walls.`, work: x`An electron in a box of 1 nanometre: $E_1$ = {a:3} and $E_2$ = {b:3} electronvolts. The jump from 2 to 1 gives light of {l:3} nanometres, in the infrared. Make the box half as wide, and it is a quarter of that: {q:3} nanometres, in the ultraviolet.`, v: () => { const a = (H * H) / (8 * ME * 1e-18) / QE, l = ((H * C) / (3 * a * QE)) * 1e9; return { a, b: 4 * a, l, q: l / 4 } } },
      maths: x`In time:

$$i\hbar\,\frac{\partial\psi}{\partial t}=\hat H\psi=-\frac{\hbar^2}{2m}\nabla^2\psi+V\psi$$

One cannot derive it, but one can make it plausible: for $e^{i(kx-\omega t)}$ it gives $\hbar\omega=\hbar^2k^2/2m+V$, that is $E=p^2/2m+V$.

The equation is linear and keeps $\int|\psi|^2$ constant. If the energy is sharp, $\psi=\phi(x)e^{-iEt/\hbar}$, and $\hat H\phi=E\phi$ remains. Then $|\psi|^2$ does not change in time. The cloud of charge stands still, and so it does not radiate. (Why an atom on a higher step falls after a while is told in the chapter *Light in step*.) A sum of two steps swings with $\omega=(E_2-E_1)/\hbar$, exactly the frequency of the light that it gives off.

For the bowl $V=\tfrac12m\omega^2x^2$ one gets $E_n=\hbar\omega(n+\tfrac12)$. For $V=-e^2/4\pi\varepsilon_0r$ one gets $E_n=-13.6\,\text{eV}/n^2$.

Heisenberg had found the same theory a few months earlier in a quite different form, with tables of numbers. Both are equivalent.`,
      how: 'For hydrogen and helium the calculated steps agree with the measured ones to many digits (with small corrections from relativity).', limits: 'The equation holds for slow particles. For fast ones Dirac’s equation takes its place, and where particles are created, quantum field theory does.',
      ask: { q: 'Where do the steps of energy come from?', a: ['Schrödinger put them in', 'They appear because a locked-in wave fits only at certain energies', 'They come from the measuring device'], right: 1, why: 'A free electron has no steps. Only being locked in makes them.' }, src: [S.schrodinger, S.phys3] },

    { id: 'uncertainty', title: 'What cannot be known together', line: 'A sharp place and a sharp speed exclude each other. Not only for us: in nature itself.', needs: ['schrodinger'], film: 'never-at-rest', stand: 'tested',
      see: x`Sing a long, steady note. Everybody can say how high it is, but not *when* it was, because it lasted. Now clap your hands. The time is perfectly clear, but which note was it? None, or all at once.

It is the same with every wave. A short wave train has no clear wavelength. To make it short one has to add up many different ones. And a wave with a clear wavelength is long.

For matter waves the wavelength means the speed, more exactly the momentum. So an electron with a clear place has no clear speed, and one with a clear speed no clear place. That is Heisenberg’s uncertainty relation. It is often explained by saying that a measurement disturbs the electron. That happens, too. But it is not the point. The electron does not *have* both.

This has a wonderful consequence. Nothing can lie quite still in a place, for then both would be sharp. Even in the deepest cold atoms tremble. And no electron can sit in the nucleus: squeezed in so tightly, it would be far too fast. Uncertainty is what gives atoms their size, and you yours.`,
      words: [['uncertainty relation', 'The spread of the place times the spread of the momentum can never fall below a fixed value.'], ['zero-point motion', 'The trembling that remains even at absolute zero.']],
      num: { eq: x`\Delta x\,\Delta p\ge\frac{\hbar}{2}`, say: x`$\Delta x$ and $\Delta p$ are the spreads of place and momentum. $\hbar$ is $h/2\pi$, about $10^{-34}$ joule seconds.`, work: x`Lock an electron into an atom, 100 picometres wide ($\Delta x=5\times10^{-11}$ m). Then its speed is uncertain by at least {v:2} metres per second. For a grain of sand of a milligram, known to within a thousandth of a millimetre, it is {s:1} metres per second: nothing.`, v: () => ({ v: HBAR / 2 / 5e-11 / ME, s: HBAR / 2 / 1e-6 / 1e-6 }) },
      maths: x`Let $\hat A$ and $\hat B$ be two quantities, as operators that act on $\psi$. For place and momentum $\hat x=x$ and $\hat p=-i\hbar\,\partial_x$, and

$$[\hat x,\hat p]=\hat x\hat p-\hat p\hat x=i\hbar$$

In general, for the standard deviations in *any* state,

$$\Delta A\,\Delta B\ge\tfrac12\,|\langle[\hat A,\hat B]\rangle|$$

The proof uses only the Cauchy–Schwarz inequality. Equality for $x$ and $p$ holds just for Gaussian packets.

An estimate for the hydrogen atom: $E(r)\approx\dfrac{\hbar^2}{2mr^2}-\dfrac{e^2}{4\pi\varepsilon_0r}$. The first term is the price for being locked in. The minimum lies at $r=a_0$ with $E=-13.6$ eV.

For energy and time there is a similar relation, but with another meaning: a state that lives only for the time $\tau$ has an energy that is blurred by about $\hbar/\tau$. That is why very short-lived particles have no sharp mass.`,
      how: 'Helium does not freeze at normal pressure, even close to absolute zero: its zero-point motion is too strong. With light one can today reduce the spread of one quantity at the expense of the other; gravitational-wave detectors use it.', limits: 'The relation is a theorem within quantum theory. It has never been broken in an experiment.',
      ask: { q: 'With an ever better microscope, could one determine place and speed of an electron both exactly?', a: ['Yes, in principle', 'No, because no state exists in which both are sharp', 'Yes, but only in a vacuum'], right: 1, why: 'The limit does not lie in the microscope. What does not exist cannot be measured.' }, src: [S.heisenberg, S.kennard, S.phys3] },

    { id: 'tunnelling', title: 'Through the wall', line: 'A wave does not stop at once where it is forbidden. So particles get through walls.', needs: ['schrodinger'], film: 'thin-wall-sloshing', stand: 'tested',
      see: x`Roll a ball against a hill that is too high for it. It comes back, every time. An electron does not always come back. Sometimes it is suddenly on the other side, although it never had the energy to get over the top.

You already know why. At the wall, the wave does not end at once. It fades away, quickly but not immediately. If the wall is thin, a little of it is left at the back. And a little wave means: a little chance.

We call it tunnelling, although nobody digs a tunnel. It is no rare curiosity. The Sun lives on it: its protons are far too slow to get over the electric wall between them. They get through it, very seldom, and even then they hardly ever stay together, because one of them must turn into a neutron at that very moment. That is why the Sun burns so slowly. Some atomic nuclei throw out a part of themselves in this way, after seconds or after thousands of millions of years. And the memory in your phone stores its data by letting electrons tunnel through a thin layer.

For large things the chance is not zero either. But you would have to run against a wall for much longer than the universe has existed.`,
      words: [['tunnelling', 'Passing through a wall for which the energy is not enough.']],
      num: { eq: x`P\approx e^{-2\kappa d},\qquad\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}`, say: x`$d$ is the thickness of the wall, $V-E$ the energy that is missing.`, work: x`An electron lacks 4 electronvolts, as at the surface of a metal. Then $\kappa$ = {k:3} per nanometre. A gap of 0.5 nanometres lets {a:2} through, one of 0.6 nanometres only {b:2}. One tenth of a nanometre more, and it is {r:2} times less. This is how a tunnelling microscope feels single atoms.`, v: () => { const k = (Math.sqrt(2 * ME * 4 * QE) / HBAR) * 1e-9; return { k, a: Math.exp(-2 * k * 0.5), b: Math.exp(-2 * k * 0.6), r: Math.exp(2 * k * 0.1) } } },
      maths: x`In a region with $V>E$ Schrödinger’s equation has the solutions $e^{\pm\kappa x}$ instead of $e^{\pm ikx}$. Matching value and slope at both edges of a rectangular wall gives the exact result

$$T=\left[1+\frac{V^2\sinh^2\kappa d}{4E(V-E)}\right]^{-1}\approx\frac{16E(V-E)}{V^2}\,e^{-2\kappa d}$$

For a wall of any shape, $T\sim\exp\!\big(-2\int\kappa(x)\,dx\big)$.

Gamow applied this to alpha decay. The wall is the electric repulsion, $V=2Ze^2/4\pi\varepsilon_0r$, from the edge of the nucleus to the point where $V=E$. For the half-life one gets $\ln t_{1/2}\approx a+bZ/\sqrt E$. Between $E=4.2$ and 9 MeV the half-lives differ by 24 powers of ten, and the formula hits them.

With two wells side by side, the levels split by $\Delta E\sim e^{-\kappa d}$, and the particle sloshes between them with the period $h/\Delta E$.`,
      how: 'The tunnelling microscope shows single atoms on surfaces. The laws of alpha decay were explained in 1928, the first success of quantum theory with nuclei.', limits: 'How long the passage itself takes is surprisingly hard to say and is still a matter of debate, because it depends on what one calls time here.',
      ask: { q: 'You make the wall twice as thick. What happens to the chance of getting through?', a: ['It halves', 'It is squared: from 1 in 1,000 to about 1 in 1,000,000', 'It stays the same'], right: 1, why: 'The wave shrinks by the same factor in each layer. Two layers multiply.' }, src: [S.gamow, S.ammonia, S.phys3] },

    { id: 'superposition', title: 'Both at once', line: 'If two states are possible, their sum is possible, too. It is a state of its own.', needs: ['chance'], film: 'mix-twice', stand: 'tested',
      see: x`Waves can be added. If one wave goes through the left slit and the other through the right one, then the sum of both is also a wave. So if *left* is possible and *right* is possible, then *left plus right* is possible. This is called superposition, and it is the heart of the matter.

What does it mean? Not that the electron is here and we do not know it. Not that it is half here and half there either. It is a new kind of state for which our language has no word, because nothing we can touch behaves like this.

How do we know that it is not simply a lack of knowledge? Look at the film. A quantum bit is a thing with just two states, called 0 and 1. A short pulse turns a sure 0 into *0 plus 1*, and both are equally likely. If it were secretly already one of the two, a second pulse of the same kind would again give pure chance. But it gives 0, every time. The two parts were *both* there, and they cancelled each other at 1.

So here is the test: whoever has merely forgotten something gets no interference. Whoever gets interference has not merely forgotten something.`,
      words: [['superposition', 'A sum of states that is itself a state.'], ['qubit', 'The smallest quantum thing: a system with two states, and all superpositions of them.']],
      num: { eq: x`|\psi\rangle=a\,|0\rangle+b\,|1\rangle`, say: x`$a$ and $b$ are the sizes of the two waves, with $a^2+b^2=1$. The chance of finding 0 is $a^2$.`, work: x`With $a=0.6$ and $b=0.8$ one finds 0 in {p:2} and 1 in {q:2} of all cases. After one such pulse, $a'=(a+b)/\sqrt2$ and $b'=(a-b)/\sqrt2$: the chance of 0 is now {r:2}. If the qubit had already been 0 or 1, it would be exactly 0.5.`, v: () => ({ p: 0.36, q: 0.64, r: 1.4 ** 2 / 2 }) },
      maths: x`The states of a system form a **vector space** with an inner product, a Hilbert space. $|\psi\rangle$ is a vector of length 1. Quantities that can be measured are Hermitian operators, their eigenvalues are the possible results, and the chance of the result $a_n$ is $|\langle a_n|\psi\rangle|^2$.

The wave function is just one way of writing the vector: $\psi(x)=\langle x|\psi\rangle$. In another basis the same state looks quite different. *Whether something is a superposition depends on the question*: $|0\rangle$ is not one with regard to 0 and 1, but with regard to $|\pm\rangle=(|0\rangle\pm|1\rangle)/\sqrt2$ it is.

The difference between a superposition and mere ignorance is shown by the **density matrix**:

$$\rho_{\text{sup}}=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad\rho_{\text{mix}}=\tfrac12\begin{pmatrix}1&0\\0&1\end{pmatrix}$$

On the diagonal stand the chances, equal in both. Off the diagonal stands the ability to interfere.`,
      how: 'Superpositions have been made with atoms half a metre apart, with currents that run clockwise and anticlockwise at once, and with sapphire crystals of some 16 millionths of a gram.', limits: 'Why we never see everyday things in superposition is partly explained by their contact with the surroundings, and partly still open.',
      ask: { q: 'How does one tell a superposition from a state that is merely unknown?', a: ['By looking once', 'By interference in a further step', 'One cannot'], right: 1, why: 'A single look gives a single result in both cases. Only when the two parts are brought together again does the difference show.' }, src: [S.phys3, S.feynman] },

    { id: 'spin', title: 'The simplest question', line: 'A turning that has only two answers, up or down, however you ask.', needs: ['superposition', 'turning', 'magnetism'], film: 'only-up-or-down', stand: 'tested',
      see: x`Electrons are tiny magnets. As if they were turning, like little tops with a charge. But nothing turns: an electron, as far as we know, is a point. It has the *amount* of turning without the turning. That is called spin.

If you ask an ordinary magnet needle how strongly it points upwards, you can get any answer: fully, half, not at all. Ask an electron, and there are only two: up, or down. Never anything between. Turn your device sideways, and you get right or left. Again only two.

That is unlike anything we know. But look: we have seen it before. A photon that meets a filter also has only two answers, through or not. And the rule for the chances is almost the same.

Spin is the best place to learn quantum theory. No wave in space, no difficult equation. One question, two answers, and the chance depends on the angle. Everything strange about the theory is already there. And it is of great use: magnets, hard discs and the scanners in hospitals all live on it.`,
      words: [['spin', 'The built-in turning of a particle. For an electron it has two answers: up and down.']],
      num: { eq: x`P(\text{up})=\cos^2\frac{\theta}{2}`, say: x`An electron was found up. $\theta$ is the angle by which the next magnet is turned.`, work: x`At 60 degrees the chance of up is {a:2}, at 90 degrees {b:2}, at 120 degrees {c:2}, at 180 degrees {d:1}.`, v: () => ({ a: 0.75, b: 0.5, c: 0.25, d: 0 }) },
      maths: x`Spin ½ is described by the **Pauli matrices**, $\mathbf S=\tfrac\hbar2\boldsymbol\sigma$:

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\ \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\ \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

Each has the eigenvalues $\pm1$: two answers. Along the direction $\mathbf n$ one measures $\mathbf n\cdot\boldsymbol\sigma$, again with $\pm1$. The state *up along* $\mathbf n$ is

$$|\mathbf n\rangle=\cos\tfrac\theta2\,|{\uparrow}\rangle+e^{i\varphi}\sin\tfrac\theta2\,|{\downarrow}\rangle$$

A turn by the angle $\alpha$ is $e^{-i\alpha\sigma/2}$. At $\alpha=360°$ this is $-1$: the state changes its sign. Only after 720° is everything as before. In 1975 this was seen with neutrons, by turning one of two interfering beams.

In general spin comes in the steps $0,\tfrac12,1,\tfrac32\dots$ with $2s+1$ answers. That there are such half steps follows from the geometry of rotations in three dimensions. In Dirac’s equation the spin of the electron comes out by itself.`,
      how: 'Stern and Gerlach saw the two spots in 1922. The strength of the electron’s magnetism is one of the most precisely measured numbers of all: about 12 digits agree with the theory.', limits: 'The picture of a turning ball is only a help. A ball the size of an electron would have to turn faster than light at its edge.',
      ask: { q: 'An electron was found up. Now it is asked by a magnet that stands on its head (180°). What does it answer?', a: ['Up or down, half and half', 'Certainly down', 'Certainly up'], right: 1, why: 'Up seen from below is down. Here the answer is certain. Only for directions in between does chance come in.' }, src: [S.stern, S.phys3, S.feynman] },

    { id: 'measurement', title: 'To ask is to change', line: 'A measurement does not simply read off. Afterwards the thing is what the answer said.', needs: ['spin', 'polarisation'], film: 'forgotten-answer', stand: 'tested',
      see: x`We usually think: things have properties, and measuring means finding them out. The table is one metre long whether I measure it or not.

Now take an electron that has just answered *up*. Ask it again: up. Again: up. Good, so it is up. Now ask sideways. It says *right*. Ask sideways again: right. So it is up and right?

Then ask again whether it is up. And it says: down. Or up, half and half. The first answer is worth nothing any more.

So it was not *up and right*. When it became *right*, it ceased to be *up*. The two properties cannot exist together. It is not that we are clumsy. There is no state in which both are fixed, just as no sound is both a short click and a pure note.

This is the greatest difference between the quantum world and ours: **questions do not leave the world as it is, and their order matters.** Physicists say: measuring takes the state to one of the possible answers. How this happens, whether something really jumps there, is something they have been arguing about for a hundred years.`,
      words: [['measurement', 'A question put to a quantum system. It gives one of the possible answers, and in general the system is changed.'], ['collapse', 'The jump from a superposition to the state that fits the answer.']],
      num: { eq: x`P=\tfrac12\cdot\tfrac12`, say: x`Behind an *up* magnet and a sideways one that lets only *right* pass, the chance of finding *down* is ½ (for right) times ½ (for down).`, work: x`Of 1,000 atoms that are up, none passes a *down* test: {a:1}. Put the sideways question in between, and {b:3} get through. If you ask in many small steps instead, each turned by 180°/10, $\cos^2(9°)$ to the power of 10 makes it {c:3}: with gentle questions one can lead a state round.`, v: () => ({ a: 0, b: 250, c: 1000 * Math.cos((9 * Math.PI) / 180) ** 20 }) },
      maths: x`The textbook rule (von Neumann, Lüders): if the result $a_n$ is found, then

$$|\psi\rangle\ \to\ \frac{P_n|\psi\rangle}{\sqrt{\langle\psi|P_n|\psi\rangle}}$$

with $P_n$ as the projection onto the states with this answer. Two quantities can be sharp together in every one of their answers if and only if their operators commute. For spin, $[\sigma_x,\sigma_z]=-2i\sigma_y\ne0$.

So there are two rules for how states change. Between measurements: Schrödinger’s equation, smooth, reversible, without chance. During a measurement: a jump, with chance, irreversible. But the measuring device consists of atoms, too, and should follow the first rule. If one applies it, no jump comes out but a superposition of *device shows up* and *device shows down*. This contradiction is the **measurement problem**.

If one asks the same question very often in quick succession, the state cannot get away from the answer: the *quantum Zeno effect*. It has been seen with ions in a trap in 1990.

There are also weak measurements that disturb little and tell little.`,
      how: 'Rows of magnets or filters show it directly. With single ions one can today watch the jumps live: light on, light off.', limits: 'The rules work without any known exception. What a measurement is, and where the border to the everyday world lies, the theory does not say.',
      ask: { q: 'An electron has answered: up, right, up. What do you know for certain now?', a: ['It is up and right', 'It is up, and right is open again', 'Nothing'], right: 1, why: 'Only the last answer counts. It has wiped out the one that does not go with it.' }, src: [S.stern, S.phys3, S.zurek] },

    { id: 'phase', title: 'The hidden hand', line: 'Besides the chances, every state has a direction you cannot see. It decides about everything.', needs: ['measurement'], film: 'arrow-on-a-ball', stand: 'tested',
      see: x`Two qubits, both with a chance of one half for 0 and for 1. Are they the same? You measure a thousand of each kind and find no difference. And yet they can be opposites.

What differs is the phase. Each of the two waves has, besides its size, something like the hand of a clock. For each hand alone it does not matter where it points. But whether the two hands point the same way or opposite ways decides what comes out when the waves are brought together: bright or dark, certainly 0 or certainly 1.

All states of a qubit can be drawn on a ball. How far up or down the arrow points tells the chances. In which direction round the equator it points is the phase. Most of the ball is invisible to the simple question 0 or 1. You have to ask from another side.

This hidden hand is no trifle. It is what makes the stripes. It is what a quantum computer calculates with. And at the very end of this path you will see that all the forces of nature hang on it.`,
      words: [['relative phase', 'How two parts of a wave stand to each other. It shows only when they meet.']],
      num: { eq: x`P_0=\cos^2\frac{\varphi}{2}`, say: x`Two equal waves meet with the phase difference $\varphi$. $P_0$ is the chance of finding 0 after a further pulse.`, work: x`In step ($\varphi=0$): {a:1}. A quarter turn off: {b:2}. Opposite: {c:1}. All three had the same chances before the pulse. A clock of this kind (caesium, 9,192,631,770 turns of the phase a second) defines the second.`, v: () => ({ a: 1, b: 0.5, c: 0 }) },
      maths: x`A step with the energy $E$ turns its phase as $e^{-iEt/\hbar}$. In a superposition of two steps the relative phase therefore grows by

$$\varphi(t)=\frac{(E_1-E_0)\,t}{\hbar}$$

On the Bloch ball the arrow $\mathbf r$, with $\rho=\tfrac12(1+\mathbf r\cdot\boldsymbol\sigma)$, goes round the axis. That is precession, the principle of magnetic resonance and of all atomic clocks: a first pulse tips the arrow to the equator, then one waits, a second pulse turns the phase into a chance (*Ramsey’s method*).

Pulses that turn the ball are the gates of the quantum computer: $X=\sigma_x$ a half turn about $x$, $H=(\sigma_x+\sigma_z)/\sqrt2$, $T=\text{diag}(1,e^{i\pi/4})$. From these and one gate for two qubits every calculation can be built.

A phase can also arise from geometry. If the arrow is led round a closed loop, the state picks up half the area enclosed (*Berry’s phase*).`,
      how: 'Atomic clocks compare phases with an accuracy of 18 digits. Magnetic resonance scanners read the phase of the protons in your body.', limits: 'The phase of a whole system cannot be seen even in principle. Only differences have a meaning. We shall take this very seriously later.',
      ask: { q: 'Two states give 0 and 1 half and half. Can they still be completely different?', a: ['No', 'Yes, if their phases are different', 'Only if they are of different size'], right: 1, why: 'A further pulse can turn the one into certainly 0 and the other into certainly 1.' }, src: [S.phys3, S.feynman] },

    { id: 'watching', title: 'When the world looks', line: 'Everything that leaves a trace destroys the interference. That is why the world looks definite.', needs: ['phase', 'entropy'], film: 'watching-spoils', stand: 'tested',
      see: x`If you watch at the slits which way the electron goes, the stripes vanish. It sounds as if the electron noticed that it was being watched. But no consciousness is needed for that. A single photon that bounces off is enough. As soon as there is a trace *anywhere* of which way it was, the two parts can no longer cancel.

Now think of a chair. Every second it is hit by countless photons and air molecules. Each carries off a trace: the chair is here. A superposition of *here* and *there* would be betrayed in an unimaginably short time. This is called decoherence. It answers the old question why we do not see any strange things in everyday life. As far as anyone knows, the quantum world does not stop at a certain size. It is only that large things cannot keep secrets.

In 1935 Schrödinger imagined a cat in a box whose life hangs on one radioactive atom. If the atom has both decayed and not decayed, is the cat both dead and alive? It was meant as a warning. Decoherence explains why we never see such a cat. But why do we find *one* of the two, and this one? On that the answer is silent.`,
      words: [['decoherence', 'The loss of interference because the surroundings learn something about the system.']],
      num: { eq: x`D^2+V^2\le1`, say: x`$D$ says how surely one can tell the way (0 to 1), $V$ how clear the stripes are (0 to 1).`, work: x`If one can tell the way with $D=0.6$, at most $V$ = {a:2} is left. With $D=0.99$ it is only {b:2}. If each of 100 air molecules betrays only a little, so that $V$ falls to 0.9 each time, $0.9^{100}$ = {c:1} remains.`, v: () => ({ a: 0.8, b: Math.sqrt(1 - 0.99 ** 2), c: 0.9 ** 100 }) },
      maths: x`System and surroundings become entangled:

$$(a|L\rangle+b|R\rangle)\,|e_0\rangle\ \to\ a|L\rangle|e_L\rangle+b|R\rangle|e_R\rangle$$

If one looks at the system alone, one has to sum over the states of the surroundings:

$$\rho=\begin{pmatrix}|a|^2&ab^*\langle e_R|e_L\rangle\\a^*b\langle e_L|e_R\rangle&|b|^2\end{pmatrix}$$

The more different the traces, the smaller $\langle e_R|e_L\rangle$, and the off-diagonal terms vanish. For things that scatter many photons or molecules this happens with the rate $\Lambda(\Delta x)^2$. Joos and Zeh estimated in 1985 for a grain of dust of 10 micrometres in ordinary air $\Lambda\sim10^{36}$ per second and square centimetre. This holds as long as $\Delta x$ is smaller than the wavelength of the molecules, some $10^{-11}$ metres. Farther apart, a single hit is enough, and there are about $10^{18}$ a second. That leaves $10^{-18}$ seconds.

Which states survive? Those that the surroundings *measure*: usually places, because forces depend on the place. The surroundings make many copies of this information. So all of us see the same chair (*quantum Darwinism*).

But $\rho$ now looks like mere ignorance (a *mixed state*) without being it. The whole is still a superposition.`,
      how: 'In 1996 Haroche’s group in Paris watched a small “cat” of a few photons lose its interference, step by step, as calculated. The hotter the molecules in the Vienna experiment, the weaker their stripes.', limits: 'Decoherence turns *and* into something that looks like *or*. Why one result becomes real is the open rest of the measurement problem.',
      ask: { q: 'Which is easier to keep in a superposition?', a: ['A single atom in a good vacuum', 'A grain of dust in the air', 'A cat'], right: 0, why: 'The fewer traces it leaves, the longer it lasts. Single ions have kept a superposition for more than an hour.' }, src: [S.zurek, S.bach, S.arndt] },

    { id: 'entanglement', title: 'Entangled', line: 'Two things can have one state together, although neither has one alone.', needs: ['watching'], film: 'same-question', stand: 'tested',
      see: x`Imagine two coins with a strange property. Toss one here and one on the Moon. Each shows heads or tails, quite by chance. But whenever one shows heads, the other shows tails. Every time.

With coins this does not exist. With electrons and photons it does. If two of them come from the same source, they can have a state *together* in which only this is fixed: they are opposite. What each of them is on its own is not fixed. Not unknown: not fixed.

This is called entanglement. If both are asked, their answers fit together, however far apart they are and whichever is asked first. Does something fly from one to the other, faster than light? Nothing that could be used. Each side sees only chance. Only when both compare their lists, by telephone, do they see the connection.

Einstein found this unbearable and spoke of spooky action at a distance. He was convinced: the coins were agreed from the start. Each carries its answer secretly with it. That sounds entirely reasonable. In the next chapter we shall put it to the test.`,
      words: [['entangled', 'Two or more things that share one state, although none has a state of its own.']],
      num: { eq: x`P(\text{same})=\sin^2\frac{\theta}{2}`, say: x`Two electrons of an entangled pair are asked by magnets that differ by the angle $\theta$. $P$ is the chance that both give the same answer.`, work: x`At 0 degrees they never agree: {a:1}. At 60 degrees in {b:2} of the cases, at 90 degrees in {c:2}, at 180 degrees always. But each side alone finds up in exactly half of the cases, whatever the other does.`, v: () => ({ a: 0, b: Math.sin(Math.PI / 6) ** 2, c: 0.5 }) },
      maths: x`The states of two systems together live in the *product* of the two spaces. Most of them cannot be written as (state of A)(state of B). The simplest example is the **singlet**

$$|\Psi^-\rangle=\tfrac1{\sqrt2}\big(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle\big)$$

It looks the same in every direction: whatever axis one takes, the answers are opposite. For one particle alone $\rho_A=\tfrac12\mathbb 1$ remains: complete ignorance, although everything is known about the whole. The entropy of the part, $S=-\text{Tr}\,\rho_A\log_2\rho_A=1$ bit, measures the entanglement.

**No messages.** Whatever A does, turning or measuring, acts only on A’s part. As long as B does not know the results of A, $\rho_B$ stays the same. This is a theorem.

**No copies.** A machine that copies any state, $|\psi\rangle|0\rangle\to|\psi\rangle|\psi\rangle$, cannot exist, because the left side is linear in $\psi$ and the right side is not. If it could, one could send messages with entangled pairs after all. The theory protects itself.

For $n$ qubits the state needs $2^n$ numbers. With 300 of them that is more than there are atoms in the visible universe.`,
      how: 'A satellite has sent entangled photons to two ground stations 1,200 kilometres apart. The answers were linked as calculated.', limits: 'Entanglement is easily destroyed: every contact with the surroundings entangles these, too, and the pair loses its secret.',
      ask: { q: 'Can one use an entangled pair to send news instantly?', a: ['Yes, by choosing one’s own answer', 'No, because nobody can choose the answer', 'Yes, but only over short distances'], right: 1, why: 'Each side gets pure chance. The connection shows only when both lists are compared, and for that one needs an ordinary message.' }, src: [S.epr, S.phys3] },

    { id: 'bell', title: 'The proof that nothing was agreed', line: 'A simple bet decides between Einstein and quantum theory. Nature has decided.', needs: ['entanglement'], film: 'bells-bet', stand: 'tested',
      see: x`For thirty years it was considered a matter of taste. Are the answers fixed from the start and only hidden from us? Or are they really not there until someone asks? It seemed that nobody could ever find out.

Then, in 1964, John Bell, who worked at CERN on accelerators and thought about such things in his free time, had an idea. If the two particles agreed on their answers beforehand, one can tell by *how often* they agree when they are asked *different* questions.

It is like an exam. Two pupils are asked in separate rooms. If they are always asked the same, they can agree on answers beforehand. But if the questions differ and are chosen only at the last moment, then no agreement however clever gets beyond a certain score. Pure counting, no physics needed. In the usual version the limit is 2.

Quantum theory predicts 2.83. It has been measured many times, with ever fewer excuses left. The result is always above 2, and in the best experiments 2.8.

So there was no agreement. The world is not made of things that each carry their properties with them, quite independent of the rest. This is perhaps the deepest thing that physics has found out about the world.`,
      words: [['Bell’s inequality', 'A limit that no agreement made beforehand can exceed. Quantum theory exceeds it.'], ['hidden variables', 'Imagined secret notes in each particle that fix its answers.']],
      num: { eq: x`S=E(a,b)-E(a,b')+E(a',b)+E(a',b')\ \le 2`, say: x`$E$ is the average product of the two answers ($+1$ if they agree, $-1$ if not) for the settings $a,a'$ on the left and $b,b'$ on the right. For $S$ its size counts.`, work: x`Quantum theory: $E=-\cos$ of the angle between the magnets. With 0°, 90° and 45°, 135°, each of the four parts contributes $\cos45°$ = {a:3}, all with the same sign. Together {s:3}.`, v: () => ({ a: Math.SQRT1_2, s: 2 * Math.SQRT2 }) },
      maths: x`Assume that the answers are functions $A(a,\lambda)=\pm1$ and $B(b,\lambda)=\pm1$, where $\lambda$ stands for anything the particles carry with them. That $A$ does not depend on $b$ is **locality**. With any distribution $p(\lambda)$, chosen independently of $a$ and $b$,

$$S=\int p(\lambda)\big[A(a)\{B(b)-B(b')\}+A(a')\{B(b)+B(b')\}\big]d\lambda$$

For each $\lambda$ one curly bracket is 0 and the other $\pm2$. Hence $|S|\le2$.

In quantum theory $|S|\le2\sqrt2$ (**Tsirelson’s** bound). Why not more? One can imagine worlds in which $S=4$ without messages being possible. What singles out $2\sqrt2$ is a topic of research today.

What must one give up? *Locality*, as in Bohm’s theory; or that measurements have one definite result, as in the many-worlds view; or the independence of the settings from $\lambda$, which would mean that everything, including the choice of the experimenters, was fixed in a conspiracy. In the usual reading one gives up that properties exist before they are measured.

The same proof is of practical use: a key for secret messages whose security rests on $S>2$.`,
      how: 'Freedman and Clauser 1972, Aspect 1982, and in 2015 three groups without the last loopholes. In 2016 more than 100,000 people around the world supplied the random settings by playing a game.', limits: 'Bell excludes all *local* theories in which something the particles carry fixes the answers, or even just their chances. Which of the remaining views is right, experiments have not been able to decide.',
      ask: { q: 'Why must the questions be chosen only at the last moment?', a: ['To make it more exciting', 'So that no signal can tell one side what is asked on the other', 'Because the devices are slow'], right: 1, why: 'Otherwise one could say that the two sides had arranged themselves secretly. In 2015 there was no time for that, even at the speed of light.' }, src: [S.bell, S.chsh, S.aspect, S.hensen] },

    { id: 'meaning', title: 'What does it all mean?', line: 'Everyone calculates in the same way. What it says about the world, they do not agree on.', needs: ['bell'], film: 'one-electron-two-slits', stand: 'open',
      see: x`Quantum theory has passed every test for a hundred years. Phones, solar cells and medical scanners are built with it. And yet physicists do not agree on what it *says*. This is not a weakness that one must hide. It is one of the most exciting questions there are.

**The wave is only a tool.** It describes what we may expect, not what is. When we learn something, it changes, like odds in a bet. Bohr’s view was something like this. Critics ask: what then is really there?

**All of it is real, all the time.** The wave never jumps. When we measure, both results happen, and we ourselves are in both. Each branch knows nothing of the other. This is the *many-worlds* view. Critics ask what a chance of 30 per cent then means.

**There are particles after all.** They have places and are guided by a wave. The price: what happens here depends directly on what is there. This is Bohm’s theory.

**The equation is not quite right.** Large things really do jump, by themselves. This one can be tested, and it is being tested.

Which is right? Nearly everything speaks for unseen matter, but nobody has caught it. All of them give the same numbers for everything measured so far, or nearly so. When somebody says that it has long been settled, be sceptical.`,
      words: [['interpretation', 'A view of what the mathematics of a theory says about the world.'], ['many worlds', 'The view that all results of a measurement happen, in branches that do not notice each other.']],
      num: { eq: x`\psi_{\text{before}}\ \xrightarrow{\ ?\ }\ \text{one result}`, say: x`The wave before the measurement is calculated in the same way by all. The arrow with the question mark is what the views differ on. The question mark is what the views differ on.`, work: x`Theories with real jumps assume a rate of about $10^{-16}$ per second for each particle. A single one then jumps once in {a:1} years: never noticed. A thing with $10^{23}$ particles jumps {b:1} times a second. So between an atom and a cat there would be a border, and one can look for it.`, v: () => ({ a: 1e16 / 3.156e7, b: 1e7 }) },
      maths: x`The core of the problem in three statements that cannot all be true (Maudlin 1995):

1. The wave function is a complete description of a system.
2. It always follows Schrödinger’s linear equation.
3. Measurements have single, definite results.

**Give up 1**: Bohm. Besides $\psi=Re^{iS/\hbar}$ there are places $\mathbf X$ with $\dot{\mathbf X}=\nabla S/m$. If they are distributed as $|\psi|^2$ at one time, they always are, and all predictions agree with the usual ones.

**Give up 2**: Ghirardi, Rimini and Weber. An additional term makes $\psi$ shrink to about $10^{-7}$ m with a rate that grows with the number of particles. It also produces a little heat, and precise experiments have already excluded parts of the possible values.

**Give up 3**: Everett 1957. Only $\psi$ and equation (2). *Results* are relative to the state of the observer. Decoherence explains why the branches do not notice each other. To derive $|\psi|^2$ as a chance from it is disputed.

Others, such as Bohr, relational or information-based views (QBism), question statement 1 in another way: $\psi$ does not describe the system but what someone can say about it.`,
      how: 'Bell’s theorem has thinned out the field: every view must give up something natural. Experiments with ever larger molecules and crystals test theories with real jumps.', limits: 'This whole chapter is a limit. The predictions of the theory do not depend on it.',
      ask: { q: 'Which experiment could distinguish between the many-worlds view and Bohm’s theory?', a: ['The double slit', 'None that anyone knows: both give the same predictions', 'Bell’s experiment'], right: 1, why: 'Both were built so as to give the results of ordinary quantum theory. Only theories that change the equation can be tested against it.' }, src: [S.everett, S.bohm, S.zurek, S.bell] },
  ],
}
