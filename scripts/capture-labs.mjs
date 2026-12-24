// Photographs every laboratory for the homepage and department pages. The pictures are the laboratories themselves, not artwork.
// usage: npm run dev, then: node scripts/capture-labs.mjs [http://127.0.0.1:5173/] [lab ids...]
import { createRequire } from 'node:module'
import fs from 'node:fs'
import sharp from 'sharp'
const require = createRequire(import.meta.url), { chromium } = require('playwright'), args = process.argv.slice(2), base = args[0]?.startsWith('http') ? args.shift() : 'http://127.0.0.1:5173/'
// lab: [starting point, model seconds to run before the picture, parameters, camera distance factor]
const S = {
  solar: ['saturn-at-true-scale', 0], planets: ['surfaces-side-by-side', 0, {}, 0.5], sky: ['orion-from-your-garden', 0], galaxy: ['our-galaxy-from-outside', 4, {}, 0.72], collision: ['two-long-tails', 9, {}, 0.72], blackhole: ['edge-on-as-in-the-cinema', 1, {}, 0.86], starlife: ['cassiopeia-a-in-3d', 1], stars: ['every-star-in-the-catalogue', 0], orbits: ['molniya-a-long-look-at-the-north', 3, {}, 0.75], transfer: ['perseverance-to-mars-2020', 1], voyages: ['voyager-2-the-grand-tour', 13, {}, 0.8], missions: ['inside-cassini', 1, {}, 0.62], exoplanets: ['worlds-by-size-and-year-length', 0],
  molecule: ['', 0, {}, 0.8], protein: ['dna-on-histones', 1, {}, 0.8], atom: ['eight-petals-5f', 0, {}, 0.8], kinetics: ['a-gentle-reaction', 3], cell: ['the-whole-cell', 2, {}, 0.82], dna: ['insulin-the-first-words', 0, {}, 0.62], microbe: ['climbing-towards-food', 9, {}, 0.7], turing: ['', 14], anatomy: ['a-body-sliced-open', 1, {}, 1],
  gravity: ['figure-eight', 4], pendulum: ['a-ribbon-tears-itself-apart', 11, {}, 0.7], projectile: ['baseball-home-run', 6], collisions: ['billiard-break', 2.5], charges: ['quadrupole', 1], magnet: ['inner-belt-protons', 8], waves: ['young-s-double-slit', 9], gas: ['argon-at-room-temperature', 2], heat: ['hot-spot-in-copper', 0.12, {}, 0.8], matter: ['liquid-argon', 4], fluid: ['dam-break', 1.5, {}, 0.62], windtunnel: ['k-rm-n-vortex-street', 26], bridge: ['load-it-until-it-breaks', 0, {}, 0.62], robot: ['drawing-a-star', 6, {}, 0.75], gears: ['reduction-2-1', 1, {}, 0.62], quantum: ['one-electron-two-slits', 5], attractors: ['the-butterfly', 8], ising: ['at-the-critical-point', 6],
  nerve: ['one-impulse-in-a-giant-axon', 3.2, {}, 0.9], heartwave: ['a-spiral-that-feeds-itself', 30, {}, 0.8], evolve: ['stuck-on-the-low-hill', 6, {}, 0.8], crystal: ['table-salt', 1, {}, 0.8],
  spin: ['the-handle-that-flips', 3, {}, 0.75], drum: ['strike-the-drum-off-centre', 0.6, {}, 0.8], rainbow: ['stand-in-the-shower', 1], relativity: ['through-the-gates-at-90', 1.5], nuclei: ['the-iron-summit', 1],
  rink: ['energy-back-and-forth', 1.6, {}, 0.8], emwave: ['the-third-filter', 5, {}, 0.8], glow: ['the-great-failure', 1, {}, 0.8], photo: ['zinc-under-ultraviolet', 4, {}, 0.85], dots: ['ten-thousand-dots', 4, {}, 0.8], well: ['the-fourth-level', 1.2, {}, 0.8], qubit: ['going-round', 2, {}, 0.8], bell: ['bell-s-bet-quantum-theory', 8, {}, 0.85], crowds: ['fermions-cold', 5, {}, 0.8], gates: ['search-step-by-step', 6, {}, 0.85],
  clocks: ['very-fast', 3, {}, 0.85], curved: ['waves-of-gravity', 3, {}, 0.8], field: ['empty-space', 2, {}, 0.8], paths: ['all-the-paths', 2, {}, 0.8], hat: ['round-the-brim', 3, {}, 0.8], particles: ['the-seventeen', 1, {}, 0.8],
  daylight: ['total-eclipse-2-august-2027', 0], quake: ['the-shadow-of-the-core', 9, {}, 0.8], cosmos: ['the-web-grows', 10, {}, 0.8],
  matrix: ['stretch-along-hidden-directions', 1, {}, 0.6], complex: ['peaks-pits-and-whirls', 1], surface: ['travelling-ripple', 1], climate: ['the-keeling-curve-as-a-mountain', 14, {}, 0.8], ml: ['untangle-two-spirals', 24],
  elements: ['surface-of-the-sun'], reactions: [''], genes: ['human-insulin-messenger'], genetics: ['a-useful-variant-many-people'], circuits: ['resonance'], maths: ['the-bell-curve-s-exact-area'], geometry: ['nine-points-one-circle'], graph: ['roses-in-polar-coordinates'], data: ['penguins-flippers-and-weight'], notebook: [''], statistics: ['darwin-s-maize'],
}
const PAGE = new Set(['elements', 'reactions', 'genes', 'genetics', 'circuits', 'maths', 'geometry', 'graph', 'data', 'notebook', 'statistics']), ids = args.length ? args : Object.keys(S)
fs.mkdirSync('public/shots', { recursive: true }); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const one = async id => {
  const [pre, run = 0, set = {}, near = 1] = S[id], page = PAGE.has(id), p = await b.newPage({ viewport: page ? { width: 1240, height: 860 } : { width: 1200, height: 800 } }), t = Date.now(); let note = ''
  try {
    await p.goto(`${base}?quality=${process.env.Q ?? 'medium'}#/${page ? '' : 'embed/'}lab/${id}?bare=1&play=0${pre ? `&preset=${pre}` : ''}`); let png
    if (page) { await p.waitForSelector('.page-body', { timeout: 60000 }); if (id === 'maths') { await p.waitForTimeout(800); await p.locator('.page-body .btn.primary').first().click() } await p.waitForTimeout(id === 'maths' ? 30000 : 2500); png = await (await p.$('.page-body')).screenshot({ timeout: 60000 }) }
    else {
      await p.waitForFunction(() => window.__lab, null, { timeout: 90000 }); await p.waitForTimeout(1200)
      note = await p.evaluate(async ([run, set, near]) => { const { engine: e, lab, state } = window.__lab; for (const [k, v] of Object.entries(set)) { state.p[k] = v; if (lab.param?.(k, v, state.p) === 'reset') lab.reset?.() } const t0 = performance.now(); let n = 0; for (let t = 0; t < run && performance.now() - t0 < 60000; t += 1 / 60) { lab.update?.(1 / 60); if (n++ % 4 === 0) lab.frame?.(1 / 15) } if (near !== 1) { e.camera.position.sub(e.controls.target).multiplyScalar(near).add(e.controls.target); e.controls.update() } e.wake(400); await new Promise(r => setTimeout(r, 1500)); return `${n} steps` }, [run, set, near])
      png = await p.screenshot({ timeout: 60000 })
    }
    await sharp(png).resize(1080, 720, { fit: 'cover', position: page ? 'left top' : 'centre' }).webp({ quality: 74, effort: 6 }).toFile(`public/shots/${id}.webp`); console.log(id, note, `${((Date.now() - t) / 1000).toFixed(0)}s`, `${(fs.statSync(`public/shots/${id}.webp`).size / 1024).toFixed(0)} kB`)
  } catch (e) { console.log(id, 'FAILED', e.message.split('\n')[0]) } await p.close()
}
const queue = [...ids]; await Promise.all(Array.from({ length: +(process.env.JOBS ?? 3) }, async () => { while (queue.length) await one(queue.shift()) })); await b.close()
