// Copies WebAssembly runtimes that must be served as files (not bundled) from node_modules into public/.
import fs from 'node:fs'
const copy = (from, to, files) => {
  fs.mkdirSync(to, { recursive: true })
  for (const f of files) {
    const dst = `${to}/${f}`, src = `${from}/${f}`
    if (!fs.existsSync(dst) || fs.statSync(dst).size !== fs.statSync(src).size) fs.copyFileSync(src, dst)
  }
}
copy('node_modules/pyodide', 'public/pyodide', ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'])
copy('node_modules/@rdkit/rdkit/dist', 'public/rdkit', ['RDKit_minimal.js', 'RDKit_minimal.wasm'])
copy('node_modules/openchemlib/dist', 'public/openchemlib', ['resources.json'])
console.log('runtime files ready')
