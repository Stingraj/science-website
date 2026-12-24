import { kind } from './index'
import type { Get, Thing } from './types'
const kept = new Map<string, Promise<any>>(), lists = new Map<string, Promise<Thing[]>>()
/** Reads a data file once. A file that failed to load is asked for again the next time. */
export const get: Get = file => { let p = kept.get(file); if (!p) { const lost = () => new Error(`The data file ${file} could not be loaded`); p = fetch(`./data/${file}`).catch(() => { throw lost() }).then(r => { if (!r.ok) throw lost(); return file.endsWith('.json') ? r.json() : file.endsWith('.bin') ? r.arrayBuffer() : r.text() }); kept.set(file, p); p.catch(() => kept.delete(file)) } return p }
/** All objects of a kind, worked out once. */
export const things = (id: string) => { let p = lists.get(id); if (!p) { const k = kind(id); p = k ? k.load(get) : Promise.reject(new Error('There is no such kind of object')); lists.set(id, p); p.catch(() => lists.delete(id)) } return p }
