// Writes docs/CONNECTIONS.md from the films themselves: what a connection is, how it is checked, and the list of all of them.
// Run: node scripts/connections-doc.mjs
import fs from 'node:fs'
import { createServer } from 'vite'
const vite = await createServer({ server: { middlewareMode: true, watch: null, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { THEMES } = await vite.ssrLoadModule('/src/connections/types.ts'), { LABS } = await vite.ssrLoadModule('/src/catalog.ts')
const films = []; for (const [id] of THEMES) films.push(...(await vite.ssrLoadModule(`/src/connections/parts/${id}.ts`)).default)
await vite.close()
const name = id => LABS.find(l => l.id === id).title, sums = films.flatMap(f => f.sums), n = { films: films.length, shots: films.flatMap(f => f.acts.flatMap(a => a.shots)).length, ways: films.reduce((a, f) => a + f.acts.length - 1, 0), labs: new Set(films.flatMap(f => f.acts.map(a => a.lab))).size, sums: sums.length, calc: sums.filter(s => typeof s[1] === 'number').length, src: new Set(films.flatMap(f => f.src)).size }
console.log(JSON.stringify(n))
const f = x => x.toLocaleString('en-US')
fs.writeFileSync('docs/CONNECTIONS.md', `# ${n.films} films that connect subjects

Written by \`scripts/connections-doc.mjs\` from the films themselves. Do not edit by hand. What was tested is in [STATUS.md](STATUS.md#the-connections).

The ${n.films} films go through ${n.labs} laboratories, with ${n.ways} crossings and ${n.shots} shots.

## What a connection is

One idea followed through two to five laboratories, each a running experiment. On the way from one to the next, a ruler of sizes shows how far the jump goes, and the narrator says what the two places have in common. Every film has a longer explanation, a question, its sources, and an address of its own such as \`/connections/atom-to-star.html\`.

## How each film is checked

1. **Every shot makes a claim that the running experiment can refute.** A shot without one does not compile. The browser tests play all ${n.shots} shots and compare the claim with the instruments.
2. **Every number written into a text has an origin.** There are ${f(n.sums)} such entries: ${f(n.calc)} are given as a value, worked out from constants or simply assumed, such as a person of 70 kilograms; ${f(n.sums - n.calc)} name one of the ${n.src} sources. A test finds numbers without an entry and refuses a wording that does not fit the value.
3. **Reviewers who had not written the films read them**, calculated again and compared with sources. They were AI reviewers. No scientist has read the films.

The first check says that the sentence fits the model on screen. It does not say that the model fits the world; that is what the sources and the evidence label of each laboratory are for.

## The films
${THEMES.map(([id, title, line]) => `\n### ${title}\n\n${line}\n\n| Film | The idea | Through |\n| --- | --- | --- |\n${films.filter(c => c.theme === id).map(c => `| ${c.title} | ${c.thread} | ${c.acts.map(a => name(a.lab)).join('; ')} |`).join('\n')}\n`).join('')}
## To add a film

Write it in a file of \`src/connections/parts\`, then run these one after the other: the first refreshes the short list, the second plays the film and takes its pictures, the third writes this page.

\`\`\`bash
UPDATE=1 npx vitest run tests/unit/connections.test.ts
\`\`\`

\`\`\`bash
node scripts/film-check.mjs --connections --stills <id>
\`\`\`

\`\`\`bash
node scripts/connections-doc.mjs
\`\`\`
`)
