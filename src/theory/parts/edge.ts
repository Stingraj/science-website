import { C, G, HBAR, KB, M_SUN, QE, YEAR } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export default {
  id: 'edge', title: 'The edge of knowledge', line: 'What the sky tells us that no theory yet explains.',
  chapters: [
    { id: 'big-bang', title: 'A hot beginning', line: 'The universe was once dense, hot and nearly the same everywhere. We can still see its glow.', needs: ['curvature', 'standard-model', 'entropy'], film: 'everything-moves-away', stand: 'tested',
      see: x`Einstein’s equation has a surprising consequence: a universe full of matter cannot stand still. It must grow or shrink. He did not like that and built in an extra term to stop it. Then it was seen that the distant galaxies are moving away from us, the farther the faster. Space is growing.

Follow it backwards, and everything gets denser and hotter. The Big Bang was not an explosion *in* space. It was everywhere, also where you are sitting now. It means nothing more than: once it was hot and dense all over.

Is that only an idea? No. There are three witnesses. First, the expansion itself. Second, the glow. When the universe was 380,000 years old, it became transparent, and the light from that time is still on its way. It comes from all directions, by now cooled to 2.7 degrees above absolute zero. Third, the mixture. In the first minutes helium was baked from hydrogen, and calculation says: a quarter of the mass. Exactly that is found in the oldest clouds of gas.

What was at the very beginning? Our equations reach back to a tiny fraction of a second. For time zero they give infinity. That means: there we know nothing.`,
      words: [['expansion', 'Space itself grows, and the distances between far galaxies with it.'], ['cosmic microwave background', 'The oldest light: the glow of the hot young universe, now at 2.7 kelvin.']],
      num: { eq: x`v = H_0\,d`, say: x`$v$ is the speed at which a galaxy at the distance $d$ moves away, $H_0$ the Hubble constant, about 68 kilometres per second for each megaparsec (3.26 million light years).`, work: x`A galaxy at 100 megaparsecs moves away with {v:2} kilometres per second. If the speed had always been the same, all would have been together $1/H_0$ ago: {t:3} years. By chance this is close to the true age of 13.8 thousand million years. The glow, 3,000 kelvin when it set out, has cooled by a factor of {z:4}.`, v: () => ({ v: 6800, t: 3.0857e22 / 68e3 / YEAR, z: 2970 / 2.7255 }) },
      maths: x`Assume that the universe is the same in all places and directions on the large scale. Then the metric is $ds^2=c^2dt^2-a(t)^2(\dots)$, and only the scale factor $a(t)$ is open. Einstein’s equation gives **Friedmann’s** equation

$$H^2=\Big(\frac{\dot a}a\Big)^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}$$

Matter thins out as $a^{-3}$, radiation as $a^{-4}$ (because its waves are stretched as well), $\Lambda$ not at all. So radiation ruled first, for some 50,000 years, then matter, and for a few thousand million years now $\Lambda$. The temperature goes as $T\propto1/a$; in the first seconds $T\approx10^{10}\,\text{K}\,/\sqrt{t/\text{s}}$.

After one second the weak force falls behind the expansion. The ratio of neutrons to protons freezes at about 1:6 and drops to 1:7 by decay. Nearly all neutrons end up in helium: mass share $2\cdot\frac17/(1+\frac17)=25$ per cent.

The glow is the same in all directions to within 1 part in 100,000. How do regions know of each other that could never have exchanged light? **Inflation**, a very brief, enormous stretching at the start, would explain it, together with the tiny irregularities: they would be quantum fluctuations drawn large. Their pattern fits. But there is no direct proof of inflation.`,
      how: 'Arno Penzias and Robert Wilson found the glow in 1965 as a noise in their antenna that would not go away. They had even suspected pigeon droppings.', limits: 'Of lithium, the calculation gives about three times as much as is found in old stars. And two ways of measuring the expansion today give about 67 and 73. Whether that is an error or something new is being argued about.',
      ask: { q: 'Where did the Big Bang take place?', a: ['At the centre of the universe', 'Everywhere at once', 'In our galaxy'], right: 1, why: 'All of space was hot and dense. There is no centre from which everything flew apart.' }, src: [S.penzias, S.plancksat] },

    { id: 'structure', title: 'From ripples to galaxies', line: 'Tiny unevenness at the start, and gravity, which makes the rich richer.', needs: ['big-bang', 'chaos'], film: 'universe-grew-a-web', stand: 'tested',
      see: x`The young universe was almost perfectly smooth. In the glow one place differs from the next by only one part in a hundred thousand. Today there are galaxies here and yawning emptiness there. How did the one become the other?

Gravity did it, with the help of matter that nobody sees. Where there was a trace more matter, it pulled a trace more strongly. So more came, and so it pulled still more. Over thousands of millions of years, a delicate pattern became a web: sheets, threads, and at the knots the clusters with their thousands of galaxies.

And where did the first ripples come from? Here is one of the boldest thoughts in science. Remember: fields tremble, even in empty space. If the universe was stretched enormously in its first moment, this trembling was stretched along with it, from far smaller than an atom to larger than a galaxy. Then all galaxies would be quantum fluctuations drawn large.

It would mean: that you are here, in this place and not elsewhere, goes back to a throw of the dice by the quantum field. The pattern fits this very well. But it has not been proved.`,
      words: [['cosmic web', 'The pattern of threads and voids in which the galaxies lie.'], ['inflation', 'A supposed, extremely fast stretching of space in the first moment. Not proved.']],
      num: { eq: x`\delta\propto a`, say: x`$\delta$ says by what share a region is denser than the average, $a$ how much space has grown. As long as $\delta$ is small and matter rules, the one grows as the other.`, work: x`From the glow until today space has grown {z:4} times. Ripples of 1 in 100,000 would have become {d:1}, that is, 1 per cent. That is far too little for galaxies! Unless something had begun to clump *earlier*, something that light does not push apart. This is one of the best pieces of evidence for dark matter.`, v: () => ({ z: 1090, d: 0.01 }) },
      maths: x`For small $\delta=\delta\rho/\bar\rho$ in an expanding universe

$$\ddot\delta+2H\dot\delta=4\pi G\bar\rho\,\delta$$

Without expansion the growth would be exponential. The term $2H\dot\delta$ brakes it to a power, and in the matter era $\delta\propto a\propto t^{2/3}$.

Before the glow, ordinary matter was bound to the light. The pressure drove sound waves through the plasma, with $c_s\approx c/\sqrt3$. When light and matter separated, they stood still. Their size, about 480 million light years today, is seen as a series of peaks in the pattern of the glow and as a slight preference in the distances of galaxies: a ruler laid across the whole sky.

From the heights of the peaks one reads the mixture: 5 per cent ordinary matter, 27 dark matter, 68 dark energy.

The original spectrum of the ripples is $P(k)\propto k^{n_s}$ with $n_s=0.965\pm0.004$. Inflation predicts almost, but not quite, 1. It predicts gravitational waves from that time as well. They have been looked for and not found so far.`,
      how: 'The map of the glow by the satellites COBE, WMAP and Planck, together with maps of millions of galaxies. A simulation that starts with the one ends with something like the other.', limits: 'How single galaxies form, with stars, explosions and black holes, can be calculated only roughly.',
      ask: { q: 'What made galaxies out of a nearly smooth gas?', a: ['Explosions', 'Gravity, which made small differences larger', 'The rotation of the universe'], right: 1, why: 'A little more matter attracts more matter. All it needs is a beginning and time.' }, src: [S.plancksat] },

    { id: 'dark-matter', title: 'What nobody sees', line: 'Five sixths of all matter gives no light. We see it pull, and nobody knows what it is.', needs: ['structure', 'gravity'], film: 'weight-nobody-sees', stand: 'open',
      see: x`One can weigh a galaxy by watching how fast its stars go round. The outer ones should be slow, as Neptune is slower than the Earth. They are not. They are so fast that the galaxy ought to fly apart. Something holds it together that nobody sees.

It is not only one kind of evidence. Clusters of galaxies bend light far more strongly than their stars and gas could. The ripples of the young universe could not have grown to galaxies without help. And in 2006 two clusters were caught that had run through each other. The gas had got stuck in the middle, but the weight had flown on.

All of it fits a simple picture: there is matter that does not shine, does not hit anything and only weighs. Five times as much as all the stars, planets and people.

What is it made of? None of the seventeen particles will do. People have been looking for forty years, deep in mountains, in colliders, in the sky. Nothing.

Or do we have the law of gravity wrong? That has been tried, too. For single galaxies it works astonishingly well; for clusters and the glow it does not, so far. So nearly everything speaks for unseen matter, but nobody has caught it.`,
      words: [['dark matter', 'Matter that gives no light and shows itself only by its gravity. Nobody knows what it is.']],
      num: { eq: x`M(r)=\frac{v^2 r}{G}`, say: x`From the speed $v$ of a star on a circle of radius $r$ follows the mass $M$ inside it.`, work: x`In the Milky Way, gas at 20,000 parsecs ($6.17\times10^{20}$ metres) still goes round with about 210 kilometres per second. That means {m:2} solar masses. All the stars and the gas together make about $6\times10^{10}$. So {p:2} per cent of the weight inside is missing.`, v: () => { const m = (210e3 ** 2 * 6.171e20) / G / M_SUN; return { m, p: (1 - 6e10 / m) * 100 } } },
      maths: x`For a flat curve, $v=$ const, $M(r)\propto r$ and hence $\rho\propto1/r^2$, though the light falls off exponentially. Simulations of cold dark matter give halos with the profile $\rho\propto\dfrac{1}{(r/r_s)(1+r/r_s)^2}$ (Navarro, Frenk, White).

In clusters three independent methods agree: the speeds of the galaxies (virial theorem, $2T+V=0$, Zwicky 1933), the temperature of the hot gas, and the bending of light.

The abundance is known from the glow: $\Omega_c h^2=0.120\pm0.001$. A particle that was once in balance with the rest and then separated would have this abundance for $\langle\sigma v\rangle\approx3\times10^{-26}$ cm³/s. That is just the strength of the weak force (the *WIMP miracle*). But detectors with several tonnes of liquid xenon have found nothing and exclude ever larger parts. Others look for **axions**, extremely light particles that would also solve the $\theta$ puzzle of the strong force.

The rival: *MOND* (Milgrom 1983) changes the dynamics below an acceleration $a_0\approx1.2\times10^{-10}$ m/s². It predicts $v^4=GMa_0$, and galaxies follow that closely. Explaining the third peak of the glow and the clusters with it, however, has not succeeded without additional matter.`,
      how: 'Rotation curves, clusters, gravitational lenses, the glow and the growth of the web: five independent ways point to unseen matter, and those that give its share in the whole universe agree.', limits: 'All the evidence comes from gravity. No particle has been detected.',
      ask: { q: 'What do we know about dark matter?', a: ['It consists of black holes', 'That its gravity acts, and roughly how much there is', 'It is antimatter'], right: 1, why: 'Its weight has been measured in several ways. What it is made of is one of the great open questions.' }, src: [S.rubin, S.clowe, S.plancksat] },

    { id: 'dark-energy', title: 'What drives space apart', line: 'The expansion is getting faster. The simplest explanation is off by some 120 powers of ten.', needs: ['dark-matter', 'vacuum'], film: 'everything-moves-away', at: 4, stand: 'open',
      see: x`Throw a stone upwards. It gets slower. The universe should do the same: everything attracts everything, so the expansion must be braked. In 1998 two groups wanted to measure how strong the braking is. They looked for exploding stars of a certain kind that are all about equally bright.

The distant ones were *fainter* than expected. So they were farther away. So space had not been braked. It had sped up.

It is as if the stone, after slowing down for a while, shot off into the sky.

What does it? The simplest idea is: empty space itself has energy. If space grows, there is more of it, and it drives on. Einstein’s equation has a place for that, the very term he had once built in and later regretted.

And empty space does tremble, as we have seen. That should have energy. So calculate how much! The result is too large by about 120 powers of ten. This has been called the worst prediction in the history of physics.

We call it dark energy. It makes up two thirds of everything. The name says only that we do not know.`,
      words: [['dark energy', 'The unknown cause of the accelerating expansion.'], ['cosmological constant', 'Einstein’s extra term: an energy that belongs to empty space itself.']],
      num: { eq: x`\rho_\Lambda\approx 0.68\cdot\frac{3H_0^2}{8\pi G}`, say: x`The density of dark energy: 68 per cent of the density at which space is flat.`, work: x`With $H_0=68$ that is {r:2} kilograms in each cubic metre, as much as {p:2} hydrogen atoms. In the volume of the Earth it is {e:1} grams. If one counts the trembling down to the smallest sensible length, one gets {q:1} kilograms per cubic metre instead.`, v: () => { const H0 = 68e3 / 3.0857e22, r = 0.68 * (3 * H0 * H0) / (8 * Math.PI * G); return { r, p: r / 1.6735e-27, e: r * 1.083e21 * 1000, q: C ** 5 / (HBAR * G * G) / (16 * Math.PI ** 2) } } },
      maths: x`The second Friedmann equation reads

$$\frac{\ddot a}{a}=-\frac{4\pi G}{3}\Big(\rho+\frac{3p}{c^2}\Big)$$

Pressure has weight, too. What has $p<-\tfrac13\rho c^2$ drives apart. Energy that does not thin out when the volume grows must have $p=-\rho c^2$: the work $-p\,dV$ must just supply the new energy. This is what a constant $\Lambda$ does, and it is also the only form of vacuum energy that fits relativity.

From quantum field theory one gets, with a cut-off at the wave number $k_{\max}$,

$$\rho c^2=\int^{k_{\max}}\!\frac{d^3k}{(2\pi)^3}\,\tfrac12\hbar ck=\frac{\hbar c\,k_{\max}^4}{16\pi^2}$$

With the Planck length that is about 120 powers of ten too much; even with the energies that have been explored, more than 50. The number depends on the cut-off and is not a prediction in the strict sense. But it shows that something very basic is not understood. Weinberg argued in 1987 that with a much larger $\Lambda$ no galaxies would have formed, and that we therefore need not be surprised to find it small. Whether this counts as an explanation is disputed.

Is it really constant? One describes it by $w=p/\rho c^2$. Up to a few per cent $w=-1$. Since 2024 the DESI survey has given hints, not yet conclusive, that it changes with time.`,
      how: 'Supernovae, the sound ruler in the distribution of galaxies and the glow agree. The acceleration began about six thousand million years ago.', limits: 'Nobody knows what it is. Nor does anybody know why its density today is of the same order as that of matter.',
      ask: { q: 'What was the surprise of 1998?', a: ['The universe is shrinking', 'The expansion is speeding up instead of slowing down', 'There are more galaxies than expected'], right: 1, why: 'Gravity alone should brake it. Something works against it.' }, src: [S.riess, S.perlmutter, S.weinbergcc] },

    { id: 'antimatter', title: 'Why is there anything?', line: 'In the beginning there should have been as much antimatter as matter. Then hardly anything but light would be left.', needs: ['big-bang', 'weak', 'standard-model'], film: 'seventeen-pieces', at: 4, stand: 'open',
      see: x`Whenever energy becomes matter, equally much antimatter arises. This has been seen in every collider, millions of times, without exception. In the hot beginning it must have been the same.

But when the two meet, they destroy each other, and in the end hardly anything but light and neutrinos is left. So the universe should be a sea of light today, without stars, without us.

It is not. We are here. So there must have been a tiny surplus: for a thousand million antiparticles, a thousand million and *one* particles. The thousand million destroyed each other. The one was left over. Everything you see is made of these remains.

Where did the surplus come from? The laws must treat matter and antimatter a little differently. They do: in the weak force such a difference was found in 1964, and in 2025 for the first time in relatives of the proton. But it is far too small, by many powers of ten.

So something is missing. Perhaps the neutrinos have to do with it. Perhaps heavy particles that existed only in the first moment. People are looking for it, with beams of neutrinos that are sent through hundreds of kilometres of rock.

The question *why was any matter left over* has become an experiment.`,
      words: [['antimatter', 'Matter made of antiparticles. It looks the same and is destroyed when it meets matter.']],
      num: { eq: x`\eta=\frac{n_{\text{matter}}}{n_{\text{photons}}}\approx6\times10^{-10}`, say: x`The number of nucleons for each photon of the glow. It measures the surplus.`, work: x`In a cubic metre of the universe there are on average {g:3} photons of the glow and only {b:2} nucleons, one in four cubic metres. So the surplus was about one in {r:2}.`, v: () => { const g = (2 * 1.2020569 / Math.PI ** 2) * ((KB * 2.7255) / (HBAR * C)) ** 3; return { g, b: g * 6.1e-10, r: 1 / 6.1e-10 } } },
      maths: x`Andrei Sakharov named the three conditions in 1967:

1. The number of baryons must be able to change.
2. The symmetries C (exchange with antiparticles) and CP (with a mirror as well) must be broken.
3. There must be a time without thermal balance, or else every process is undone by its reverse.

The Standard Model has a little of all three. Baryon number is violated by quantum effects at high temperature (*sphalerons*). CP is broken by one phase in the mixing matrix of quarks, but its effect, measured by Jarlskog’s number $J\approx3\times10^{-5}$ and the differences of the masses, gives only about $\eta\sim10^{-20}$. And with a Higgs of 125 GeV the transition in the early universe was smooth, not abrupt.

**Leptogenesis**: very heavy right-handed neutrinos $N$ decay a little more often to one side than to the other, $\Gamma(N\to\ell H)\ne\Gamma(N\to\bar\ell\bar H)$. Sphalerons then turn part of the surplus of leptons into baryons. The same $N$ would explain the smallness of the masses of neutrinos: $m_\nu\sim(yv)^2/M_N$ (*seesaw*). A hint would be a decay with two electrons and no neutrino. It has not been found so far.`,
      how: 'The share $6\\times10^{-10}$ follows independently from the light elements of the first minutes and from the glow. Both agree.', limits: 'There is no confirmed explanation. That distant galaxies consist of antimatter has been practically ruled out, because at the borders there would have to be a glow of gamma rays.',
      ask: { q: 'What are we made of, according to this picture?', a: ['Of the tiny surplus that was left over after the great destruction', 'Of matter that came later', 'Half of matter and half of antimatter'], right: 0, why: 'For each particle left over, about a thousand million pairs became light. That light is still there: it is the glow.' }, src: [S.plancksat, S.pdg] },

    { id: 'hawking', title: 'Black holes are not black', line: 'Where gravity and the quantum meet, black holes begin to glow, and a contradiction appears.', needs: ['black-holes', 'vacuum', 'entropy'], film: 'light-goes-round', stand: 'untested',
      see: x`Nothing comes out of a black hole. In 1974 Stephen Hawking calculated what the trembling of the fields does at the horizon. The result surprised himself: a black hole glows. It has a temperature, like a stove.

The common picture, a pair of particles one of which falls in, is only a crutch, as Hawking himself said. What matters is this: what counts as *empty* depends on how one moves. For someone who falls in, space is empty. For someone far away, it is not.

The glow is incredibly weak. A black hole as heavy as the Sun is colder than anything in nature that we know. Only a few laboratories get colder. It takes in more from the glow of the universe than it gives. But if one waits long enough, it shrinks, gets hotter and vanishes at last in a flash.

And now the contradiction. The glow is pure warmth, without a message. If the hole is gone, where is the information about all that fell in? Quantum theory says: information never gets lost. Gravity seems to say: it does.

One of the two great theories must give way somewhere. That is why physicists have been racking their brains over this for fifty years.`,
      words: [['Hawking radiation', 'The calculated, extremely faint glow of black holes. Never observed.'], ['information paradox', 'Quantum theory says that nothing is forgotten; evaporating black holes seem to forget.']],
      num: { eq: x`T=\frac{\hbar c^3}{8\pi G M k}`, say: x`The temperature of a black hole. All four great constants stand in it: $\hbar$ (quanta), $c$ (relativity), $G$ (gravity) and $k$ (heat).`, work: x`For one solar mass: {t:2} kelvin. The time until it has evaporated is {y:1} years, against an age of the universe of $1.4\times10^{10}$. A hole with the mass of a mountain, $10^{12}$ kilograms, would have {m:2} kelvin and would live for {n:1} years by this simple formula.`, v: () => { const T = (M: number) => (HBAR * C ** 3) / (8 * Math.PI * G * M * KB), y = (M: number) => (5120 * Math.PI * G * G * M ** 3) / (HBAR * C ** 4) / YEAR; return { t: T(M_SUN), y: y(M_SUN), m: T(1e12), n: y(1e12) } } },
      maths: x`Someone with the acceleration $a$ finds the vacuum at the temperature $T=\hbar a/2\pi ck$ (**Unruh**). At the horizon the surface gravity $\kappa=c^4/4GM$ takes its place, and Hawking’s formula follows.

With $dE=T\,dS$ and $E=Mc^2$ the entropy is

$$S=\frac{k\,c^3}{4\hbar G}\,A$$

with $A$ as the area of the horizon (Bekenstein 1972). For the Sun as a black hole this is $10^{77}k$, against $10^{58}k$ for the Sun itself. What are the states that are counted here? And why the *area* and not the volume? This suggests that the contents of a region of space can be described on its surface (**holographic principle**).

In 1997 Maldacena found an example in which this holds exactly, as far as one can check: gravity in a space with negative curvature is the same as a quantum field theory without gravity on its edge. There, no information is lost.

If the evaporation is to be reversible, the entropy of the radiation must first rise and then fall again (*Page curve*). In 2019 it was possible to derive this curve from gravity, by including unusual shapes of spacetime in the path integral. How the information gets out is thus still not explained.`,
      how: 'It has not been observed. In flowing cold atoms something similar has been seen for sound, which supports the calculation but not the statement about real black holes.', limits: 'Everything here is theory, though several independent derivations lead to it.',
      ask: { q: 'Has Hawking radiation been observed from a black hole?', a: ['Yes, in 2019', 'No, it would be far too faint', 'Yes, by gravitational waves'], right: 1, why: 'For black holes made from stars it is a thousand million million times too weak and more. Hope rests only on tiny, very old ones, if there are any.' }, src: [S.hawking] },

    { id: 'quantum-gravity', title: 'Two theories that do not fit', line: 'The theory of the large and the theory of the small have both passed every test. And yet they contradict each other.', needs: ['hawking', 'curvature', 'gauge'], film: 'empty-space-trembles', at: 2, stand: 'open',
      see: x`We have two great theories. Einstein’s describes gravity, space and time. Quantum theory describes everything else. Each has passed every test. But they speak different languages.

For Einstein, spacetime is a smooth cloth, definite in every place. For quantum theory nothing is definite. Everything trembles, and the closer one looks, the more. So spacetime should tremble as well. But what does that mean? If distances themselves are uncertain, what does *here* mean? If times are uncertain, what does *before* mean?

If one treats gravity like the other forces, it works for a while. At large distances one gets sensible, tiny corrections. But for small distances infinities appear, which cannot be removed.

One can say where that happens. From the three constants of nature, a length can be built: the Planck length. It is to an atom as a football pitch is to the whole visible universe. Down there our notion of space and time probably ends.

Practically nothing can be measured there. That is the real problem. Not that there are no ideas: that nature does not tell us which one is right.`,
      words: [['Planck length', 'About 1.6 × 10⁻³⁵ metres: the scale at which quantum theory and gravity become equally important.'], ['quantum gravity', 'The theory we lack, which would join both.']],
      num: { eq: x`\ell_P=\sqrt{\frac{\hbar G}{c^3}}`, say: x`The only length that can be made from $\hbar$, $G$ and $c$.`, work: x`It is {l:3} metres. To look that closely one needs waves this short, and so {e:2} gigaelectronvolts in one particle. The largest collider reaches 6,800 for each. A collider of the same kind would have to be {r:1} times larger: a ring some 5,000 light years round.`, v: () => { const l = Math.sqrt((HBAR * G) / C ** 3), e = (Math.sqrt((HBAR * C ** 5) / G) / QE) / 1e9; return { l, e, r: e / 6800 } } },
      maths: x`Why just there? To resolve $\Delta x$ one needs the energy $E\sim\hbar c/\Delta x$. This has the Schwarzschild radius $r_s=2GE/c^4\sim2G\hbar/c^3\Delta x$. If $r_s\sim\Delta x$, a black hole forms and swallows what one wanted to see. That happens at $\Delta x\sim\ell_P$.

Treat $g_{\mu\nu}=\eta_{\mu\nu}+\sqrt{32\pi G}\,h_{\mu\nu}$ as a quantum field: one gets a particle without mass with spin 2, the *graviton*. The coupling has the dimension $1/M_P$, so each further order brings $(E/M_P)^2$ and new infinities that need new constants. The theory is **not renormalisable**. As an approximation for $E\ll M_P$ it is nevertheless perfectly good. For example the potential between two masses gets the correction

$$V=-\frac{Gm_1m_2}{r}\Big[1+\frac{3G(m_1+m_2)}{rc^2}+\frac{41}{10\pi}\frac{G\hbar}{r^2c^3}+\dots\Big]$$

The last term is a true prediction of quantum gravity. At a distance of one metre it is about $10^{-70}$.

A deeper trouble is *time*. In quantum theory it is an outside clock, in general relativity part of the dynamics. For a closed universe one gets $\hat H\Psi=0$ (Wheeler–DeWitt): the state does not change at all. Where time comes from then is an open question.`,
      how: 'There is no experiment. Some test whether light of different colours from distant flashes arrives at different times (so far not), others whether two tiny masses can be entangled by their gravity. The latter would be the first sign.', limits: 'Everything about this scale is conjecture. Even that there is a smallest length has not been shown.',
      ask: { q: 'Why is it so hard to find the right theory of quantum gravity?', a: ['Nobody has any ideas', 'There are ideas, but practically no measurement can decide between them', 'The mathematics is forbidden'], right: 1, why: 'The effects are about as small as the Planck length is compared with everything we can reach.' }, src: [S.feynman, S.hawking] },

    { id: 'untested', title: 'Beautiful, but untested', line: 'Strings, loops, other worlds: what these ideas say, and what speaks for and against them.', needs: ['quantum-gravity', 'unification', 'swinging'], film: 'string-sounds', stand: 'untested',
      see: x`You will hear much about these ideas. Here is what they say, and how firmly they stand.

**Strings.** Perhaps the smallest things are not points but tiny vibrating threads. As a guitar string has different notes, one string would have different vibrations, and each would look to us like a different particle. One of them would be just the portion of gravity. That is why people were so taken with it. The price: space would need nine or ten dimensions, the additional ones rolled up very small. And there are not one but an unimaginable number of ways to roll them up.

**Loops.** Perhaps space itself consists of grains, a fabric of loops, with a smallest area. Then there is no need for additional dimensions. But so far nobody has been able to show cleanly that a smooth space like ours comes out.

**Many universes.** If space was once stretched, it may still be going on elsewhere, and other bubbles with other laws may exist. It would explain why ours is so friendly to life. But we could hardly ever see them.

All this may be true. None of it has been confirmed by a measurement. That is not a reproach. Atoms, too, were an untested idea for more than two thousand years. But it must be said.`,
      words: [['string theory', 'The idea that all particles are vibrations of tiny threads. Not confirmed.'], ['multiverse', 'The idea that there are other universes besides ours. Not confirmed.']],
      num: { eq: x`M_n^2\propto n`, say: x`The masses of the vibrations of a string: the first ones have no mass, the higher ones are enormously heavy. $n$ counts the vibrations.`, work: x`If the threads are about $10^{-34}$ metres long, the first heavy vibration has roughly $\hbar c/\ell$ = {e:1} gigaelectronvolts, {r:1} times the energy of our largest collider. Here you can see why nobody can test it directly.`, v: () => { const e = (HBAR * C) / 1e-34 / QE / 1e9; return { e, r: e / 13600 } } },
      maths: x`A point leaves a line in spacetime, and its action is the length of the line. A string leaves a surface, and its action is the **area** (Nambu, Goto):

$$S=-T\int d^2\sigma\sqrt{-\det(\partial_aX^\mu\partial_bX_\mu)}$$

A closed string has vibrations that run left and right. The lowest one without mass has two indices, $\epsilon_{\mu\nu}$; its symmetric part behaves exactly like a graviton. That quantum effects do not destroy the symmetry of the surface requires 10 dimensions for the superstring. The *same* demand gives Einstein’s equation as a condition on the space in which the string moves. That is a remarkable result.

Since the string is spread out, the infinities at small distances disappear, at least order by order. For certain black holes one can count the states and gets precisely $A/4$ (Strominger and Vafa 1996).

Against it: the six rolled-up dimensions can have perhaps $10^{500}$ shapes, each with other laws. None has been found that gives exactly ours. The predicted supersymmetric partners have not appeared.

**Loop quantum gravity** starts from Einstein’s theory in the form of a gauge theory (Ashtekar). Areas get the spectrum $A=8\pi\gamma\ell_P^2\sum_i\sqrt{j_i(j_i+1)}$. Other approaches are asymptotic safety, causal sets and the idea that spacetime arises from entanglement (Ryu and Takayanagi: $S=A/4G\hbar$).`,
      how: 'There is no confirmation by experiment for any of these ideas.', limits: 'That is the subject of this chapter. A theory that fits everything explains nothing; whether these ideas can ever be tested is something that physicists argue about.',
      ask: { q: 'What would have to happen for string theory to count as confirmed?', a: ['Enough physicists would have to be convinced', 'It would have to predict something new that is then measured', 'It would have to be proved mathematically'], right: 1, why: 'Beauty and consistency are good signs. But physics is decided by measurement. That was the first chapter.' }, src: [S.strominger, S.hawking, S.pdg] },

    { id: 'open', title: 'What we do not know', line: 'An honest list. And why it is the best part.', needs: ['untested', 'antimatter', 'dark-energy', 'meaning'], film: 'orion-is-not-a-picture', stand: 'open',
      see: x`You have come a long way. From a book sliding over a table to the trembling of empty space. Look back for a moment at how little was needed.

*Nobody can say who is at rest, and light is equally fast for all.* From this follow relativity, and E = mc². *Whatever is locked in has only certain notes.* From this follow atoms. *All ways count, and nearly all of them cancel.* From this follow Newton’s laws. *Everybody may choose their own zero.* From this follow the forces. *What is balanced must decide.* From this follows the mass of the electron and of the quarks.

And here is what nobody knows today:

- What is dark matter? What is dark energy?
- Why is there more matter than antimatter?
- Why three families, and why these masses?
- How do gravity and the quantum fit together?
- What happens in a measurement?
- What was at the beginning? Why was it so orderly?
- What is time?

Perhaps someone who is now walking this path will answer one of these questions. Every person on it once knew as little as everyone else. What they had was a question that would not let go of them, and the patience to let nature decide.

Now go outside and look up.`,
      words: [],
      num: { eq: x`5\% + 27\% + 68\%`, say: x`Ordinary matter, dark matter and dark energy: their shares of everything there is.`, work: x`Of all that exists, we know what {a:1} per cent is made of. For the other {b:2} per cent we have two names.`, v: () => ({ a: 5, b: 95 }) },
      maths: x`What the whole path rests on, in five lines:

$$\hat H\psi=i\hbar\,\partial_t\psi,\qquad P=|\psi|^2$$

$$R_{\mu\nu}-\tfrac12Rg_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$$

$$\mathcal L=-\tfrac14F^2+i\bar\psi\gamma^\mu D_\mu\psi+(\bar\psi y\Phi\psi+\text{h.c.})+|D\Phi|^2-V(\Phi)$$

$$S=k\ln W$$

Around 28 numbers must be measured and put in: the parameters of the Standard Model with neutrinos, together with $G$ and $\Lambda$ (depending on how one counts). A complete theory should explain them, or explain why they cannot be explained.

If you want to go on: the free textbooks and Feynman’s lectures below carry you through the first two levels of this path. After that come classical mechanics with Lagrange and Hamilton, linear algebra, quantum mechanics, and then field theory and general relativity. It takes some years. Nobody has ever regretted understanding the world a little better.`,
      how: 'Each of these questions is being worked on right now: with telescopes, colliders, tanks of xenon deep under the ground, and paper and pencil.', limits: 'This list is itself incomplete. The most interesting questions are perhaps the ones that nobody has asked yet.',
      ask: { q: 'What is the most important tool of physics?', a: ['The collider', 'Mathematics', 'The willingness to be proved wrong by nature'], right: 2, why: 'Everything else is a means. An idea that can never fail says nothing about the world.' }, src: [S.feynman, S.phys1, S.phys3, S.pdg] },
  ],
} satisfies Part
