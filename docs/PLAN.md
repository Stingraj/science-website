# Plan

## Where the seven phases stand

| Phase | State | Left to do |
| --- | --- | --- |
| 1 Foundation | Done | |
| 2 Visual exploration | Done: all five showcases, and [143 films](TOPICS.md) | |
| 2b Atlas | Done: 15,574 real objects, each with a page and a flight | More kinds, see below |
| 2c Theory | Done: 72 chapters in three depths, 16 laboratories and 43 films for them | A physicist should read it |
| 2d Courses | Done: five levels in each of the 84 laboratories, with exercises that check the answer | Teachers should try them with a class |
| 3 Scientific laboratories | Done for a first version: 84 laboratories | Listed gaps below |
| 4 Computational science | Done in the browser | Heavier jobs need hosted computing |
| 5 Research workspace | Done on one device | Accounts, online storage, working together |
| 6 Ecosystem | Open formats and embedding work | Direct links, once the other products can be reached |
| 7 Production readiness | Partly done | Real graphics cards, Safari and Firefox, expert review, a decision on the final address |

## Next, in order

1. **Try it on real devices.** Everything so far was tested in one browser engine with software graphics.
2. **Settle the open licence questions** in [DEPENDENCY_AUDIT.md](../DEPENDENCY_AUDIT.md#open-questions).
3. **Have specialists read the laboratories**, starting with anatomy, cell biology and chemistry, and the chapters of the theory.
4. **Classes without accounts, then accounts and shared projects**, using the present project file as the payload. Steps, costs and data: [plan for stage 4](superpowers/specs/2026-12-24-together-design.md).
5. **Hosted computing** with a queue, containers and limits. First candidates: LAMMPS and OpenFOAM as separate programs.
6. **AI Research Studio**, once there is a server to hold a key and enforce limits.

## Four stages of growth

1. **Atlas: wide.** Done. Every real object the open tables hold gets a page. Next candidates, each with an open licence: earthquakes and volcanoes (USGS), minerals, living species, Moon and Mars places with a name (IAU gazetteer), comets without a permanent number.
2. **Depth.** Done for physics and for the laboratories: 72 chapters, each with the idea, an example in numbers and the mathematics, and a course in every laboratory with five levels: see, measure, calculate, derive, research. Still to come: chapters for chemistry, biology and astronomy like those for physics.
3. **Great journeys.** Done. One hundred films that each lead one idea through two to five laboratories, every shot with a claim that a browser tests, every number with an origin, and read by reviewers who had not written them. They are listed in [CONNECTIONS.md](CONNECTIONS.md). In the interface they are called Connections.
4. **Together.** Accounts, classes, shared projects, hosted computing and an assistant. This needs a server with running costs and a separate decision. Planned on 24 December 2026, not started: [five steps, costs and stored data](superpowers/specs/2026-12-24-together-design.md).

## Ideas for more films

- Other languages. The narration is text, so a translation needs no new pictures, only a reader who knows the science.
- A film editor, so that teachers can write their own shots over any laboratory. The shot list that every film exports is the format it would read.

## Known gaps in the laboratories

- Anatomy shows one adult male model. A female model needs a source with a suitable licence.
- Engineering has trusses, gears and a robot arm. There is no beam or plate stress analysis, and CAD exchange is by STL, DXF and GLB, not STEP.
- Aerodynamics is two-dimensional and at low Reynolds numbers.
- Astronomy has catalogues and one X-ray remnant, but no viewer for telescope image files (FITS).
- Machine learning trains small networks on small sets.

## Commercial design

Nothing is sold and nothing is locked. The rule: **knowledge stays free; what costs money to run is what may cost money.**

| Edition | For | Adds | Needs first |
| --- | --- | --- | --- |
| Free | Everyone | Every laboratory, explanation, journey and challenge; projects in the browser | Exists today |
| Plus | Keen learners | Projects online and on every device, longer recordings | Accounts, storage |
| Professional | Researchers and creators | Hosted computing, larger notebooks and data, private links | Job queue with isolation and limits |
| Institution | Schools and universities | Classes, assignments, administration, own hosting | Roles, single sign-on, privacy agreements |

Entitlements would be checked on the server, where the paid resource is, and never by hiding a laboratory in the browser. Billing stays off until accounts, entitlements, refunds and receipts are built and tested.
