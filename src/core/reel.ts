/** Records a film that walks through several laboratories. Each has a canvas of its own, so their pictures are copied onto one that stays. */
export class Reel {
  private c = document.createElement('canvas'); private g: CanvasRenderingContext2D; private r: MediaRecorder; private raf = 0; private done: Promise<Blob>
  constructor(first: HTMLCanvasElement) {
    const type = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'].find(t => window.MediaRecorder?.isTypeSupported(t)); if (!type) throw new Error('This browser cannot record video from the 3D view')
    this.c.width = first.width & ~1; this.c.height = first.height & ~1; this.g = this.c.getContext('2d')!; const parts: Blob[] = []
    this.r = new MediaRecorder(this.c.captureStream(60), { mimeType: type, videoBitsPerSecond: 16e6 }); this.r.ondataavailable = e => e.data.size && parts.push(e.data)
    this.done = new Promise(ok => { this.r.onstop = () => ok(new Blob(parts, { type: type.split(';')[0] })) }); this.r.start(500)
  }
  private fit(s: HTMLCanvasElement, k = 1, a = 1) { const { width: W, height: H } = this.c, q = Math.max(W / s.width, H / s.height) * k; this.g.globalAlpha = a; this.g.drawImage(s, (W - s.width * q) / 2, (H - s.height * q) / 2, s.width * q, s.height * q); this.g.globalAlpha = 1 }
  /** One picture of the running laboratory. */
  take(s: HTMLCanvasElement) { cancelAnimationFrame(this.raf); this.raf = 0; this.fit(s) }
  /** The way to the next laboratory: the last picture fades while the camera dives in or pulls away. Drawn until the next picture arrives. */
  cross(still: HTMLCanvasElement | null, inwards: boolean, lines: string[]) {
    cancelAnimationFrame(this.raf); const t0 = performance.now(), { width: W, height: H } = this.c, f = Math.round(H / 26), wrap = (t: string) => { const out = ['']; for (const w of t.split(' ')) { if (this.g.measureText(`${out.at(-1)} ${w}`).width > W * 0.7) out.push(w); else out[out.length - 1] = `${out.at(-1)} ${w}`.trim() } return out }
    const draw = () => {
      const t = (performance.now() - t0) / 1000, x = Math.min(1, t / 2.4); this.g.fillStyle = '#03060f'; this.g.fillRect(0, 0, W, H); if (still && x < 1) this.fit(still, inwards ? 1 + 2.2 * x * x : 1 - 0.6 * x * x, 1 - x)
      this.g.fillStyle = `rgba(243,247,255,${Math.min(1, t)})`; this.g.textAlign = 'center'; this.g.font = `600 ${f}px "Archivo Variable", sans-serif`; let y = H * 0.44; const [head, ...rest] = lines; this.g.fillText(head, W / 2, y); this.g.font = `400 ${f}px "Source Serif 4 Variable", Georgia, serif`; for (const l of rest.flatMap(wrap)) this.g.fillText(l, W / 2, (y += f * 1.5))
      this.raf = requestAnimationFrame(draw)
    }; draw()
  }
  stop() { cancelAnimationFrame(this.raf); if (this.r.state !== 'inactive') this.r.stop(); return this.done }
}
