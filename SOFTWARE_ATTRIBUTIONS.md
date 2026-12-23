# Data, models and image attributions

Each file's source, licence and every change made to it are also in [`public/data/PROVENANCE.json`](public/data/PROVENANCE.json), which the application reads. Software is in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md). The same credits appear in the application under "Data and software credits".

## Measured and published data

| What | Source | Licence as stated | What we changed |
| --- | --- | --- | --- |
| Stars: position, brightness, colour | [HYG 4.1](https://codeberg.org/astronexus/hyg), David Nash, from Hipparcos, the Yale Bright Star Catalogue and Gliese | CC BY-SA 4.0. See the open question in the [audit](DEPENDENCY_AUDIT.md#open-questions) | Kept stars of magnitude 7.0 or brighter, or within 60 parsecs, that have a valid distance |
| Constellation figures | [d3-celestial 0.7.35](https://github.com/ofrohn/d3-celestial), Olaf Frohn | BSD-3-Clause | Joined to catalogue stars. Twelve vertices had no star within 0.35° |
| 5,314 asteroids and dwarf planets, 506 comets | [NASA/JPL Small-Body Database](https://ssd-api.jpl.nasa.gov/doc/sbdb_query.html) | US Government work, public domain; JPL asks to be credited | Named asteroids with a measured size, in the main belt from 10 km; comets with a permanent number |
| 460 moons | [NASA/JPL Solar System Dynamics](https://ssd.jpl.nasa.gov/sats/) | As above | Three tables joined. Two misspelled names corrected |
| 3,338 atomic nuclei in the atlas: mass, half-life, decays, share in nature, year of discovery | [NUBASE2020](https://doi.org/10.1088/1674-1137/abddae), F. G. Kondev and others, *Chinese Physics C* 45, 030001 (2021) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Ground states only, ten columns. Estimated values are marked as estimated |
| Paths of fifteen spacecraft; orbits of three asteroids and three comets | [NASA/JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) | Published for public use; the service states no separate data licence | Thinned to what a smooth curve needs, by `scripts/assets/build_missions.mjs` and `build_small_bodies.mjs`. Dates after the download are forecasts |
| Masses, charges and spins of the seventeen particles, lifetimes and strengths of the forces | [Particle Data Group 2024](https://doi.org/10.1103/PhysRevD.110.030001), *Review of Particle Physics* | Single measured values, cited as facts | Rounded for display |
| Exoplanets | [Open Exoplanet Catalogue](https://github.com/OpenExoplanetCatalogue/open_exoplanet_catalogue), Hanno Rein and others ([arXiv:1211.7121](https://arxiv.org/abs/1211.7121)) | MIT, citation requested | Confirmed planets only, 13 columns, values unchanged |
| Chemical elements | [mendeleev 1.4.0](https://github.com/lmmentel/mendeleev), Łukasz Mentel | MIT | Selected columns, values unchanged |
| Masses and binding energies of nuclei | [AME2020](https://doi.org/10.1088/1674-1137/abddaf), Wang and others, through [periodictable 2.1.0](https://github.com/python-periodictable/periodictable) | Public domain (the package) | Binding energy per nucleon computed. Half-lives of the decay chains typed from [NUBASE2020](https://doi.org/10.1088/1674-1137/abddae) |
| Protein and DNA structures | [Worldwide Protein Data Bank](https://www.wwpdb.org/), snapshot of 1 January 2024 | CC0 1.0 | Decompressed only |
| Carbon dioxide at Mauna Loa | [NOAA Global Monitoring Laboratory](https://gml.noaa.gov/ccgg/trends/), through datasets/co2-ppm | Public domain, packaging PDDL | Three columns kept |
| Global temperature | NASA GISTEMP and NOAA, through [datasets/global-temp](https://github.com/datasets/global-temp) | Public domain, packaging PDDL | Rearranged, values unchanged |
| Penguins | Kristen Gorman and the Palmer Station LTER, through [palmerpenguins](https://allisonhorst.github.io/palmerpenguins/) | CC0 | Columns renamed |

## Models and images

| What | Credit | Licence as stated | What we changed |
| --- | --- | --- | --- |
| Human anatomy | BodyParts3D, © The Database Center for Life Science licensed under [CC Attribution 4.0 International](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) | CC BY 4.0. See the open question in the [audit](DEPENDENCY_AUDIT.md#open-questions) | Grouped into eight systems, simplified and compressed. From one adult male body model |
| Planets, the Moon, the Sun, the Milky Way | [Solar System Scope](https://www.solarsystemscope.com/textures/), based on NASA data | CC BY 4.0 | Resized, saved as WebP. Some colours are the author's artistic choice |
| Other moons, Pluto, Charon | [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources), NASA/JPL-Caltech, USGS | Free and without copyright, by NASA's statement | Saved as WebP. Blank areas were never photographed |
| Spacecraft, asteroid Bennu | NASA 3D Resources | As above | Simplified. Bennu's surface normals recomputed |
| Cassiopeia A | NASA 3D Resources, from Chandra, Spitzer and optical data | As above | Simplified. Colours mark components, not visible light |

NASA and JPL do not endorse SCIENCE, and no NASA insignia are used.

## Made for SCIENCE

The snow crystal is computed by `scripts/assets/snow-crystal.mjs` with Reiter's published model. Page pictures are photographs of our own laboratories, taken by `scripts/capture-labs.mjs`; film pictures are frames of the films, taken by `scripts/film-check.mjs --stills`. The example project holds six real runs recorded by `scripts/make-example.mjs`.
