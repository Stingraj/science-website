# Plan

## Where the seven phases stand

| Phase | State | Left to do |
| --- | --- | --- |
| 1 Foundation | Done | |
| 2 Visual exploration | Done: all five showcases | |
| 3 Scientific laboratories | Done for a first version: 55 laboratories | Listed gaps below |
| 4 Computational science | Done in the browser | Heavier jobs need hosted computing |
| 5 Research workspace | Done on one device | Accounts, online storage, working together |
| 6 Ecosystem | Open formats and embedding work | Direct links, once the other products can be reached |
| 7 Production readiness | Partly done | Real graphics cards, Safari and Firefox, expert review, deployment |

## Next, in order

1. **Try it on real devices.** Everything so far was tested in one browser engine with software graphics.
2. **Settle the open licence questions** in [DEPENDENCY_AUDIT.md](../DEPENDENCY_AUDIT.md#open-questions).
3. **Have specialists read the laboratories**, starting with anatomy, cell biology and chemistry.
4. **Real mission paths** from JPL Horizons.
5. **Accounts and shared projects**, using the present project file as the payload.
6. **Hosted computing** with a queue, containers and limits. First candidates: LAMMPS and OpenFOAM as separate programs.
7. **AI Research Studio**, once there is a server to hold a key and enforce limits.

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
