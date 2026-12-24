# Connections: 100 films that connect subjects

Stage 3 of the growth plan. Approved in chat on 24 December 2026 as “100 new films that connect subjects, such as from an atom to a star, each checked twice”.

## Why

The 143 films so far each stay inside one laboratory. They explain one thing well, but science is one building: the rule that tunes a guitar string also gives an atom its size. A visitor should see that with their own eyes, in one film that walks from the string to the atom.

## What a visitor gets

- **A film in several laboratories.** Two to five acts, each a running experiment, five to seven shots in all.
- **A crossing between two acts.** The last picture stays and the camera seems to dive into it or to pull away from it, a ruler of sizes shows how far the jump goes, and the narrator says what the two places have in common. The next laboratory is prepared meanwhile, so the wait has a meaning.
- **The same freedom as before:** stop, jump, take the camera, go into the laboratory at that moment and come back, record, save captions, embed in another page.
- **A page of its own** with an address that search engines can find: the idea in one sentence, what it looks like in each place, the longer explanation, the film in words, a question, sources.
- **A map** of all connections: laboratories placed by size, films as arcs between them.

## Approaches considered

1. One player that changes the laboratory inside a film (chosen). One narrator, one timeline, one page. The cost is a crossing of a few seconds while the next model is built.
2. A playlist of existing films. Cheap, but nothing would be connected: each film tells its own story.
3. New laboratories that hold two subjects at once. Best pictures, but a hundred new models could not be checked.

## Checked twice

**First check, by the machine, for every shot.** In the films so far only some shots had a claim that is tested. Here the format demands one: a shot without `holds` does not compile. A browser plays every shot and compares the claim with the readings of the running model.

**Every number in the text has an origin.** Numbers in the narration come from the running experiment where possible. Any other number must be listed in `sums`, either with a calculation from constants or with the source it was taken from. A test finds numbers that are not listed, and compares the calculated ones with the words.

**Second check, by independent readers.** Reviewers who did not write the films recalculate, compare with sources and watch the pictures. What they find is repaired and recorded in `docs/STATUS.md`.

This does not replace an expert. No scientist has read these films, and the page says so.

## Format

`src/connections/types.ts`

- `Connection`: `id, title, line, level, theme, thread, acts, yours, deep, ask, src, sums, also?`
- `Act`: `lab, preset?, set?, over?, here, shots`. `over` is the sentence of the crossing into this act and is needed for every act but the first. `here` says in a few words what the common idea looks like in this place.
- `thread` is the common idea in one sentence.
- `script(c)` flattens a connection into what the player reads: all shots in a row, and where each act begins.
- Sources are kept once in `src/connections/sources.ts` and named by key.

## Limits

- Only the 73 laboratories with a 3D view can be filmed.
- “Your turn” at the end belongs to the last laboratory.
- Two experiments never run at the same moment: a browser allows few 3D views, and phones have little memory.

## The 100 films

| Shelf | Films and the laboratories they walk through |
| --- | --- |
| From the smallest to the largest | From an atom to a star; from you to the edge of everything; how deep does it go; why drops and planets are round; why cells are small and planets stay warm; what never touches; two metres of thread; mostly nothing; a grain of salt; you are made of stars |
| One law, many places | The apple and the Moon; twice as far, a quarter as strong; an atom is a small drum; the stripes that keep coming back; the skater and the dead star; the Sun shines through a wall; why you do not fall through the floor; the cheapest path; the slow walk; the moment everything changes |
| Your body is physics | Where a breath goes; how a sound becomes a signal; how light becomes sight; what makes your heart beat; a bridge inside you; the arm that gives up strength; you are glowing now; you are slightly radioactive; how sunlight harms DNA; how a numbing shot works |
| Our planet | Your phone needs Einstein; why the Earth is still warm; a shield made of liquid iron; why weather is not climate; how the planet breathes with the seasons; where there could be life; the pull that tears; what a shadow gives away; how we know the new carbon is ours; the Earth rings like a bell |
| Reading the sky | How we know what stars are made of; the gas found in the Sun first; looking at the past; why the Sun does not fall in; the siren and the universe; the weight nobody sees; the telescope that must freeze; how to weigh something invisible; where a gold ring comes from; the day our galaxy meets its neighbour |
| Machines and nature | Throw something to move; stealing speed from Jupiter; the wind that plays; flying and swimming are not alike; wheels that counted the sky; how sand became a computer; two ways to climb a hill; what machines borrowed from the brain; seeing with electrons; why no engine is perfect |
| Mathematics that nature uses | The pass between two valleys; the directions that hold still; the numbers that do not exist; three spirals, three reasons; the surface without an inside; every shape is a chord; endless detail; order out of pure chance; what stays the same; straight lines in a curved world |
| Quantum things you know | A carrot is a trap for electrons; why nuclear is a million times stronger; how light does work; a crowd of light in step; why a magnet holds; the picture that solved DNA; nothing is never quite nothing; why metal conducts; is the future already fixed; the steadiest beat |
| Life | Sunlight in your breakfast; the smallest motor; one wrong letter; how a hand gets its fingers; the molecule that bursts bacteria; why you are 37 degrees; how late is now; how a medicine finds its place; what chance does to the few; the voltage of life |
| Big questions | The first minutes; why yesterday does not come back; what weighs when you stand on the scales; how far could we ever go; three clocks, three times; how do we know what nobody can see; the longest fall; what holds a nucleus together; how it might end; is it the same everywhere |
