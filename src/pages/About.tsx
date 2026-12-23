import { TOTAL } from '@/atlas/names'
import { CHAPTERS } from '@/theory'
import { TOPICS } from '@/topics'
import { whole } from '@/atlas/text'
import { address } from '@/router'
import { Fragment, useEffect, useState } from 'react'
import { DEPARTMENTS, LABS, type LabEntry } from '@/catalog'
import { EVIDENCE, type Evidence } from '@/core/experiment'
import software from '@/licenses.json'
import { EvidenceTag } from '@/ui/kit'
import { Page } from '@/ui/Site'

const PARTS = [['', 'Evidence'], ['status', 'What works'], ['credits', 'Credits'], ['connect', 'Use in other apps'], ['plans', 'Planned editions']] as const
const Code = ({ children }: { children: string }) => <pre className="code"><code>{children}</code></pre>

function Labels() {
  const uses = (k: Evidence) => LABS.filter(l => l.evidence.includes(k))
  return <><h1>Know what you are looking at</h1><p className="lead">A picture on a screen can be a measurement, a calculation or an artist’s idea. SCIENCE says which, in every laboratory, under Method.</p>
    <dl className="ev-list">{(Object.keys(EVIDENCE) as Evidence[]).map(k => { const u = uses(k); return <div key={k}><dt><EvidenceTag kind={k} /></dt><dd><p>{EVIDENCE[k].means}</p>{u.length > 0 && <p className="hint">{u.length} {u.length === 1 ? 'laboratory' : 'laboratories'}, for example {u.slice(0, 3).map((l, i) => <Fragment key={l.id}>{i ? ', ' : ''}<a href={`#/lab/${l.id}`}>{l.title}</a></Fragment>)}.</p>}</dd></div> })}</dl>
    <h2>What every recorded run keeps</h2><p>The settings, the random seed, the engine and its version, the numerical method and time step, the readings, the graph data, a picture, and the date. Reproduce opens the laboratory with the same settings and seed.</p>
    <h2>What these models are not</h2><p>They are built to teach and to explore. They are checked against textbook results and published values, and each laboratory lists what it leaves out. None is validated for medical, safety, engineering or navigation decisions. Nothing here shows that a chemical is safe to handle or a treatment works.</p><p>Original datasets are never altered. In the Data Bench each cleaning step is listed, can be undone, and is written into the export.</p></>
}

function Status() {
  return <><h1>What works and what does not</h1><p className="lead">{LABS.length} laboratories and <a href="#/topics">{TOPICS.length} films</a> run today, in your browser, without an account, together with an <a href={address('/atlas')}>atlas of {whole(TOTAL)} real things</a> and <a href={address('/theory')}>{CHAPTERS.length} chapters of theory</a>. This page lists the gaps.</p>
    {DEPARTMENTS.map(d => <section key={d.id} className="st-dept" style={{ '--accent': d.accent } as React.CSSProperties}><h2>{d.name}</h2><p>{LABS.filter(l => l.dept === d.id).map((l: LabEntry, i, a) => <Fragment key={l.id}><a href={`#/lab/${l.id}`}>{l.title}</a>{i < a.length - 1 ? ', ' : ''}</Fragment>)}</p></section>)}
    <h2>Not built</h2><dl className="gap-list">
      <div><dt>AI Research Studio</dt><dd>It needs a language model, an account to pay for it, and a server to hold the key. None of these exist yet, so there is no button for it. No text in SCIENCE is written by an AI on request.</dd></div>
      <div><dt>Working together at the same time</dt><dd>This needs accounts and a server. Until then projects are shared as files, editable or read-only, and runs from many people can be brought into one project.</dd></div>
      <div><dt>Heavy simulation</dt><dd>Everything runs on your own computer, which limits size. Molecular dynamics with LAMMPS or airflow with OpenFOAM would need separate servers.</dd></div>
      <div><dt>Payment and editions</dt><dd>Nothing is for sale and nothing is locked. <a href="#/about/plans">The plan is written down</a>, the machinery is not built.</dd></div></dl>
    <h2>Limited</h2><dl className="gap-list">
      <div><dt>Review by specialists</dt><dd>None yet. The calculations are tested against published results, and the texts were written with the help of an AI assistant. If you find a mistake, trust your textbook.</dd></div>
      <div><dt>Engineering files</dt><dd>Models leave as STL and GLB. STEP files, which carry exact CAD surfaces, cannot be read or written.</dd></div>
      <div><dt>Anatomy</dt><dd>One adult male body model. It does not show how much people differ.</dd></div>
      <div><dt>The atlas</dt><dd>Its pages are put together by a program from published tables, and tables contain mistakes and grow old. The planets of other stars are as listed in 2023. Orbits of asteroids and comets in the atlas are those of one date, drawn as unchanging ellipses. Moons run on average paths, and where they stand on them today is not shown.</dd></div>
      <div><dt>Small bodies in the Solar System laboratory</dt><dd>Asteroid and comet orbits stay within 0.004 au of NASA/JPL Horizons. That is good for seeing where they are and not for pointing a telescope.</dd></div>
      <div><dt>Phones</dt><dd>All laboratories open on a phone. The notebook and the Data Bench are easier on a larger screen.</dd></div></dl></>
}

