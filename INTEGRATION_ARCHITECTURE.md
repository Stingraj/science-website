# Integration architecture

How SCIENCE exchanges work with other products. Everything described under "Works today" is covered by an automated test.

## What was found

The sibling products (ANIMATE, MOTION, FILM, SCULPT, PAINT, WORLD, GAME) were looked for among the repositories this work could see, by name. None was there, so no private interface to them exists to connect to. SCIENCE therefore offers two public routes that any of them can use without a special agreement:

1. **Files** in open formats.
2. **Live embedding** of a laboratory in a page, driven by messages.

There are no buttons for products that cannot answer.

## Which route suits which product

| Product | Route that works today | Test |
| --- | --- | --- |
| ANIMATE | Animated GLB: the moving scene with one keyframed clip | 180 frames, one clip, objects really move |
| MOTION | Numbered PNG frames in a ZIP; CSV of every graph; live embedding stepped frame by frame | 150 frames at 1920 px; CSV; `step` |
| FILM | Video recorded in the browser; PNG up to 3840 px, or 7680 px through embedding | Video file is produced; PNG size checked |
| SCULPT | GLB and STL of anatomy, molecules, gears and any other scene | Exported and parsed for seven laboratories |
| PAINT | PNG at high resolution; SVG of every chart | Both checked |
| WORLD | GLB of planets, surfaces and landscapes | As SCULPT |
| GAME | Live embedding: set, step and read an experiment | Full command set |

Importing these files **into** the sibling products has not been tested, because the products were not available. The files open in anything that follows the open standards, for example Blender for GLB.

## File formats

| Format | Direction | Used for |
| --- | --- | --- |
| `.science.json` | in, out | A whole project: runs, notes, hypotheses, notebooks, data |
| `.ipynb` | in, out | Notebooks, readable by Jupyter |
| CSV | in, out | Datasets, graphs, readings |
| XLSX, JSON | in | Datasets. The Excel format from before 2007 is refused with advice |
| MOL, SDF, XYZ, PDB | in | Molecules and proteins |
| SDF, XYZ | out | Molecules, atoms of a simulation |
| FASTA | in, out | Sequences and alignments |
| GLB, STL, DXF | out | 3D scenes, printable parts, gear outlines |
| PNG, SVG, WebM or MP4, ZIP | out | Pictures, charts, video (format depends on the browser), frame sequences |
| HTML | out | A printable report |

### Project file, version 1

```json
{
  "format": "science-project",
  "version": 1,
  "exported": "2026-12-23T03:00:00.000Z",
  "project": { "id": "…", "name": "…", "folder": "…", "summary": "…", "notes": "Markdown", "hypotheses": [], "references": [], "readOnly": false },
  "runs": [{ "id": "…", "lab": "projectile", "title": "…", "params": {}, "seed": 1, "readouts": [], "series": [], "method": {}, "observation": "…", "version": 1 }],
  "docs": [{ "id": "…", "kind": "notebook", "name": "…", "data": {} }]
}
```

Every field is checked on the way in: wrong types are replaced, lists are cut to a maximum length, unknown laboratories are cleaned, only `http` and `https` links survive, pictures must be embedded image data, and names such as `__proto__` are dropped. `readOnly` is a courtesy that hides editing. It is not access control: whoever holds the file can change it.

A run stores its laboratory, all settings, the random seed, the camera and the method, so "Reproduce this run" starts it again exactly. Laboratories that depend on frame timing repeat their settings and seed exactly, and their numbers closely.

## Links

`#/lab/<id>?s=<state>` holds a complete setup: settings, seed and camera, compressed. Values outside a setting's range are brought back into it. `#/lab/<id>?preset=<name>` opens a named starting point.

## Embedding, protocol 1

```html
<div id="stage" style="height: 480px"></div>
<script type="module">
  import { embed } from 'https://YOUR-SCIENCE-ADDRESS/science-embed.js'
  const lab = await embed(document.querySelector('#stage'), { lab: 'gravity', preset: 'figure-eight' })
  await lab.set({ m1: 2 })
  const { readouts } = await lab.get()
  const model = await lab.animation({ frames: 120, fps: 30 })
</script>
```

