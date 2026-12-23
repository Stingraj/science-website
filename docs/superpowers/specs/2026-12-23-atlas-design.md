# The atlas: a page and a camera flight for more than 10,000 real objects

Approved in conversation on 23 December 2026 as stage 1 of going a hundred times bigger.

## Why

The site already holds thousands of real things as dots in a cloud. A dot cannot be read, compared, shared or found. The atlas gives each one a place of its own, so that people arrive at one object and keep exploring.

## Goals

- More than 10,000 objects, each with: a camera flight through a scene built from its own values, facts, a place among its kind, what nobody knows about it, neighbours, a source, and an address search engines can read.
- One map on which everything lies, from an atomic nucleus to a giant star.
- Every page checked by calculation. Nobody can read 10,000 pages, so nothing on them may depend on somebody having done so.

## Not goals, and what would make it a failure

- No hand-written sentence about a single object, except where the site already has a checked one.
- No invented looks. Where a surface has never been seen, the scene shows a plain body and says so.
- No data under unclear terms. No claim that a planet is habitable or that a comet will be visible.
- No page that only repeats a table row.

## Ways considered

1. **Generated from data (chosen).** Large, checkable, honest about gaps. Risk: pages sound alike. Answer: sentences are chosen by what is unusual about the object, and each kind has its own scene.
2. **Deeper laboratories first.** Better for schools, adds few pages. This is stage 2.
3. **Ten thousand hand-written films.** At the error rate the review measured, about 5,000 wrong statements.

## What is in it

| Kind | Rule | Source | Terms |
| --- | --- | --- | --- |
| Planets of other stars | every confirmed one in the catalogue | Open Exoplanet Catalogue | MIT |
| Asteroids and dwarf planets | named, size measured, and at least 10 km across or outside the main belt | NASA/JPL Small-Body Database | US Government |
| Comets | every periodic comet with a number or a known return | NASA/JPL Small-Body Database | US Government |
| Moons and planets | every one with a published orbit | NASA/JPL Solar System Dynamics | US Government |
| Atomic nuclei | every one with a measured or estimated mass | AME2020; half-lives from ENDF/B-VIII.0 | public |
| Elements | all 118 | mendeleev | MIT |
| Named stars, constellations | those already in the site | HYG 4.1, d3-celestial | CC BY-SA 4.0, BSD |
| Proteins, spacecraft | those already in the site | PDB, NASA/JPL Horizons | CC0, US Government |

## Rules for the text

- A number in a sentence is read from the data or worked out by a stated formula. The page says which.
- Values that contradict each other (a planet whose period, distance and star mass break Kepler's third law) are shown as published, marked as contradicting, and not used to work out anything else.
- Missing values are listed under "Not known", in words.

## Addresses

Each object gets a real HTML file, `atlas/<kind>/<name>.html`, written at build time. It holds the full text without JavaScript, then the app takes over. A site map is written when the build knows its public address. The site stays a set of static files that runs from any folder.

## Left to the builder

Layout, wording, shot lists, chart form. The existing look and the existing film player are used.
