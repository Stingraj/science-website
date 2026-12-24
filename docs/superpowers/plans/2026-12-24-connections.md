# Connections implementation plan

**Goal:** 100 films that walk through several laboratories, each with a claim per shot that is tested and an origin for every number.

**Spec:** [2026-12-24-connections-design.md](../specs/2026-12-24-connections-design.md)

## Tasks

1. **Format and tools.** `src/connections/types.ts` (`Connection`, `Act`, `script`, `actOf`), `sources.ts`, `numbers.ts` (finds numbers in a text, compares a phrase with a value), `index.ts` with `library.json`. Tests in `tests/unit/connections.test.ts`: phrases such as “about 150 million kilometres”, “a hundred thousand times”, “almost 40”, wrong values are refused.
2. **Player.** `src/ui/Film.tsx` takes a script with acts. `src/ui/Crossing.tsx` shows the ruler and the sentence. Recording runs over all acts. One film with three acts as the pilot.
3. **Pages.** `src/pages/Connections.tsx` (map, shelves, search), `src/pages/Connection.tsx`, addresses `/connections/<id>.html` written by `scripts/atlas-pages.mjs`, search, laboratory guide, home page, embed.
4. **Films.** Ten files in `src/connections/parts/`, ten films each. After each file: unit tests, `scripts/film-check.mjs --connections`, look at a picture of every shot.
5. **Pictures.** One still for each act, shown together on the card.
6. **Second check.** Independent readers for the texts, one for the code. Repair, add tests for what they found.
7. **Finish.** Complete suites on the finished build, clean copy, `STATUS`, `PLAN`, `README`, pull request.

## Review focus

- The visitor presses next, pause, jump or leaves during a crossing: the film ends up where they asked, and nothing keeps running behind the page.
- A laboratory that cannot load inside a film: a message and a way on, not an endless crossing.
- Full screen, voice, speed and recording survive a change of laboratory.
- Back from the laboratory to the film: the same act and shot.
- Reduced motion: no dive, no gliding ruler, nothing starts by itself.
