# Status and evidence

State on 24 December 2026. Three words are used strictly: **works** means a test drives it and it passes; **partly** means a named piece is missing; **not built** means there is nothing there.

## Test results

| Suite | Result | Where |
| --- | --- | --- |
| Calculations | 1,745 of 1,745 pass | `tests/unit`, `npm test` |
| Finished site in a browser | 700 of 701 in one run; the last one after its test was brought up to date, see below | `tests/e2e`, `npm run test:e2e` |
| Clean clone: install, build, unit tests | Pass | Done by hand |
| Known vulnerabilities in what ships | None | `npm audit --omit=dev` |

Every browser test also fails if the page logs an error, throws, or asks for a file that is not there.

In the complete run one test failed. It expected two links to films beside the rainbow laboratory; there are three now, because a film of the new section passes through it. The test counts both kinds separately now and passes. After the complete run only this test, a comment in the embed client and documents were changed; the four tests of films, links and embedding were run again on the new build and pass.

### What these results do not cover

- **One engine.** Chromium 159 only. Firefox and Safari have not been tried.
- **No real graphics card.** Tests draw in software. Looks were judged from screenshots; smoothness on real devices is unmeasured.
- **Phones are emulated**, not real.
- **Accessibility was checked by machine** (axe-core, WCAG 2.2 A and AA rules, 37 pages) and with the keyboard. Nobody has used it with a screen reader.
- **No specialist has reviewed the science.** It was checked against published numbers and other software, as listed below. The films' texts were written with the help of an AI assistant. The 138 papers cited for the first hundred films and 68 laboratories were looked up in the Crossref register, and author, year and title or journal match. The papers of [the theory](#the-theory) and of [the connections](#the-connections) were looked up in the same way. Twelve of the hundred web links were opened. The papers themselves were not reread against each sentence. AI reviewers read the first hundred films and all chapters a second time, see [the review of the films](#review-of-the-films) and [of the theory](#review-of-the-theory). The narration of the 43 films made for the theory was reread only by the assistant that wrote it.

## Acceptance criteria

