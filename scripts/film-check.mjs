// Plays every shot of the topics without waiting for the clock, checks what the narrator claims, and takes one picture of each shot.
// With --connections it does the same for the films that walk through several laboratories, and --stills takes one picture in each.
// usage: npm run dev, then: node scripts/film-check.mjs [http://127.0.0.1:5173/] [--stills] [--sheet out.webp] [topic ids...]
import { createRequire } from 'node:module'
import fs from 'node:fs'
import sharp from 'sharp'
const require = createRequire(import.meta.url), { chromium } = require('playwright'), args = process.argv.slice(2), base = args[0]?.startsWith('http') ? args.shift() : 'http://127.0.0.1:5173/'
const flag = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 1) && true }, opt = n => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v }
const stills = flag('--stills'), sheet = opt('--sheet'), ties = flag('--connections'), W = 640, H = 400, all = JSON.parse(fs.readFileSync(`src/${ties ? 'connections' : 'topics'}/library.json`, 'utf8')), ids = args.length ? args : all.map(t => t.id), KEY = JSON.parse(fs.readFileSync('scripts/film-stills.json', 'utf8')), keys = id => { if (!ties) return [KEY[id] ?? 0]; const { from, shots } = all.find(t => t.id === id); return from.map((f, i) => f + Math.min((from[i + 1] ?? shots) - f - 1, KEY[id]?.[i] ?? 0)) }
/** Cuts the empty margin away, so that the subject fills a small card. Stray stars do not count: the box holds the middle 97% of what is brighter than the backdrop. */
const crop = async png => {
  const w = 270, { data, info } = await sharp(png).resize(w).greyscale().raw().toBuffer({ resolveWithObject: true }), h = info.height, X = new Float64Array(w), Y = new Float64Array(h); let n = 0
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[y * w + x] > 42) { X[x]++; Y[y]++; n++ }
  const m = await sharp(png).metadata(), k = m.width / w; if (n < 60) return sharp(png)
  const ends = a => { let s = 0, lo = 0, hi = a.length - 1; for (; lo < a.length && (s += a[lo]) < n * 0.015; lo++); for (s = 0; hi > 0 && (s += a[hi]) < n * 0.015; hi--); return [lo, hi] }, [x0, x1] = ends(X), [y0, y1] = ends(Y)
  const cw = Math.min(w, Math.max(w / 1.7, (x1 - x0) * 1.2, (y1 - y0) * 1.2 * 1.6)), ch = Math.min(h, cw / 1.6), clamp = (v, hi) => Math.max(0, Math.min(hi, v))
  const left = Math.floor(clamp((x0 + x1 - cw) / 2, w - cw) * k), top = Math.floor(clamp((y0 + y1 - ch) / 2, h - ch) * k)
  return sharp(png).extract({ left, top, width: Math.min(m.width - left, Math.floor(cw * k)), height: Math.min(m.height - top, Math.floor(ch * k)) })
}
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), out = {}, queue = [...ids]; let bad = 0
await Promise.all(Array.from({ length: +(process.env.JOBS ?? 4) }, async () => { while (queue.length) {
  const id = queue.shift(), p = await b.newPage({ viewport: { width: stills ? 1080 : W, height: (stills ? 675 : H) + 56 } }), errs = [], t0 = Date.now(), lines = []; p.on('pageerror', e => { errs.push(e.message); if (/export|import/.test(e.message)) void p.close() }); p.on('console', m => { if (m.type() === 'error' && !/GPU|WebGL|GL Driver/i.test(m.text())) errs.push(m.text()) })
  try {
    await p.goto(`${base}?quality=${stills ? 'medium' : 'low'}#/${ties ? 'connections' : 'topic'}/${id}?play=0`); await p.waitForFunction(() => window.__film && window.__lab?.state.busy === false, null, { timeout: 40000 }); await p.addStyleTag({ content: '.site,.film-say,.film-side,.film-bar,.film-shade,.film-free,.film-ahead,.xing{display:none!important}.film{height:100dvh!important;min-height:0!important}.film>.stage{height:100dvh!important;width:100%!important;position:absolute!important}' })
    const n = await p.evaluate(() => window.__film.shots), pics = [], key = keys(id)
    for (let k = 0; k < n; k++) {
      if (stills && k > key.at(-1)) break
      const r = await p.evaluate(async k => { if (k) await window.__film.next(k); const e = window.__lab.engine; e.setInsets(0, 0, 0, 0); e.setInsets = () => {}; const r = window.__film.prove(k, 7000); await new Promise(q => setTimeout(q, 250)); return r }, k)
      const f = []; if (r.holds === false) f.push('CLAIM FAILS'); if (r.lost.length) f.push('cannot find ' + JSON.stringify(r.lost)); if (r.show.length) f.push('no reading ' + r.show); if (!r.chart) f.push('no chart'); if (/…/.test(r.say)) f.push('empty number'); if (f.length) bad++
      lines.push(`  ${k + 1} ${f.length ? '!! ' + f.join('; ') + ' ' + JSON.stringify(r.reads).slice(0, 400) : 'ok'} ${/\{/.test(r.say) || process.env.SAY ? r.say : ''}${process.env.READS ? ' ' + JSON.stringify(r.reads).slice(0, 600) : ''}`)
      if (!stills || key.includes(k)) pics.push(await p.screenshot({ timeout: 60000 }))
    }
    if (stills && ties) { fs.mkdirSync('public/shots/connections', { recursive: true }); for (const [i, q] of pics.entries()) await (await crop(q)).resize(360, 450, { fit: 'cover' }).webp({ quality: 66, effort: 6 }).toFile(`public/shots/connections/${id}.${i + 1}.webp`) } else if (stills) { fs.mkdirSync('public/shots/topics', { recursive: true }); await (await crop(pics.at(-1))).resize(720, 450, { fit: 'cover' }).webp({ quality: 70, effort: 6 }).toFile(`public/shots/topics/${id}.webp`) } else out[id] = pics
  } catch (e) { bad++; lines.push('  FAILED ' + e.message.split('\n')[0]) }
  if (errs.length) { bad++; lines.push('  errors: ' + errs.slice(0, 3).join(' | ').slice(0, 400)) } console.log(`${id} ${((Date.now() - t0) / 1000).toFixed(0)}s\n${lines.join('\n')}`); await p.close()
} })); await b.close()
if (sheet && Object.keys(out).length) { const w = +(process.env.CELL ?? 300), h = Math.round(w / 1.6), cols = 7, rows = ids.filter(i => out[i]); await sharp({ create: { width: cols * (w + 4), height: rows.length * (h + 4), channels: 3, background: '#223' } }).composite((await Promise.all(rows.flatMap((id, y) => out[id].map(async (q, x) => ({ input: await sharp(q).resize(w, h).toBuffer(), left: x * (w + 4), top: y * (h + 4) })))))).webp({ quality: 80 }).toFile(sheet) }
console.log(bad ? `${bad} problems` : 'all shots hold'); process.exit(bad ? 1 : 0)
