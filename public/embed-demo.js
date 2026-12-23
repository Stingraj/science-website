import { embed } from './science-embed.js'
const $ = id => document.getElementById(id), say = t => { $('say').textContent = t }
const show = list => $('reads').replaceChildren(...list.map(r => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = r.label; b.textContent = `${typeof r.value === 'number' ? +r.value.toPrecision(4) : r.value} ${r.unit ?? ''}`; d.append(a, b); return d }))
const file = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
try {
  const lab = window.lab = await embed($('stage'), { lab: 'gravity' })
  let playing = true; $('play').onclick = async () => { playing = !playing; await (playing ? lab.play() : lab.pause()); $('play').textContent = playing ? 'Pause' : 'Play' }
  $('reset').onclick = () => lab.reset(); $('mass').oninput = e => lab.set({ m1: +e.target.value })
  $('picture').onclick = async () => { say('Drawing the picture'); file(await lab.image({ width: 2560 }), 'gravity.png'); say('Picture saved') }
  $('model').onclick = async () => { say('Recording four seconds of motion'); file(await lab.animation({ frames: 120, fps: 30 }), 'gravity.glb'); say('Model saved. It opens in Blender and other programs that read glTF.') }
  const tick = async () => { try { show((await lab.get()).readouts) } catch { return } setTimeout(tick, 400) }; tick()
} catch (e) { say(e.message) }
