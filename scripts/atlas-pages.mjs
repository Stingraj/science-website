// Writes one HTML file for every object of the atlas, every chapter of the theory and every connecting film into dist, after the build of the application.
// With SITE_URL (or on Vercel) the pages name their full address and a sitemap is written for search engines.
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
const out = path.resolve('dist'), site = (process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')).replace(/\/+$/, ''), t0 = Date.now()
if (site && !/^https?:\/\/[^\s"<>]+$/.test(site)) throw new Error(`SITE_URL is not an address: ${site}`)
const shell = fs.readFileSync(path.join(out, 'index.html'), 'utf8'), vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } }), at = []
let bytes = 0; const links = new Set(), write = (file, html) => { for (const m of html.matchAll(/href="((?:atlas|theory|connections)[^"]*)"/g)) links.add(m[1]); bytes += Buffer.byteLength(html); fs.writeFileSync(path.join(out, file), html) }
try {
  const { KINDS } = await vite.ssrLoadModule('/src/atlas/index.ts'), { ATLAS, TOTAL } = await vite.ssrLoadModule('/src/atlas/names.ts'), P = await vite.ssrLoadModule('/src/atlas/print.ts'), T = await vite.ssrLoadModule('/src/theory/index.ts'), Q = await vite.ssrLoadModule('/src/theory/print.ts'), C = await vite.ssrLoadModule('/src/connections/index.ts'), V = await vite.ssrLoadModule('/src/connections/print.ts')
  const get = async file => { const as = /\.json$/.test(file) ? 'json' : /\.csv$|\.txt$/.test(file) ? 'text' : 'bin'; const b = fs.readFileSync(path.join('public/data', file)); return as === 'bin' ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : as === 'text' ? b.toString('utf8') : JSON.parse(b.toString('utf8')) }
  const page = (file, base, title, about, body, live) => { write(file, P.dress(shell, { base, title: `${title} | SCIENCE`, about, body, at: file, site, live })); at.push(file) }
  fs.rmSync(path.join(out, 'atlas'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'atlas'))
  const line = `Planets, moons, comets, stars, elements, nuclei and molecules: ${TOTAL} real things, each with its measured values and a short flight around it.`
  page('atlas.html', './', 'Atlas of real things', line, P.entrance(ATLAS, TOTAL)); write('atlas/index.html', P.dress(shell, { base: '../', title: 'Atlas of real things | SCIENCE', about: line, body: P.entrance(ATLAS, TOTAL), at: 'atlas.html', site }))
  for (const k of KINDS) {
    const all = await k.load(get); fs.mkdirSync(path.join(out, 'atlas', k.id)); page(`atlas/${k.id}.html`, '../', k.many, k.line, P.list(k, all))
    for (const t of all) { const p = k.page(t, all); page(`atlas/${k.id}/${t.id}.html`, '../../', `${p.title}, ${k.one}`, [p.line, ...p.about].join(' '), P.thing(k, t, p)) }
  }
  fs.rmSync(path.join(out, 'theory'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'theory'))
  const way = `Physics from the ground up in ${T.CHAPTERS.length} short chapters, from motion and heat to quantum theory, relativity and the open questions. Each with a film, an example with numbers and the mathematics.`
  page('theory.html', './', 'Theory: physics from the ground up', way, Q.theoryPage(), 'The map and the films'); write('theory/index.html', P.dress(shell, { base: '../', title: 'Theory: physics from the ground up | SCIENCE', about: way, body: Q.theoryPage(), at: 'theory.html', site, live: 'The map and the films' }))
  for (const p of T.PARTS) for (const e of p.chapters) page(`theory/${e.id}.html`, '../', e.title, e.line, Q.chapterPage(e, await T.read(e)), 'The film')
  fs.rmSync(path.join(out, 'connections'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'connections'))
  const tie = `${C.CONNECTIONS.length} films that walk from one laboratory into another and show the same idea at work in both, from the smallest thing to the largest.`
  page('connections.html', './', 'Connections: everything is connected', tie, V.connectionsPage(), 'The map and the films'); write('connections/index.html', P.dress(shell, { base: '../', title: 'Connections: everything is connected | SCIENCE', about: tie, body: V.connectionsPage(), at: 'connections.html', site, live: 'The map and the films' }))
  for (const e of C.CONNECTIONS) page(`connections/${e.id}.html`, '../', e.title, e.line, V.connectionPage(e, await C.open(e)), 'The film')
  const want = TOTAL + KINDS.length + 1 + T.CHAPTERS.length + 1 + C.CONNECTIONS.length + 1; if (at.length !== want) throw new Error(`${at.length} pages were written, ${want} were expected`)
  const known = new Set(at), dead = [...links].filter(l => !known.has(l)); if (dead.length) throw new Error(`${dead.length} links lead nowhere: ${dead.slice(0, 5).join(', ')}`)
  if (site) fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...at].map(a => `<url><loc>${site}/${a}</loc></url>`).join('\n')}\n</urlset>\n`)
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
  fs.writeFileSync(path.join(out, '404.html'), '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>No page here | SCIENCE</title><body style="margin:0;background:#03060f;color:#e8eefc;font:17px/1.5 system-ui,sans-serif;padding:14vh 7vw"><h1 style="font-weight:600;margin:0 0 12px">There is no page at this address</h1><p>It may be mistyped, or the object has left the catalogue.</p><p><a style="color:#7fe9ff" href="/">Open SCIENCE</a> or <a style="color:#7fe9ff" href="/atlas.html">search the atlas</a>, or start with <a style="color:#7fe9ff" href="/theory.html">the theory</a> or <a style="color:#7fe9ff" href="/connections.html">the connections</a>.</p></body></html>\n'.replaceAll('href="/', `href="${site ? new URL(site).pathname.replace(/\/$/, '') : ''}/`) /* a site may live in a folder */)
  console.log(`Atlas, theory and connections: ${at.length} pages, ${(bytes / 1e6).toFixed(0)} MB, ${((Date.now() - t0) / 1000).toFixed(0)} s${site ? `, sitemap for ${site}` : ', no sitemap because SITE_URL is not set'}`)
} finally { await vite.close() }
