# Architecture

SCIENCE is a static web application. There is no server to run, and nothing a visitor makes leaves their browser unless they export or share it.

## Layers

| Folder | Holds | May use |
| --- | --- | --- |
| `src/science` | Engines: pure calculations with no screen, no DOM and no 3D. Tested in Node | Nothing above it |
| `src/core` | Universe Engine (three.js scene, camera, labels, picking, quality), exports, Python client, units | `science` |
| `src/labs` | One file per laboratory | `core`, `science`, `ui` |
| `src/topics` | The scripts of the films. `library.json` is the generated list the pages read | `core` types |
| `src/connections` | The films that lead through several laboratories (`parts`), their sources, and the check of the numbers in their texts (`numbers`). `library.json` is the generated list for the map and the cards | `topics` types, `core` types |
| `src/atlas` | The kinds of objects: how rows of a table become text, values, neighbours and a film (`kinds`), their 3D scenes (`scenes`), the map and the search (`ui`) | `core`, `science`, `topics` types |
| `src/theory` | The chapters (`parts`), which are data: texts, one worked example with its calculation, a film and sources. `library.json` is the generated list for the map, the search and the links | `science`, `core` types |
| `src/course` | The courses in five levels (`parts`), which are data: readings, problems, derivations and a question to settle. Also the formula language (`lines`), the check of typed answers (`answer`) and simple fits (`fit`) | `core` units, `science` data |
| `src/ui` | The laboratory shell, the film player, the course panel, plots, controls | `core`, `workspace`, `topics` |
| `src/workspace` | Projects, runs, comparison, reports, import checks | `core` |
| `src/pages` | Home, departments, learning, workspace, about, embedding | Everything |

`src/catalog.ts` is the single list of laboratories. Each one loads only when opened.

## How a laboratory is made

A laboratory exports one description:

```ts
export default {
  params: [/* what can be changed: range, unit, symbol */],
  presets: [/* named starting points */],
  method: { version, engine, numerics, resolution, timestep, evidence, evidenceNote, uncertainty, assumptions, limitations, references },
  guide: [/* steps that check themselves */],
  create(ctx) { return { update, readouts, charts, param, reset, downloads, files, unit, dispose } },
}
```

The shell builds everything else from it: controls, playback, graphs, the method panel, capture, exports, recording, comparison, links and embedding. A new laboratory gets all of these by existing, and cannot be published without stating its method and evidence.

The scale ruler appears only where `unit()` gives a real size. A chart of temperature against brightness has none.

## How a film is made

A film is a laboratory plus a script. A script is data, not code that draws:

```ts
{ id: 'why-seasons', lab: 'daylight', title, line, level, set: { /* first settings */ },
  shots: [{ title, say: 'Daylight there lasts {day} hours.', cam: { at: 'Your place', az: 20, el: 12, dist: 0.8, turn: 2 },
            set, ramp, play, speed, skip, show: ['day'], chart: 'year', holds: r => r.day > 16 }],
  yours: { /* controls to hand over */ }, deep: "the longer explanation, with mathematics", ask: { /* one question */ }, src: [/* sources */] }
```

- `{day}` in the narration is the laboratory's own reading at that moment. A script cannot print a number the laboratory does not have.
- `holds` is what the sentence claims, as a test, where the laboratory can measure it: 352 of 718 shots have one. `tests/e2e/films.spec.ts` plays every shot, checks `holds`, and checks that the readings, places and graphs the shot asks for exist.
- The camera is described relative to the laboratory's framing or to a named thing in it, so the same script works on any screen. `src/core/director.ts` turns it into motion.
- `scripts/film-check.mjs` does the same without the test runner, makes contact sheets, and with `--stills` takes the library pictures.

To add a film, append it to a file in `src/topics`, run `UPDATE=1 npx vitest run tests/unit/topics.test.ts` to refresh the list, and take its picture with `film-check.mjs --stills <id>`.

## How a connection is made

A connection is a film in acts. Each act names its laboratory, its settings and its shots:

