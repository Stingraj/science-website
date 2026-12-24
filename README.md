# SCIENCE

Explore everything. Understand anything. Discover more.

SCIENCE is a scientific observatory that runs in a web browser: 84 laboratories where you can change an experiment, measure what happens, record it and compare, a course in five levels beside each of them, 143 short films in which a moving camera explains what you see, 100 longer ones that follow one idea through several laboratories, 72 chapters that lead from a sliding book to quantum theory and the open questions of physics, and an atlas of 15,574 real objects with a page and a flight for each. There is nothing to install and no server. Projects stay on your device until you export or share them.

| Department | Laboratories | A few of them |
| --- | --- | --- |
| Research & Discovery | 17 | Molecules, proteins, orbitals, a human cell, DNA, anatomy, nerves, crystals |
| Physics & Engineering | 40 | Gravity, fluids, a wind tunnel, circuits, bridges, rainbows, curved space, Bell's test, a small quantum computer, the Higgs field |
| Space & Astronomy | 16 | The Solar System on any date, black holes, galaxies, flights to Mars, eclipses, the cosmic web |
| Scientific Computing | 11 | Python notebooks, data, statistics, symbolic maths, graphs, neural networks |

## The courses

Every laboratory has a course with five levels. No level is locked.

1. **See.** The laboratory sets itself up and says what to look for.
2. **Measure.** You take readings from the running experiment, fill a table and find the rule in it.
3. **Calculate.** Problems with new numbers each time. The answer is checked, typical mistakes are explained, and you can compare it with the experiment.
4. **Derive.** You build a formula line by line. Every line that does not hold comes with a reason.
5. **Research.** You say what you expect, take readings, and they decide. At the end stands what nobody knows yet. The result can be kept as a project.

## The films

A film is not a recording. The laboratory runs live while a camera is flown through it and a narrator says what to look at. The numbers in the narration are read from the running experiment. You can stop anywhere, turn the scene, open the laboratory at that moment, or read the whole film as text. Each one ends by handing you the controls and asking a question. [docs/TOPICS.md](docs/TOPICS.md) lists them all.

Every shot of every film is played by a test. In 352 of the 718 shots the test also checks what the narrator claims against the instruments. The other 366 state facts that no instrument in the scene can show; those were read against sources in a separate review.

## The connections

Science is one building, and 100 films walk through it. Each follows one idea through two to five laboratories: from an atom to a star, from a guitar string to an electron, from your breath to the oldest light. On the way a ruler of sizes shows how far the jump goes, and the narrator says what the two places have in common. A map shows all laboratories by size, with the films as arcs between them. Each film has an address such as `/connections/atom-to-star.html`. [docs/CONNECTIONS.md](docs/CONNECTIONS.md) lists them all.

Here every one of the 585 shots makes a claim that a test compares with the running experiment, and every number written into a text has an entry that says where it comes from.

## The theory

Physics from the ground up, in 72 short chapters and nine parts: motion, waves and crowds, fields and light, space and time, how the quantum began, its rules, what it builds, the deepest level we know, and the edge of knowledge. A chapter uses only what earlier chapters have explained, and a map shows what rests on what. Pick anything, such as black holes or the Higgs field, and it lists the way there.

Every chapter has three depths, and you choose how far to go: the idea in everyday words, an example with numbers, and the mathematics. It also has a film, tells how we know it and where the idea ends, and asks one question. Chapters are marked as well tested (62), partly open (8) or not tested yet (2). Each has an address such as `/theory/uncertainty.html` and can be read without JavaScript.

## The atlas

From atomic nuclei to giant stars: planets, moons, asteroids, comets, planets of other stars, named stars, constellations, space missions, elements, nuclei and molecules of life. Each object has its own address, such as `/atlas/moon/io.html`, with a short flight around it, its measured values beside those of its kind, its neighbours and its source. A map shows everything by size, and lists can be searched, sorted and saved.

No page was written by hand. A program builds sentences, charts and camera moves from published tables, and every page is checked by calculation. What the tables do not say is listed as unknown; planets of other stars are drawn as plain balls because nobody has seen them. How it is made: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#how-the-atlas-is-made).

## Evidence

Every laboratory states how it works, how sure it is, and what kind of evidence you are looking at: measured, published, simulated, illustrative or hypothetical.

**It is an educational and exploratory tool.** It is not validated for medical, clinical, engineering or safety decisions.

## Run it

You need Node 22 or newer.

```bash
npm ci
```

```bash
npm run dev
```

The notebook's Python packages (NumPy, SciPy, pandas, SymPy, Matplotlib) come from the jsDelivr network by default. To serve them yourself, which also makes the site work without any outside address, run this once. It downloads about 340 MB, checks each file and keeps about 45 MB:

```bash
npm run pyodide:vendor
```

## Test it

```bash
npm test
```

```bash
npm run build && npm run test:e2e -- --trace off
```

The first command checks the calculations. The second drives the finished site in Chromium; it needs `npx playwright install chromium` once, and the Python packages from the step above. What was tested, and what was not, is in [docs/STATUS.md](docs/STATUS.md).

## Put it online

`npm run build` writes a static site to `dist/`, about 15,900 files with one page for each object of the atlas and each chapter of the theory. Any static host can serve it, from the root or a sub-folder. Set `SITE_URL=https://your.address` to get a sitemap and full addresses for search engines; on Vercel this happens by itself.

- **Vercel, Netlify, Cloudflare Pages:** build command `npm run pyodide:vendor && npm run build`, output folder `dist`.
- **Your own server:** copy `dist/`. Serve `.wasm` as `application/wasm`, use HTTPS, and compress text and WebAssembly files.
- **Security policy:** it is written into the built page. To limit which sites may embed laboratories, also send the `frame-ancestors` header described in [INTEGRATION_ARCHITECTURE.md](INTEGRATION_ARCHITECTURE.md#security).

A test version runs at <https://science-website-beta.vercel.app>. Every push to a branch makes its own preview there, and a push to `main` replaces the test version.

## Read more

| Document | About |
| --- | --- |
| [docs/STATUS.md](docs/STATUS.md) | What works, how that was checked, and what does not work |
| [docs/TOPICS.md](docs/TOPICS.md) | The films: rules, camera language, list |
| [docs/PLAN.md](docs/PLAN.md) | Phases, next steps, editions |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Structure, how to add a laboratory, security, design system |
| [INTEGRATION_ARCHITECTURE.md](INTEGRATION_ARCHITECTURE.md) | File formats, links, embedding in other products |
| [DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md) | Every library, why it was chosen, and open licence questions |
| [SOFTWARE_ATTRIBUTIONS.md](SOFTWARE_ATTRIBUTIONS.md) | Data, models and images |
| [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) | Licence texts, generated by `npm run licenses` |

## Licence

SCIENCE's own code has no open licence yet; all rights are reserved until its owner decides. Third-party parts keep their own licences.