A working page is at `embed-demo.html`. The 73 laboratories with a stage of their own can be embedded, and so can each of the 143 topics and the 100 connections.

`target` is an element or a selector. `embed(target, options)` takes `lab` or `film`, `preset`, `state` (the `s` value of a link), `caption` (default true), `play` (default true), `timeout` in milliseconds and `base`.

| Command | Arguments | Answer |
| --- | --- | --- |
| `describe()` | | Settings with ranges and units, starting points, the method and its evidence |
| `get()` | | Settings, readings, model time, camera, a link to this state |
| `series()` | | The data behind every graph |
| `set(params)` | any settings | The settings after checking |
| `preset(name)` | a starting point | The settings |
| `play()`, `pause()`, `reset()` | | |
| `speed(value)` | 0 to 64 | |
| `step({ frames, dt })` | up to 600 steps | As `get()`. Use it with `pause()` to render frame by frame |
| `camera([x, y, z, tx, ty, tz])` | position, then target | |
| `image({ width, labels })` | 64 to 7680 px | PNG as a Blob |
| `model({ format })` | `glb` or `stl` | Blob |
| `animation({ frames, fps })` | up to 900 frames | Animated GLB as a Blob |

`lab.on(event, handler)` hears `change`, `select`, `notice` and `ready`. `lab.remove()` takes the laboratory away.

### Films

A film is a laboratory with a camera script, a narrator and a list of claims. Name one instead of a laboratory; the names are the last part of a film's address, and all of them are in `src/topics/library.json` and `src/connections/library.json`. A connection changes its laboratory on the way; the commands stay the same.

```html
<div id="stage" style="height: 560px"></div>
<script type="module">
  import { embed } from 'https://YOUR-SCIENCE-ADDRESS/science-embed.js'
  const film = await embed(document.querySelector('#stage'), { film: 'why-seasons', play: false })
  film.on('shot', ({ number }) => console.log('now showing shot', number))
  await film.shot(3)
  await film.play()
</script>
```

| Command | Answer |
| --- | --- |
| `describe()` | Title, laboratory, sources, and every shot with its narration, length and camera |
| `get()` | Shot on screen, whether it plays, the experiment's settings and readings |
| `play()`, `pause()` | |
| `shot(number)` | Jumps to a shot, counted from 1. The experiment is first run up to that moment, and the answer comes when the shot is on the screen |

Events: `ready`, `shot` with its `number`, and `end`. `embed` returns the film once its first shot is on the screen, so commands sent after that are never lost. A film takes only these commands. To change the experiment itself, embed its laboratory.

From a film's own page, "More" saves three files for other tools: captions as WebVTT; the shot list as JSON (`format: "science-shots"`), with the start and end of each shot, narration, settings and camera; and a video of the running film (MP4 or WebM, whichever the browser can record), made in real time.

### Messages

Underneath, messages are `{ science: 1, id, do, …arguments }`, answered by `{ science: 1, id, ok, result }` or `{ science: 1, id, ok: false, error }`.

### Security

- A laboratory obeys only the page that directly contains it, and answers only that page.
- It never reads the visitor's projects and offers no command that could.
- Events go to whichever page embeds it. They contain settings and selected objects, nothing about the visitor.
- By default any site may embed. To allow only yours, have the server send this header; it cannot be set from inside the page:

```
Content-Security-Policy: frame-ancestors 'self' https://your-product.example
```

## Planned, not built

| Need | What it takes |
| --- | --- |
| Accounts and shared projects | A server with sign-in, storage and per-project roles. The project file above is the intended payload |
| Hosted computing | A job queue that runs each job in its own container with limits on time, memory and network. Never in the web server |
| Direct hand-over to a sibling product | That product's own import address or message protocol. The formats above stay the same |
| AI Research Studio | A model provider's key kept on a server, limits on use, and answers labelled as AI-generated beside the run they describe |
