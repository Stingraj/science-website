# Dependency audit

Checked on 23 December 2026 against the npm registry, each project's own repository and the installed files. Exact licence texts are in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md); data, models and images are in [SOFTWARE_ATTRIBUTIONS.md](SOFTWARE_ATTRIBUTIONS.md).

This is a record of evidence, not legal advice. Items marked **Review** need a lawyer's or the licensor's answer before a commercial release.

## How the choices were made

1. It has to run in the browser, so a visitor needs no installation and we need no compute server for ordinary use.
2. Its licence has to allow commercial redistribution without obliging us to publish our own source.
3. It has to be maintained, or small and stable enough that we could maintain it.
4. Where a textbook method is short and can be checked against known answers, we wrote it ourselves and test it. That covers most of the physics.

All runtime dependencies run on any system with a current browser. Building needs Node 22 or newer on Linux, macOS or Windows.

## What ships

"Releases" counts versions published in the last twelve months. Sizes are gzip-compressed downloads.

### 3D and interface

| Package | Version and date | Releases | Licence | Size and performance | Integration | Why it was chosen |
| --- | --- | --- | --- | --- | --- | --- |
| [three](https://github.com/mrdoob/three.js) ([docs](https://threejs.org/docs/)) | 0.188.0, 2026-12-21 | 10 | MIT | 157 kB, loaded with the first 3D view. Needs WebGL 2 | Direct. Minor versions can break code, so the version is pinned by the lock file | The most complete browser 3D library, with glTF import and export |
| [react](https://github.com/react/react), react-dom ([docs](https://react.dev)) | 19.3.1, 2026-10-14 | 396 with previews | MIT | Part of the 89 kB first load | Easy | Interface only. It never touches the 3D frame loop |
| [zustand](https://github.com/pmndrs/zustand) | 5.1.1, 2026-12-22 | 9 | MIT | About 1 kB | Easy | Small shared state |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | 1.3.0, 2026-09-25 | 4 | MIT | Small WebAssembly decoder | Easy | Keeps the anatomy and spacecraft models at 11 MB in total |
| [Archivo](https://github.com/Omnibus-Type/Archivo), [STIX Two](https://github.com/stipub/stixfonts) through Fontsource | 5.3.1, 2026-12-06 | 2 | OFL-1.1 | Self-hosted, so no request leaves the site | Easy | Archivo has a width axis; STIX is made for scientific symbols. The OFL does not allow selling the fonts on their own, and a modified font may not keep a reserved name |

### Science

| Package | Version and date | Releases | Licence | Size and performance | Integration | Why it was chosen |
| --- | --- | --- | --- | --- | --- | --- |
| [astronomy-engine](https://github.com/cosinekitty/astronomy) | 2.1.19, 2023-12-14 | 0 | MIT | 32 kB. A full set of planets takes well under a millisecond | Easy | Planet positions, eclipses and seasons, tested by its author against NOVAS and JPL Horizons. **No release for three years**: stable and self-contained, but we may have to maintain it |
| [@rdkit/rdkit](https://github.com/rdkit/rdkit) ([docs](https://www.rdkitjs.com)) | 2026.9.3, 2026-11-26 | 5 | BSD-3-Clause | 2.4 MB WebAssembly, loaded only for chemistry | Medium: objects must be freed by hand | Descriptors, canonical SMILES, 2D drawings and pattern search |
| [openchemlib](https://github.com/cheminfo/openchemlib-js) | 9.26.0, 2026-11-11 | 12 | BSD-3-Clause | 338 kB plus 1.4 MB of force-field data | Medium | Builds 3D shapes and minimises them with MMFF94. The browser build of RDKit has no 3D functions (checked by listing its methods) |
| [pyodide](https://github.com/pyodide/pyodide) ([docs](https://pyodide.org)) | 314.0.8, 2026-11-13 | 20 | MPL-2.0 | 3.6 MB core, about 45 MB of packages when all are used. The first answer takes several seconds | Hard: worker, sealed sandbox, time limit | Real CPython with NumPy, SciPy, pandas, SymPy and Matplotlib, with no server running anyone's code |
| [mathjs](https://github.com/josdejong/mathjs) ([docs](https://mathjs.org)) | 15.3.0, 2026-11-23 | 3 | Apache-2.0 | 182 kB | Easy. Formulas pass a list of allowed names before they are compiled | Formula parsing and symbolic derivatives while you type |

### Text, files and storage

| Package | Version and date | Releases | Licence | Integration | Use |
| --- | --- | --- | --- | --- | --- |
| [katex](https://github.com/KaTeX/KaTeX) | 0.19.1, 2026-10-23 | 35 | MIT | Easy | Equations |
| [marked](https://github.com/markedjs/marked) | 18.4.4, 2026-12-22 | 32 | MIT | Easy | Markdown in notes and notebooks |
| [dompurify](https://github.com/cure53/DOMPurify) | 3.5.2, 2026-12-20 | 25 | MPL-2.0 or Apache-2.0, our choice | Easy | Cleans every piece of formatted text before it is shown |
| [codemirror](https://github.com/codemirror/dev) family | 6.x, latest 2026-12-22 | up to 38 | MIT | Medium | Code editor |
| [papaparse](https://github.com/mholt/PapaParse) | 5.7.2, 2026-12-14 | 7 | MIT | Easy | CSV import |
| [read-excel-file](https://gitlab.com/catamphetamine/read-excel-file) | 9.3.32, 2026-12-22 | 57 | MIT | Easy | Excel import. SheetJS was not used because its last version on npm dates from March 2022 |
| [idb](https://github.com/jakearchibald/idb) | 8.0.4, 2026-10-06 | 1 | ISC | Easy | Projects in the browser's database |
| [fflate](https://github.com/101arrowz/fflate) | 0.8.4, 2026-12-07 | 6 | MIT | Easy | ZIP files for image sequences |

### Python packages inside the notebook

Pyodide's own builds of CPython 3.14's standard library and 16 packages, among them NumPy, SciPy, pandas, SymPy and Matplotlib. Licences are BSD-style, PSF-style and MIT; SciPy and NumPy carry OpenBLAS (BSD-3-Clause). Every file is checked against the SHA-256 in Pyodide's lock file when it is downloaded.

### Build and test tools

These do not ship: Vite, TypeScript, Vitest, Playwright, axe-core, glTF Transform, sharp and d3-celestial (used once to extract constellation figures). `npm audit --omit=dev` reports no known vulnerability in what ships. The tools have four moderate advisories in `glob` and `minimatch`, which only see our own file names.

## Attribution, modification and rebranding

| Licence | What the text asks for | How we meet it |
| --- | --- | --- |
| MIT, ISC, BSD, BlueOak | Keep the notice. BSD-3 also forbids using the authors' names to promote a product | Full texts are served with the application and linked from "Data and software credits" |
| Apache-2.0 | Keep the notices and state changes to files | Files are unmodified |
| MPL-2.0 (Pyodide) | Publish changes made to MPL files and say where the source is. It does not extend to our own files | We use the official files unmodified and link to the source. **If anyone patches Pyodide, that patch must be published** |
| OFL-1.1 (fonts) | Keep the licence with the fonts | Included, unmodified |

None of the runtime packages restricts commercial use or requires its brand to appear. None gives permission to use its name or logo as ours.

## Projects named in the brief that do not ship

Licence statements were read in each project's repository on the same day.

| Project | Licence in its repository | Decision |
| --- | --- | --- |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | MIT | Good library, not needed. Simulations update thousands of objects per frame, which is simpler with one imperative engine |
| WebGPU | Browser standard | Not used yet. WebGL 2 runs in every current browser. three.js has a WebGPU renderer we can move to later |
| [Plotly.js](https://github.com/plotly/plotly.js) | MIT | Good, but its standard bundle is about 1.6 MB compressed. Our own SVG charts share the design and export to SVG and CSV |
| [ParaView](https://github.com/Kitware/ParaView) | BSD-3-Clause | A desktop and server application. [vtk.js](https://github.com/Kitware/vtk-js) (BSD-3-Clause) is the part to use if we need large volume data |
| [Avogadro](https://github.com/OpenChemistry/avogadrolibs) | BSD-3-Clause | A desktop editor in C++. RDKit and OpenChemLib cover our needs in the browser |
| [Open Babel](https://github.com/openbabel/openbabel) | GPL version 2 | Not bundled: shipping it would bring GPL obligations. Could run as a separate conversion service. **Review** before doing so |
| [Biopython](https://github.com/biopython/biopython) | Biopython License, parts also BSD-3-Clause | Used once to check our alignment scores, which matched. Can be loaded in the notebook later |
| [BioJava](https://github.com/biojava/biojava) | LGPL-2.1 | Needs a Java server. No feature needs it today |
| [LAMMPS](https://github.com/lammps/lammps) | GPL version 2 | Not bundled. The right engine for a future compute service, run as a separate program. **Review** the arrangement first |
| [OpenFOAM](https://github.com/OpenFOAM/OpenFOAM-dev) | GPL version 3 or later | Same as LAMMPS. The name is a trade mark of OpenCFD with [its own policy](https://www.openfoam.com/opencfd-limited-trade-mark-policy), separate from the code licence |
| [SPlisHSPlasH](https://github.com/InteractiveComputerGraphics/SPlisHSPlasH) | MIT. Its external parts have their own terms | Desktop C++. Our water tank uses a simpler published method. A candidate for the compute service |
| [FreeCAD](https://github.com/FreeCAD/FreeCAD) | LGPL-2.1 | Desktop. We exchange files with it instead: STL, DXF and GLB |
| [SymPy](https://github.com/sympy/sympy), [SciPy](https://github.com/scipy/scipy) | BSD-3-Clause | **Used**, inside Pyodide |
| [SageMath](https://github.com/sagemath/sage) | GPL as a whole | Several gigabytes, no browser build. SymPy covers our present scope |
| [JupyterLab](https://github.com/jupyterlab/jupyterlab), [JupyterLite](https://github.com/jupyterlite/jupyterlite) | BSD-3-Clause | We read and write the Jupyter `.ipynb` format and keep our own small interface, so notebooks look and save like every other experiment |
| [PyTorch](https://github.com/pytorch/pytorch) | BSD-style | No browser build. Our teaching networks are small enough for plain TypeScript. Needs the compute service for real training |
| [Astropy](https://github.com/astropy/astropy) | BSD-3-Clause | Pyodide has a build, so it can be added to the notebook. Not loaded today |
| [OpenSpace](https://github.com/OpenSpace/OpenSpace) | MIT | Desktop application for domes. Studied, nothing copied |
| [NASA Eyes](https://science.nasa.gov/eyes/), [PhET](https://phet.colorado.edu/) | Not checked: no code or artwork taken | Studied as references only |
| [3Dmol.js](https://github.com/3dmol/3Dmol.js), [Mol*](https://github.com/molstar/molstar) | BSD-3-Clause, MIT | Both capable. We draw molecules in our own engine so that they share controls, capture and export with every other laboratory |

## Open questions

| Item | Evidence | What to do |
| --- | --- | --- |
| **BodyParts3D anatomy** | The licensor's page states CC BY 4.0 (updated 27 February 2025). The [mirror on GitHub](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D) our copy came from still states CC BY-SA 2.1 Japan | **Review.** Get written confirmation from the Database Center for Life Science |
| **HYG star catalogue** | CC BY-SA 4.0. `stars.bin` is a filtered copy | **Review** what ShareAlike means for this file. We treat the file, not the application, as covered. Hipparcos and Gaia could replace it |
| **javascript-natural-sort** | A dependency of mathjs. MIT is stated in a file header and the package has no licence file | Low risk. The header is reproduced in the register |
| **NASA material** | NASA asks that its insignia are not used and that no endorsement is implied | No insignia are used. Keep it so in marketing |
| **The name SCIENCE** | A common word, and the title of an established journal published by the AAAS | **Review.** Do a trade mark search before launch |
