// Optional: self-host the Python packages used by the notebook instead of loading them from jsDelivr.
// Downloads the official Pyodide release (about 340 MB), extracts the packages below and verifies each SHA-256
// against pyodide-lock.json. usage: npm run pyodide:vendor [path/to/already-downloaded.tar.bz2]
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
const want = ['numpy', 'scipy', 'sympy', 'matplotlib', 'pandas']
const { version } = JSON.parse(fs.readFileSync('node_modules/pyodide/package.json', 'utf8'))
const lock = JSON.parse(fs.readFileSync('node_modules/pyodide/pyodide-lock.json', 'utf8'))
// Follow dependencies through the lock file's own keys, so nothing a package needs can be missed.
const all = new Set(), add = k => { if (all.has(k)) return; if (!lock.packages[k]) throw new Error(`${k} is not in pyodide-lock.json`); all.add(k); lock.packages[k].depends.forEach(add) }
want.forEach(add)
const files = [...all].map(k => ({ file: lock.packages[k].file_name, sha: lock.packages[k].sha256 }))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pyodide-'))
let tar = process.argv[2]
if (!tar) {
  tar = path.join(tmp, 'full.tar.bz2')
  execFileSync('curl', ['-fL', '-o', tar, `https://github.com/pyodide/pyodide/releases/download/${version}/pyodide-${version}.tar.bz2`], { stdio: 'inherit' })
}
execFileSync('tar', ['xjf', path.resolve(tar), '-C', tmp, ...files.map(f => `pyodide/${f.file}`)], { stdio: 'inherit' })
fs.mkdirSync('public/pyodide', { recursive: true })
for (const { file, sha } of files) {
  const b = fs.readFileSync(path.join(tmp, 'pyodide', file)); const h = createHash('sha256').update(b).digest('hex')
  if (h !== sha) throw new Error(`Checksum mismatch for ${file}`)
  fs.writeFileSync(`public/pyodide/${file}`, b)
}
fs.writeFileSync('public/pyodide/vendored.json', JSON.stringify({ version, files: files.map(f => f.file) }))
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`Vendored ${files.length} Python packages for Pyodide ${version}`)