```ts
{ id: 'atom-to-star', theme: 'sizes', title, line, level, thread: 'the common idea in one sentence',
  acts: [{ lab: 'atom', set, here: 'what the idea looks like in this place', shots },
         { lab: 'nuclei', set, over: 'what the narrator says on the way here', here, shots }],
  yours, deep, ask, src: ['codata', 'astro'], sums: [['half a million times', 7.074e6 / K.Ry], ['About three quarters', 'astro']] }
```

- `script()` flattens the acts into the list of shots that the player of all films reads, with the places where a new laboratory begins (`legs`). The player builds one laboratory at a time and frees the last one before the next is built. Its program is fetched while the act before is still playing.
- The crossing (`src/ui/Crossing.tsx`) keeps the last picture, moves a ruler of sizes and lasts until the next laboratory is ready, at least as long as its sentence.
- `holds` is compulsory. A shot without it does not compile.
- `sums` lists every number that stands in a text, with a calculation or a source. `src/connections/numbers.ts` finds numbers in sentences and formulas, in digits and in words, and judges whether the wording fits the value: “more than ten thousand” may stand for 13,500, not for 9,000. It cannot tell whether a source really says what it is named for; that is a reader's work.
- `print.ts` writes each connection as a plain page at build time.
- `node scripts/connections-doc.mjs` writes the list in [CONNECTIONS.md](CONNECTIONS.md), which also says how to add one.

## How a course is made

Every laboratory has one entry in a file of `src/course/parts`, with five levels:

```ts
pendulum: {
  aim: '…',                       // what somebody can do afterwards
  see: [/* only if the laboratory has no guide of its own */],
  measure: { text, t: { x: 'l1', y: 'T', at: [0.5, 1, 1.5, 2], set: {…} }, ask: { q, a, right, why }, holds },
  calc: [{ q, v: { L: [0.2, 3, 0.1] }, a: v => …, u: 's', hint, sol, traps: [[v => …, 'why this is wrong']], lab }],
  derive: { goal, given, start, steps: [{ ask, ok: [line, why], no: [[line, why], …] }], end },
  research: { q, text, guess, right, t, find: points => ({ i, say }), why, open },
}
```

The panel (`src/ui/Course.tsx`) knows nothing about any laboratory. It works through a `Bench` with five actions: read the instruments, change a setting, run the model forward, describe a setting, keep a run. The 3D shell and the page shell each provide one, so a table of readings is always taken from the experiment on the screen.

A formula is one line of text, such as `c^2 = a^2 + b^2`. The same line is typeset, spoken to screen readers, and checked with numbers. It is read by a small parser; nothing a visitor types is ever run as a program.

Two sets of tests hold the rules:

- `tests/unit/course.test.ts` works out every line of every derivation. The right one must be true for the given numbers and each wrong one false. Every problem is tried with several sets of numbers: the solution must contain the answer, whoever types the answer as it is printed must be right, and every typical mistake must be recognised at least once.
- `tests/e2e/course.spec.ts` opens every laboratory in a browser, takes the readings of levels 2 and 5 and compares problems with the instruments. The readings must support the answer that is marked right.

To add a course, write it and run `UPDATE=1 npx vitest run tests/unit/course.test.ts`, which also renews `library.json`, the list that the pages read.

## How a chapter is made

A chapter is one object in a file of `src/theory/parts`:

```ts
{ id: 'tunnelling', title, line, needs: ['schrodinger'], film: 'thin-wall-sloshing', at: 1, stand: 'tested',
  see: 'the idea, in everyday words', words: [['tunnelling', 'one sentence']],
  num: { eq: '…', say: 'what the letters mean', work: 'lets {a:2} through', v: () => ({ a: /* calculated */ }) },
  maths: '…', how: 'how we know', limits: 'where it ends', ask: { q, a, right, why }, src: [S.gamow] }
```

`tests/unit/theory.test.ts` holds the rules:

- `needs` names earlier chapters only, so the path has no circles.
- A word is explained once, and no easy text uses it before that. The page links a word back to its chapter.
- Every number in a worked example comes from `v`. It is compared with `tests/unit/helpers/theory-known.ts`, where each example was calculated a second time, in Python and with other constants (`scripts/theory-known.py`).
- Every formula can be typeset, every film and shot exists, and every source has an address.

