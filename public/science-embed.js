/*
 * SCIENCE embed client, protocol 1. Place a live laboratory in another product and drive it.
 *
 *   import { embed } from 'https://<your SCIENCE address>/science-embed.js'
 *   const lab = await embed(document.querySelector('#stage'), { lab: 'gravity', preset: 'figure-eight' })
 *   await lab.set({ m1: 2 })
 *   const { readouts } = await lab.get()
 *   const glb = await lab.animation({ frames: 120, fps: 30 })   // a Blob: animated glTF
 *
 * A film instead of a laboratory, one of the topics or of the connections:
 *
 *   const film = await embed(target, { film: 'why-seasons' })
 *   film.on('shot', ({ number }) => …)
 *   await film.shot(3)
 *
 * The full protocol is in INTEGRATION_ARCHITECTURE.md.
 */
const home = new URL('.', import.meta.url).href
export function embed(target, { lab, film, preset, state, base = home, caption = true, play = true, timeout = 60000 } = {}) {
  if (film ? !/^[a-z0-9-]+$/.test(film) : !/^[a-z0-9]+$/.test(lab ?? '')) throw new Error('Name a laboratory, for example "gravity", or a film, for example "why-seasons"')
  if (typeof target === 'string') target = document.querySelector(target); if (!(target instanceof Element)) throw new Error('The place for the frame was not found in this page')
  const q = new URLSearchParams(), frame = document.createElement('iframe'), waiting = new Map(), hears = new Map(), origin = new URL(base).origin; let n = 0
  if (preset) q.set('preset', preset); if (state) q.set('s', state); if (!caption) q.set('bare', '1'); if (!play) q.set('play', '0')
  frame.src = `${base}#/embed/${film ? `topic/${film}` : `lab/${lab}`}?${q}`; frame.title = film ? `SCIENCE film: ${film.replaceAll('-', ' ')}` : `SCIENCE laboratory: ${lab}`; frame.allow = 'fullscreen; autoplay'; frame.style.cssText = 'border:0;width:100%;height:100%;display:block;background:#03060f'; target.append(frame)
  const send = (what, args) => new Promise((ok, no) => { const id = ++n; waiting.set(id, [ok, no]); frame.contentWindow.postMessage({ science: 1, id, do: what, ...args }, origin) })
  const api = { frame, on(event, f) { hears.set(event, [...(hears.get(event) ?? []), f]); return api }, remove() { removeEventListener('message', hear); frame.remove(); for (const [, no] of waiting.values()) no(new Error('It was removed from the page')); waiting.clear() } }
  for (const k of film ? ['describe', 'get', 'play', 'pause'] : ['describe', 'get', 'series', 'play', 'pause', 'reset']) api[k] = () => send(k)
  if (film) api.shot = number => send('shot', { number })
  else { api.set = params => send('set', { params }); api.preset = name => send('preset', { name }); api.speed = value => send('speed', { value }); api.step = o => send('step', o); api.camera = camera => send('camera', { camera }); api.image = o => send('image', o); api.model = o => send('model', o); api.animation = o => send('animation', o) }
  let ready; const started = new Promise((ok, no) => { ready = ok; setTimeout(() => no(new Error('SCIENCE did not start in time')), timeout) })
  function hear(e) { const m = e.data; if (e.source !== frame.contentWindow || e.origin !== origin || m?.science !== 1) return; if (m.event) { if (m.event === 'ready') ready(api); for (const f of hears.get(m.event) ?? []) f(m); return } const w = waiting.get(m.id); if (w) { waiting.delete(m.id); m.ok ? w[0](m.result) : w[1](new Error(m.error)) } }
  addEventListener('message', hear); return started
}