| Criterion | State | Evidence |
| --- | --- | --- |
| 143 films | Works | `films`: every one of the 718 shots is played. In 352 of them the narrator's claim is checked against the instruments; in the other 366 the test only confirms that the shot runs and that its readings, places and graph exist. Playing, stopping, jumping, taking the camera, captions, shot list, embedding, reduced motion |
| Eighty-four laboratories | Works | `labs`: each one opens, draws, and records a run |
| Five levels in every laboratory | Works | `course`: every number is compared with the running laboratory. `levels`, `phone`: a course done from the first step to a saved project, with mouse, keyboard and on a phone. See [the courses](#the-courses) |
| The theory in 72 chapters | Works | `theory`: the map, the way to a chosen chapter, the three depths, film, question, real addresses. Next section |
| 100 films that connect laboratories | Works | `connections`: every one of the 585 shots is played and its claim checked. `connections-faults`: what happens when something goes wrong on the way. See [the connections](#the-connections) |
| Four department entrances | Works | `features`: every link leads somewhere. `access`, `phone` |
| Unified workspace | Works | `workspace`: record, describe, reproduce, compare, report, export, delete, import |
| Five showcase experiences | Works | Solar System, molecules, cell, gravity and graphs, in `labs`, `exports`, `access`, `phone` |
| Real 3D manipulation | Works | `access`: the arrow keys move the camera. Pointer and touch use the same camera |
| Simulation controls | Works | `features`: stop, step, start |
| Mathematical graphing | Works | `labs`, `exports`; unit tests of the formula parser |
| Real calculations | Works | Next table |
| Import and export | Works | `exports` downloads and checks the files of 23 laboratories and the 3D models of 6 more; Excel, CSV, molecule, notebook and project import |
| Saved projects, documentation | Works | `workspace`: notes, hypotheses, references, history |
| Responsive layouts | Works | `phone`: 28 pages without sideways scrolling, and 7 at 360 pixels |
| Accessibility fundamentals | Works, by machine | `access` |
| Error handling | Works | Damaged links, foreign and damaged files, missing WebGL, endless Python loops, missing packages |
| Loading states | Works | Every laboratory test waits for them to finish |
| Performance monitoring | Works | Frame rate, frame time and automatic quality in every 3D laboratory |
| Licence documentation | Works | `npm run licenses -- --check` compares the register with the installed packages |

## The theory

72 chapters in nine parts, from motion to the open questions of physics, each in three depths and with a film. Sixteen laboratories and 43 films were made for them.

**What is checked for every chapter.** It rests only on earlier chapters. The words it introduces are not used in the easy text of any chapter before it. Every worked example was calculated a second time by [`scripts/theory-known.py`](../scripts/theory-known.py), with other constants, or compared with a published value. All 189 numbers agree, most within 1.2%. Every formula can be typeset, and the film and the shot it opens with exist. The chapters are written as 72 pages that can be read without JavaScript.

**What the new laboratories are compared with.** Energies of an electron in a box and in a spring; Planck's law against Wien's and Stefan's; Bell's bet, 2.83 for quantum pairs and never above 2 for prepared answers; Grover's search; the clocks of navigation satellites, 38.5 microseconds a day; Mercury, 43 seconds of arc a century; starlight at the Sun, 1.75 seconds of arc; the first black holes heard in 2015; the reach of the nuclear and the weak force; the strong force at 1,000 GeV; charges, masses and allowed decays of the particles.

**What is not checked.** No physicist has read the chapters. The 79 papers with a DOI cited for them were looked up in the registers (78 in Crossref, one in the Japanese register), and all exist as cited. That does not show that each supports the sentence it stands behind.

### Review of the theory

Three AI reviewers who had not written the chapters read every sentence and recalculated the numbers, from their own knowledge and without looking things up. They reported about 150 points, 43 of them as wrong. Nearly all were adopted. The worst were:

- A grain of dust in air was said to lose its quantum behaviour in 10⁻²⁴ seconds. The published rate is per square centimetre, not per square metre, and it holds only for tiny distances. About 10⁻¹⁸ seconds is right.
- Silicon with one foreign atom in a million conducts about a million times better, not a thousand times.
- Microwave ovens were given as an example of resonance. They do not work that way.
- One text said that Bell's experiments prove that nature plays dice. They rule out one large class of hidden causes, not all.
- The chapter on the Higgs field read as if it gave all things their mass. Most of the mass of a body comes from the strong force.
- A page showed “4 to 4 hydrogen atoms”.
- A star seen from a very fast ship was said to disappear. It changes its colour.

A fourth AI reviewer read the code of the section and drove the finished site to break it. It confirmed 21 faults and a few trifles. All are repaired, and `tests/e2e/repairs.spec.ts` keeps them from coming back: nine of its ten tests fail on the version before the repair. The ones that mattered most:

- **One wrong reading.** In Curved Space the turning of a light ray was added up only inside the picture. At eight times the radius of the mass it now says 17.8°, the whole bending.
- Most of the new laboratories opened with a part of their subject behind the side panels. The camera now knows what the panels cover before it takes its place, in all 84 laboratories.
- In browsers that refuse to store anything, the home page, the laboratories and the films stayed blank.
- A fraction typed into a setting for whole numbers stopped two laboratories.
- After “Watch the film” was pressed with the keyboard, the space bar scrolled the page instead of pausing the film.
- The expected crowd on the lowest shelf was calculated for a crowd of changing size, 13.5 instead of 11.0 for sixty bosons at temperature 3. It is now counted exactly for the number in the trap.
- The site ignored the larger text a visitor may have set in the browser. It follows now, and pages hold together up to twice the usual size.
- The bar for the mass of the quarks looked ten times too thick, because the camera saw it from above.

Not checked: real phones, Safari and Firefox.

## The courses

Every one of the 84 laboratories has a course in five levels: see, measure, calculate, derive, research. Together they hold 170 problems with fresh numbers each time, 352 typical mistakes that are recognised and explained, 430 steps of derivations with 860 wrong lines, each with the reason why it is wrong, and tables for 872 readings in levels 2 and 5.

**What is checked for every course.**

- *Problems.* The answer that follows from the numbers as they are printed is accepted, for 300 draws of each problem. The solution shows the same number. Each typical mistake leads to an answer that can be told from the right one. For 77 problems the laboratory can show the answer, and for three draws of each it does.
- *Derivations.* The right line of every step is true for the given numbers, and both wrong lines are false. This is worked out by a program, not by eye. It proves the line for these numbers, not in general.
- *Readings.* The laboratory takes all readings of levels 2 and 5. The answer that level 2 calls right is supported by them, and level 5 comes to the result that the text explains. This is repeated after another experiment of the same laboratory has been loaded first.

**What is not checked.** No teacher has tried the courses with a class, and no scientist has read them. The sentences about history and about what is still open were compared with sources only where the reviewers doubted them.

### Review of the courses

Three AI reviewers who had not written the courses read all of them and calculated with them. They reported about 160 points, and nearly all were adopted. The worst were:

- In a third of all draws a correct answer about a lamp and its resistor was rejected, because the problem printed 11 volts and calculated with 10.5. The same happened in eight more problems. A test now covers this for every problem.
- A problem gave numbers from which π came out as 1.33.
- The first step on electric circuits asked for a switch that was not there.
- Oxygen was said to need a thousandth of a second to cross a bacterium. It takes about 50 times less.
- Two great problems of mathematics were called open although computer-checked or published solutions were announced in the autumn of 2026. The texts now say what has been announced, on which date, and that no prize has been awarded.
- “The rarer a disease, the more false alarms”: it is their share among all alarms that grows.

A fourth AI reviewer read the code and drove the site to break it. It reported 14 faults and reproduced all of them. All are repaired, and `tests/e2e/levels.spec.ts` and the unit tests keep most of them from coming back. The ones that mattered most:

- Two levels could let the same laboratory measure at once, and both tables got wrong values.
- A setting changed while a series was being measured mixed two conditions in one table. The laboratory stops now and says so.
- Bones could not be measured, because their size arrived after the last look at the instruments. A series over molecules showed the values of the molecule before, because the new one was still being built, and a protein could be noted with the numbers of the protein before.
- A double click kept the same study twice, and putting the side panel away lost all readings of a course.
- When a download failed, the values of the structure before were recorded as a reading. The laboratory now says that a reading could not be taken.
- 9.81 m/s^2 was not understood where 9.81 m/s² was. While this was being repaired, 5 meV was taken for 5 MeV; that is repaired as well.
- After an example such as Jupiter's moons had been loaded, a series could come out empty. Every series now starts from the usual settings of its laboratory.

The tests also found a fault in an older laboratory: a sudden change of density in “Solid, Liquid, Gas” made the calculation fail. The box is now squeezed gradually.

## The connections

100 films that each lead one idea through two to five laboratories: 585 shots, 207 crossings, 72 of the 73 laboratories that can be filmed. The list is in [CONNECTIONS.md](CONNECTIONS.md).

**What is checked for every film.** Each of the 585 shots makes a claim, and a browser compares it with the instruments of the running experiment. Every number written into a text needs an entry that says where it comes from: there are 1,068, of which 420 are worked out from constants or given as an assumption, such as a person of 70 kilograms, and 648 name one of 303 sources. A test finds numbers without an entry and refuses a wording that does not fit the value. The player is tested on the way between laboratories: stopping, jumping, turning back, leaving, recording, slow and lost files, keyboard, reduced motion, phone, embedding.

**What is not checked.** No scientist has read the films. A claim shows that a sentence fits the model on the screen, not that the model fits the world. The papers with a DOI or an arXiv number were looked up and exist as cited; whether each supports its sentence was checked only where a reviewer doubted it. Links to other web pages were opened only in part. Nobody has listened to the films with a real voice.

### Review of the connections

Four AI reviewers who had not written the films read all of them, calculated again and looked things up. They reported about 190 points on the texts, and nearly all were adopted. The worst were:

- **Numbers that had been made to fit.** In some entries the AI assistant that wrote the films had put in a factor so that the test passed. The test looked green and proved nothing. All these factors are gone: the number is now calculated from known values, carries a source, or the sentence was changed.
- Training one of the largest AI models was said to take tens of gigawatt hours. For Grok 4 the published estimate is about 310.
- The universe was called even at 300 million light-years. The measured scale is about 660 million across.
- The best a solar cell can ever do was given as 95 percent. The limit for sunlight is 93.
- Missing neutrinos from the Sun were dated to the 1990s. They were noticed in the late 1960s.
- The meeting with the Andromeda galaxy was called a toss of a coin, as if that were settled. A preprint of 2026 disagrees with the paper of 2025; the text now says that the argument goes on.
- Seeing was placed at the end of the optic nerve. There is a relay in the middle of the brain before the fibres reach the back of the head.

A fifth AI reviewer read the code and drove the finished site to break it. It confirmed 13 faults and suspected two more. All 15 are repaired. Twelve new tests in `tests/e2e/connections-faults.spec.ts` cover the player and the map; each of them was seen to fail with the old fault. The ones that mattered most:

- Switching the voice on during a crossing destroyed the page.
- When the program of a later laboratory could not be fetched, the page loaded itself again without end.
- After a lost data file, “Go on to the next laboratory” waited for ever, “Try again” did nothing in the first laboratory, and a recording could be neither stopped nor saved.
- From the second laboratory on, the instruments covered the subject.
- The check of the numbers was too kind: “several hundred” could stand for 99,000. It is strict now, has 50 tests of its own, and rejected 35 places in 24 films, which were corrected.

While the films were written, three older faults came to light and were repaired: ions vanished in the nerve, string and drum were mixed up for one picture, and a film could start with the camera inside a protein that was still loading.

## The atlas

15,574 real objects of eleven kinds, each with a page, a flight, its place among its kind, its sources and an address of its own.

| Kind | Objects | Where the numbers come from |
| --- | --- | --- |
| Asteroids and dwarf planets | 5,314 | NASA/JPL Small-Body Database |
| Planets of other stars | 5,288 | Open Exoplanet Catalogue |
| Atomic nuclei | 3,338 | NUBASE2020 |
| Comets | 506 | NASA/JPL Small-Body Database |
| Moons | 460 | NASA/JPL Solar System Dynamics |
| Stars with a name | 427 | HYG 4.1; sizes are estimated |
| Chemical elements | 118 | mendeleev, NUBASE2020 |
| Constellations | 88 | d3-celestial, HYG 4.1 |
| Spacecraft | 15 | JPL Horizons |
| Molecules of life | 12 | Protein Data Bank |
| Planets | 8 | NASA/JPL |

**What is checked for all 15,574.** The text of every page is generated in a test and searched for gaps, broken sentences, wrong plurals and links that lead nowhere. Every film is built, and its shots, controls and readings must exist in the scene it uses. The rank of every object is recalculated. All 15,586 pages are written as files and read back.

**What is checked for a sample.** 88 objects, eight of each kind with the extremes among them, are opened in a browser and every shot is played. At the end of every shot of 14 extreme objects a test looks whether the camera is inside a ball. The AI assistant that wrote the generator and the reviewers below read a sample of the finished pages. Nobody has read all of them.

**What a page says about itself.** Unknown values are named as unknown. Distant planets are drawn as plain balls with a grid, because nobody has seen them. Values that were calculated or estimated are marked.

### Review of the atlas

Three AI reviewers who had not built it examined it before it was published. Two read the texts, searched all pages by script and reported 75 points. They worked from their own knowledge and calculations, without looking things up; before a correction was made, it was compared with a table or paper where one could be reached. One read the code and drove the finished site, and reported 14 faults. All points were worked through and the errors corrected. The worst were:

- The nuclear table used first gave lower limits as if they were half-lives, called nuclei stable whose decay has been seen, such as xenon-136, and did not say how a nucleus decays. The atlas now uses the official table, NUBASE2020, which has 400 more nuclei.
- Some planets had a radius that was a guess from their mass, presented as a measurement. They are marked as guesses now.
- A few star temperatures had slipped into the wrong column of the source. They are no longer used.
- Eris and Haumea had outdated sizes. Newer measurements are used and cited.
- Three constellations were credited with a bright star of a neighbour without a word about it, and nine moons of Uranus were said to run against its turning, which their measured paths do not show.
- In the picture of a planet in front of its star the planet was drawn too large. It now covers exactly the share that the graph shows, and a test measures it.
- The camera ended inside the Earth beside the smallest planets.
- Searching for “moon”, “iron” or “uranium” did not put the obvious object first.
- Sorting and place in a long list were lost on the way back.

The melting points of tin, sulfur and selenium in the element data belonged to other forms of these elements. They were corrected for the whole site, the periodic table included.

## How the science was checked

| Engine | Checked against | Result |
| --- | --- | --- |
| Gravity | Kepler's period; order of convergence; the figure-eight orbit | Energy error near 10⁻¹⁴ in the default run |
| Flights between planets | Curtis, *Orbital Mechanics*, example 5.2; launch energy of three missions | Example to three decimals. New Horizons 158.6, Perseverance 14.6, Curiosity 10.7 km²/s² |
| Satellites | Sun-synchronous drift | 0.986° a day |
| Sky | Eclipses of 12 and 28 August 2026, the 2020 conjunction, the Moon at the Apollo 11 landing | Eclipses within 2 minutes |
| Quantum waves | Analytic tunnelling | 0.334 against 0.354 for a plane wave. The packet has a spread of energies |
| Molecular dynamics | Gas law, Maxwell–Boltzmann speeds, energy | Compressibility 1.013 |
| Reaction kinetics | Arrhenius; thermodynamic balance | 0.378 against 0.368; 2.58 against 2.46 |
| Magnets | Onsager's exact solution | Agrees below the critical point |
| Circuits | RC time constant, LC frequency, Kirchhoff | Agree |
| Bridges | Hand solution, equilibrium of three truss types | Agree |
| Wind tunnel | Cylinder at Reynolds number 100 | Strouhal 0.176 against about 0.165. **Drag 1.60 against 1.33 to 1.4, 15 to 20% high**, stated in the laboratory |
| Water tank | Limit for a dam front, 2√(gH) | 1.92 m/s, below the limit of 4.85. Viscosity is far above that of real water, stated in the laboratory |
| Spacecraft paths | 360 positions from JPL Horizons that were not used to make the file; published encounter distances; planet positions from Astronomy Engine | Within 3000 km inside Earth's orbit and 0.002% of the distance beyond. Voyager 2 passes Neptune at 29,241 km. Parker's record speed falls on 24 December 2024 |
| Asteroids and comets | 150 positions from JPL Horizons, 1600 to 2300 | Within 0.004 au. Halley returns in July 2061 |
| Black hole | Light deflection in general relativity | Agrees |
| Nerve | The speed Hodgkin and Huxley calculated for a squid axon in 1952, 18.8 m/s; they measured 21.2 | Between 18.0 and 19.6 m/s |
| Rainbow | Descartes' angle from the measured refractive index of water | 42.4° for red, 40.5° for violet; the second bow 50.3° and 53.6° |
| Earth's shadow and eclipses | NASA's place of greatest eclipse on 2 August 2027, 25.5° N 33.2° E; the total lunar eclipse of 31 December 2028 | Within half a degree; the right hour |
| Earthquake waves | Travel times to 60° and through the centre; the shadow behind the core | P 10.1, S 18.4 and P through the centre 20.2 minutes, each within half a minute; the shadow begins between 95° and 105° |
| Crystals | Neighbour distances; X-ray peak angles of salt | 2.82 Å in salt; first strong peak at 31.7° |
| Drums | Zeros of Bessel functions | Second note 1.593 times the first |
| Atomic nuclei | The 2020 Atomic Mass Evaluation | Iron-56 8.79 MeV a nucleon; 51.7 MeV along the uranium chain |
| Expanding universe | Age from the Planck satellite's values | 13.8 billion years |
| Relativity | Exact formulas for time, colour and direction | Agree |
| Statistics | R and SciPy | Welch, ANOVA, regression and Mann–Whitney agree |
| Sequences | Biopython; protein P01308 | Same scores; insulin found |
| Neural network | Finite differences | Gradients agree |
| Notebook | Four example books run from top to bottom | No errors |

## Review of the films

After the films were finished, three AI reviewers who had not written them read every sentence, recalculated numbers with the laboratories' own code and looked up claims. They reported about 150 points: 51 as wrong, the rest as misleading or imprecise. Each correction was checked against the code, the data or a source where that was possible. Nearly all were adopted. The worst were:

- The film on other worlds opened with an empty picture, because no planet known in 1994 has a measured size. It now starts with their masses.
- The life of heavy stars was half as long as detailed models say. The laboratory now uses the fit by Hurley, Pols and Tout (2000): 8.6 million years for 20 Suns instead of 4.0.
- The spinning top fell over in the scene that said it circles faster. The bridge film showed a falling number while the voice said it tripled.
- The camera looked at a potassium channel from the side while the voice said it looks down the hole.
- The artery to the lungs was red and the vein from them blue, the wrong way round.
- A dot in the cosmic web was called several hundred galaxies. It is about one Milky Way.
- Two exercises could not be solved with the controls given.

Mistakes were also planted on purpose in the calculations, 34 in all, to see whether the unit tests notice. Four of the first 24 went unnoticed; the tests that were missing were added, and now all are caught. All 39 half-lives agree with the ICRP 107 tables within 1.6%.

This was a review by software, not by scientists. It lowers the number of errors; it does not show that none are left.

## Review of the code

A fourth AI reviewer read the new code and drove the finished site to break it. It reported 30 faults, 28 of them reproduced. All are repaired. `tests/e2e/player.spec.ts`, `tests/e2e/phone.spec.ts` and `tests/unit/review.test.ts` hold the tests; the browser tests were first seen to fail on the version before the repair. The ones that mattered most:

- The first commands to an embedded film were lost, because it said it was ready too early.
- After the end of a film the model stood still for everyone who had paused it or prefers less motion.
- A second click on “Record this film” started two recordings, and one never stopped.
- On phones a swipe over the picture stopped the film instead of scrolling the page.
- Saved captions held numbers from the wrong moment. Shots not yet watched now have … in place of a number.
- The earthquake laboratory said “none” at some distances where waves do arrive. It also names the weak wave that reaches the silent belt by way of the inner core now.
- Hot water was given the density of cold water, which moved its rainbow by more than a degree.
- Times such as 120 days were written as 12 days.
- A link with a fractional mode number froze the page of the drum.
- A tab left open during an update could not load the rest of the site. It now loads itself again.

Not checked: real voices, real phones, Safari and Firefox.

## Test address

A test version is on Vercel at https://science-website-beta.vercel.app. Anyone with the address can open it; no login is needed. It serves the main branch and is updated by itself with every change there. On 23 December 2026, 62 files of the version with the theory, picked at random and including 25 chapters and 10 pages of the atlas, were compared with the build made here from the same commit and were identical. Two chapters and the Bell test laboratory ran there in Chromium without errors. The map of the theory, two more chapters and the page of TRAPPIST-1 e started and no request was refused; script errors were not recorded for these.

Since 24 December 2026 it serves commit `6016f8b`, the version with the 100 connecting films. Four files (the start page, the Connections page, the page of one film and the sitemap) were compared with the build made here and were identical. In Chromium, part of the film "From an atom to a star" ran there, including the step into the second laboratory, and in the pendulum course the laboratory took its readings and filled the table, both without errors. For the version before it (`c473045`), Vercel's check for robots had stopped the test browser.

**Refused files explained.** Twice the address refused its main script to the test browser (status 403). The reply names the cause: `x-vercel-mitigated: challenge`, the same check for robots. It is not a fault of the site, and it was not worked around.

Vercel protects the address against robots. When an automated browser opened many pages in quick succession, Vercel put a security check in front of the site for that browser for some minutes. It happened again after a hundred file requests and two pages, and was over ten minutes later. Whether many people behind one connection, such as a school, could meet the same check has not been tested.

Every push to the working branch also makes a preview, which asks for a Vercel login. The preview of commit `ca1cc3a` served the same files as the tested build (page, embed client and Python file list compared by fingerprint).

## Page weight and paint

Measured on the build machine without network delay, so read the kilobytes, not the seconds. Sizes are compressed, as sent.

| Page | Sent in 5 seconds | Largest paint |
| --- | --- | --- |
| Home, with the 3D scene, planet and film pictures | 5.1 MB | 0.4 s |
| Topics, 143 films | 1.2 MB | 0.4 s |
| Connections, the map and 100 films | 1.2 MB | 0.5 s |
| A film through several laboratories: from an atom to a star; from you to the edge of everything | 1.0; 4.4 MB | 0.1 to 1.2 s |
| Theory, the map of all chapters | 0.34 MB | 0.4 s |
| A chapter with its film | 0.8 MB | 0.4 to 1.6 s |
| A film, orbits | 0.8 MB | 1.9 s |
| Department | 0.91 MB | 0.4 s |
| Atlas, with the map of all sizes | 0.46 MB | 0.4 s |
| A list in the atlas, moons; asteroids | 0.31; 0.64 MB | 0.4 s |
| An object with its flight: a nucleus; a planet of another star; an asteroid | 0.75; 1.8; 2.2 MB | 0.1 to 1.9 s |
| Workspace | 0.22 MB | 0.4 s |
| Gravity | 0.46 MB | 0.4 s |
| Molecules, with RDKit | 3.7 MB | 1.6 s |
| Solar System, with fifteen spacecraft | 4.3 MB | 0.6 s |

The layout does not jump while loading (shift at most 0.006). The one exception is the overview of the connections, where a line of text wraps differently until the font has arrived (0.045; below 0.1 is regarded as good).

## Partly done

| Feature | Works | Missing |
| --- | --- | --- |
| Collaboration | Project files, read-only copies, merging, share links to a run | Accounts, working together live, real access control |
| Classroom use | Courses in five levels for 84 laboratories, 243 films and 72 chapters with a question each, eight guided journeys, thirteen challenges that check themselves. Progress stays in the browser of the learner | Classes, assignments, progress for a teacher |
| CAD exchange | STL, DXF, GLB | STEP |
| Astronomy images | Cassiopeia A in 3D | A viewer for telescope files |
| Ecosystem | Open formats, live embedding with a tested protocol | Direct links to the sibling products, which could not be reached |

## Not built

| Feature | Why |
| --- | --- |
| AI Research Studio | Needs a model provider's key, a server to keep it, and limits on use. No imitation was put in its place |
| Hosted computing, LAMMPS, OpenFOAM | Needs servers. The browser engines cover small problems only |
| Accounts, billing, editions | Designed in [PLAN.md](PLAN.md). Nothing is sold and nothing is locked |

## Licence risks

Five open questions are in [DEPENDENCY_AUDIT.md](../DEPENDENCY_AUDIT.md#open-questions). The two to settle before a commercial release are the anatomy models, whose two published licence statements differ, and the star catalogue, which is ShareAlike.