`src/theory/print.ts` writes the same chapters as plain pages at build time, with formulas as MathML. To add a chapter, write it, add its second calculation, and run `UPDATE=1 npx vitest run tests/unit/theory.test.ts`.

## How the atlas is made

One file in `src/atlas/kinds` describes a kind of object:

```ts
{ id: 'moon', one: 'moon', many: 'Moons', dept: 'space', line, color,
  measures: { size: { label, unit, log, of: row => row.d, /* words for largest and smallest */ } },
  load: get => /* rows of the data files, as things with id, name and size */,
  page: (thing, all) => ({ title, line, about, facts, unknown, near, film, scene, visit, src, how }) }
```

- `page` is a pure function of the data, so the browser, the tests and the build all produce the same page. `tests/unit/atlas.test.ts` builds all of them and checks links, units, broken values, ranks and comparisons.
- `film` is a script like that of any other film. `scene` names one of four small stages (orbits, stars, nuclei, elements) or a laboratory of the platform. The film player does not know the difference.
- `scripts/atlas-pages.mjs` runs after the build and writes one HTML file per object with its text, so that it can be read without JavaScript and found by search engines. It stops the build if a link leads nowhere. Each file names the root of the site in a `<base>` element, so the site still works from any folder.
- `src/router.ts` joins two kinds of address: real ones for the atlas, the theory and the connections, and the older ones after `#` for everything else. The development server has no such files and uses `#/atlas/…`, `#/theory/…` and `#/connections/…`.

To add a kind, write its file, add it to `src/atlas/index.ts`, and run `UPDATE=1 npx vitest run tests/unit/atlas.test.ts` to refresh the lists for search and menus. Data come from `scripts/assets/build_atlas.mjs` (NASA/JPL), `build_nubase.mjs` (the nuclear table NUBASE2020) and `build_atlas_local.mjs` (files already in the project).

## Scientific integrity

Six kinds of evidence are kept apart everywhere: measured, published, simulated, illustrative, hypothetical and AI-generated. The application generates nothing with AI while it runs, so the last label is not used yet. The texts and code themselves were written with the help of an AI assistant; [STATUS.md](STATUS.md) says how they were checked and that no specialist has reviewed them. Each has a colour, a shape and a word, so colour is never the only sign. The kind travels into captions, reports and exported runs.

Source data is never edited in place. `public/data/PROVENANCE.json` lists every file's source, licence and transformation. In the Data Bench each cleaning step is replayed on the untouched original, whose fingerprint is stored with the run.

## Security

| Risk | Answer |
| --- | --- |
| Python written by a visitor or opened from a file | Runs in a worker with its own memory and a time limit. The page's content policy, which the worker inherits, blocks every address except our own files and the Python package host. No server runs anyone's code |
| Formulas | Parsed to a tree and checked against a list of allowed names. Never passed to JavaScript |
| Notes, references, imported files | Cleaned with DOMPurify, checked field by field |
| CSV opened in a spreadsheet | Cells that could start a formula are neutralised |
| Embedding | See [INTEGRATION_ARCHITECTURE.md](../INTEGRATION_ARCHITECTURE.md) |

The content policy is added to the production build only. Do not open untrusted notebooks in the development server.

## Rendering

WebGL 2 is required and its absence is explained on screen; laboratories without a 3D view still work. Quality adjusts itself to the measured frame time, or can be set by hand. The frame rate and time are shown in every laboratory. Drawing stops when nothing moves.

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Ink, panel, plot | `#03060f`, `#0a1226`, `#080f21` | Surfaces |
| Text, haze, dim | `#e8effc`, `#9eacca`, `#7d8bab` | Three strengths of text |
| Research | `#3fdcf0` | Department accent |
| Physics | `#5b95ff` | Department accent |
| Space | `#a990ff` | Department accent |
| Computing | `#7df0c0` | Department accent |
| Amber | | Only the Sun and warnings |

Archivo, widened for headings, carries the interface. STIX Two in italic marks symbols and variables, as in a printed paper. Chart colours have a fixed order, were tested for colour-blind separation, and use a second set with dash patterns in printed reports.
