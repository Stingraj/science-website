// Records the example project by driving the real application, then photographs the project page and a notebook for the homepage.
// Every number in the notes is read from the recorded runs. usage: node scripts/make-example.mjs http://127.0.0.1:5199/   (needs the dev server)
import { chromium } from 'playwright'
import fs from 'node:fs'
import sharp from 'sharp'
const U = process.argv[2] ?? 'http://127.0.0.1:5199/', b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, locale: 'en-GB' }), p = await c.newPage()
p.on('pageerror', e => { console.error('page error', e.message); process.exitCode = 1 })
const base = { ball: 'golf', v: 60, a: 45, h: 0, world: 'earth', drag: true, wind: 0, keep: false }
const plan = [['Golf ball, 45°, no air', { drag: false }], ['Golf ball, 45°, with air', {}], ['Golf ball, 38°, with air', { a: 38 }], ['Twice the speed, no air', { drag: false, v: 120 }], ['Golf ball on the Moon', { world: 'moon' }], ['Table tennis ball, 45°', { ball: 'table', v: 30 }]]
await p.goto(U); await p.waitForTimeout(800)
await p.evaluate(async () => { const s = await import('/src/workspace/store.ts'); for (const q of s.useWorkspace.getState().projects) await s.deleteProject(q.id); await s.createProject('How far does a ball fly?') })
for (const [, set] of plan) {
  const s = await p.evaluate(async q => { const m = await import('/src/core/export.ts'); return m.encodeState({ p: q, n: 1 }) }, { ...base, ...set })
  await p.goto(`${U}#/lab/projectile?s=${s}`); await p.reload(); await p.waitForFunction(() => window.__lab?.lab, null, { timeout: 60000 }); await p.waitForTimeout(2600)
  await p.getByRole('button', { name: 'Record run' }).click(); await p.getByText('Run recorded').waitFor()
}
const id = await p.evaluate(async titles => {
  const s = await import('/src/workspace/store.ts'), pid = s.useWorkspace.getState().current, runs = (await s.getRuns(pid)).reverse(), val = (r, k) => r.readouts.find(q => q.key === k).value, m = v => `${Math.round(v)} m`
  const [vac, air, low, fast, moon, table] = runs, R = r => val(r, 'R'), say = [
    `Lands ${m(R(vac))} away. This matches v²/g for 45°.`, `Only ${m(R(air))}. Air takes away ${Math.round((1 - R(air) / R(vac)) * 100)}% of the distance.`, `Flies ${m(R(low))}, ${R(low) > R(air) ? 'further' : 'no further'} than at 45°. The laboratory puts the best angle at ${val(air, 'best').toFixed(1)}°.`,
    `${m(R(fast))}, which is ${(R(fast) / R(vac)).toFixed(2)} times the first run.`, `${(R(moon) / 1000).toFixed(2)} km. Gravity is six times weaker and there is no air to slow the ball.`, `${m(R(table))} instead of ${m(val(table, 'R0'))} without air. A light ball feels the air far more.`]
  for (const [i, r] of runs.entries()) await s.updateRun(r.id, { title: titles[i], observation: say[i] })
  const h = (text, state, r) => ({ id: s.uid(), text, state, runs: r.map(q => q.id) })
  await s.updateProject(pid, { summary: 'Everyone learns that 45° sends a ball furthest. Is that still true once there is air?', folder: 'Examples', hypotheses: [h('45° is the best launch angle, with or without air.', 'refuted', [vac, air, low]), h('Without air, twice the speed gives four times the distance.', 'supported', [vac, fast]), h('A lighter ball of similar size loses a larger share of its range.', 'supported', [air, table])],
    notes: `## What we found\n\nWithout air the range is\n\n$$R = \\frac{v^2}{g}\\sin 2\\theta$$\n\nwhich is largest at 45°. With air the ball slows as it flies, so a flatter shot does better. For this golf ball the best angle is **${val(air, 'best').toFixed(1)}°**.\n\n| Run | Range |\n| --- | --- |\n${runs.map((r, i) => `| ${titles[i]} | ${m(R(r))} |`).join('\n')}\n\n## What this leaves out\n\nA real golf ball spins, and the spin lifts it. The model has no spin, so real drives go further than these.`,
    references: (await import('/src/labs/projectile.ts')).default.method.references.map(r => ({ id: s.uid(), text: r.text, url: r.url ?? '' })) }, 'Wrote up the results')
  return pid
}, plan.map(q => q[0]))
fs.mkdirSync('public/examples', { recursive: true })
fs.writeFileSync('public/examples/how-far-does-a-ball-fly.science.json', await p.evaluate(async i => { const s = await import('/src/workspace/store.ts'); return JSON.stringify(await s.exportProject(i)) }, id))
const shot = async f => { await p.waitForTimeout(900); await sharp(await p.screenshot()).webp({ quality: 84 }).toFile(f) }
const first = await p.evaluate(async i => (await (await import('/src/workspace/store.ts')).getRuns(i)).find(r => r.title.includes('38')).id, id)
await p.goto(`${U}#/workspace/${id}?run=${first}`); await p.reload(); await p.waitForSelector('.run-view .plot'); await shot('public/shots/preview-project.webp')
await p.goto(`${U}#/lab/notebook`); await p.reload(); await p.getByRole('button', { name: 'Run all' }).click(); await p.waitForFunction(() => !document.querySelector('.cell.busy') && document.querySelectorAll('.out img').length > 0, null, { timeout: 150000 }); await p.waitForTimeout(1500)
await p.evaluate(() => { const i = document.querySelector('.out img'); i?.scrollIntoView({ block: 'end' }) }); await shot('public/shots/preview-notebook.webp')
await b.close(); console.log('example', (fs.statSync('public/examples/how-far-does-a-ball-fly.science.json').size / 1024).toFixed(0), 'kB')
