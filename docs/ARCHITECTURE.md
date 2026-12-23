# Architecture

SCIENCE is a static web application. There is no server to run, and nothing a visitor makes leaves their browser unless they export or share it.

## Layers

| Folder | Holds | May use |
| --- | --- | --- |
| `src/science` | Engines: pure calculations with no screen, no DOM and no 3D. Tested in Node | Nothing above it |
| `src/core` | Universe Engine (three.js scene, camera, labels, picking, quality), exports, Python client, units | `science` |
| `src/labs` | One file per laboratory | `core`, `science`, `ui` |
| `src/ui` | The laboratory shell, plots, controls | `core`, `workspace` |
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

## Scientific integrity

Six kinds of evidence are kept apart everywhere: measured, published, simulated, illustrative, hypothetical and AI-generated. Nothing in the application is AI-generated content today. Each has a colour, a shape and a word, so colour is never the only sign. The kind travels into captions, reports and exported runs.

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