type Prov = Record<string, { source: string; url: string; license: string; kind: string; transform: string }>
function Credits() {
  const [d, setD] = useState<Prov>({}), direct = software.filter(s => (s as any).direct), py = software.filter(s => s.kind === 'py'), rest = software.filter(s => s.kind === 'js' && !(s as any).direct); useEffect(() => { void fetch('./data/PROVENANCE.json').then(r => r.json()).then(setD).catch(() => {}) }, [])
  const list = (a: typeof software) => <ul className="soft">{a.map(s => <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer">{s.name.replace(/^@fontsource-variable\//, '')}</a> <span>{s.version}</span><small>{s.license}</small></li>)}</ul>
  return <><h1>Built on other people’s work</h1><p className="lead">SCIENCE rests on open data and open-source software. These are the people and projects behind it, with the terms they set.</p>
    <h2>Data, models and pictures</h2><div className="cmp-scroll"><table className="cred"><thead><tr><th scope="col">Used here</th><th scope="col">Source</th><th scope="col">Terms</th><th scope="col">What was changed</th></tr></thead><tbody>{Object.entries(d).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td><a href={v.url} target="_blank" rel="noreferrer">{v.source}</a></td><td>{v.license}</td><td>{v.transform}</td></tr>)}</tbody></table></div>
    <p>BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. NASA material is used under its media guidelines, and NASA does not endorse this product.</p>
    <h2>Software</h2>{list(direct)}<h3>Python in the browser</h3>{list(py)}<details><summary>{rest.length} smaller packages these depend on</summary>{list(rest)}</details><p><a className="btn" href="./THIRD_PARTY_LICENSES.txt" target="_blank">Read the full licence texts</a></p></>
}

function Connect() {
  return <><h1>Use SCIENCE in other apps</h1><p className="lead">Any laboratory with a 3D view can sit inside another page and be driven from there. Models, animations and data also leave as ordinary files.</p>
    <h2>Place a laboratory in a page</h2><Code>{`<script type="module">
  import { embed } from 'https://your-science-host/science-embed.js'

  const lab = await embed('#here', { lab: 'gravity', preset: 'figure-eight' })
  await lab.set({ m1: 2 })
  lab.on('change', e => console.log(e.readouts))
  const picture = await lab.image({ width: 3840 })
</script>`}</Code><p>The embedded laboratory answers only the page that contains it, and it cannot see a visitor’s projects. <a href="./embed-demo.html">Open a working example</a>.</p>
    <h2>Place a film in a page</h2><Code>{`const film = await embed('#here', { film: 'why-seasons', play: false })
film.on('shot', e => console.log('now showing shot', e.number))
await film.shot(3)
await film.play()`}</Code><p>Each of the <a href="#/topics">films</a> can be placed like this. The name is the last part of its address. A film knows describe(), get(), play(), pause() and shot(n). From a film’s own page you can save its captions, its shot list with camera positions, and a video.</p>
    <h2>Calls to a laboratory</h2>
    <div className="cmp-scroll"><table className="cred"><thead><tr><th scope="col">Call</th><th scope="col">What it does</th></tr></thead><tbody>{([['describe()', 'Every setting with its range and unit, the starting points, and the method'], ['set({…}), preset(name)', 'Change settings or load a starting point'], ['play(), pause(), reset(), step(n), speed(x)', 'Control time'], ['get(), series()', 'Read the instruments and the graph data'], ['image({ width })', 'A PNG up to 7680 pixels wide'], ['model({ format })', 'The scene as GLB or STL'], ['animation({ frames, fps })', 'The moving scene as an animated GLB'], ['on(event, fn)', 'Listen for change, select and notice']] as const).map(([a, b]) => <tr key={a}><th scope="row"><code>{a}</code></th><td>{b}</td></tr>)}</tbody></table></div>
    <h2>Files for the other products</h2><p>None of the seven companion products had an address to connect to when this was built, so there are no buttons with their names. These files are what each kind of program opens.</p>
    <div className="cmp-scroll"><table className="cred"><thead><tr><th scope="col">Product</th><th scope="col">What to export</th><th scope="col">Where</th></tr></thead><tbody>{([['ANIMATE', 'Animated GLB: every moving part has its own track', 'Export, in any laboratory that moves'], ['MOTION', 'PNG sequence at 30 frames a second, graph data as CSV, graphs as SVG', 'Capture, and the button on each graph'], ['FILM', 'Video recording, or the PNG sequence for grading. From a film: the video, captions (VTT) and the shot list with camera (JSON)', 'Capture in a laboratory, More in a film'], ['SCULPT', 'GLB or STL of the current scene', 'Export'], ['PAINT', 'PNG up to 3840 pixels wide, SVG of any graph', 'Capture'], ['WORLD', 'GLB in metres where the subject allows it', 'Export'], ['GAME', 'The embedded laboratory above, with its settings as game controls', 'This page']] as const).map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table></div></>
}

function Plans() {
  const P = [['Free', 'Everyone', ['Every laboratory and all its explanations', 'Graphing, journeys and challenges', 'Projects kept in the browser, and project files'], 'This is what exists today.'], ['Plus', 'Keen learners', ['Projects kept online and on every device', 'Longer recordings and larger exports'], 'Needs accounts and storage.'], ['Professional', 'Researchers and creators', ['Hosted computing for long simulations', 'Notebooks with more memory and scheduled runs', 'Larger datasets, private sharing links'], 'Needs a job queue with limits and isolation.'], ['Institution', 'Schools and universities', ['Classes, assignments and shared collections', 'Single sign-on and administration', 'Hosting on your own servers'], 'Needs roles, privacy agreements and support.']] as const
  return <><h1>Planned editions</h1><p className="lead">Nothing here can be bought. This is the plan for keeping SCIENCE running, written down so it can be argued with.</p><div className="plans">{P.map(([n, w, f, s]) => <section key={n}><h2>{n}</h2><p>{w}</p><ul>{f.map(x => <li key={x}>{x}</li>)}</ul><p className="hint">{s}</p></section>)}</div>
    <h2>The rule behind it</h2><p>Knowledge stays free. A laboratory, an explanation or a method will never move behind a payment. What costs money is what costs money to run: storage, computing on our machines, working together, and support for institutions.</p><p>No payment will be switched on until accounts, entitlements, refunds and receipts are built and tested.</p></>
}

export default function About({ part = '' }: { part?: string }) {
  const body = part === 'status' ? <Status /> : part === 'credits' ? <Credits /> : part === 'connect' ? <Connect /> : part === 'plans' ? <Plans /> : <Labels />
  return <Page className="about"><div className="about-grid"><nav aria-label="About">{PARTS.map(([k, t]) => <a key={k} href={`#/about${k ? `/${k}` : ''}`} aria-current={part === k ? 'page' : undefined}>{t}</a>)}</nav><article>{body}</article></div></Page>
}
