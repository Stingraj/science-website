import { useEffect, useMemo, useState } from 'react'
import { DEPARTMENTS, lab, LABS } from '@/catalog'
import { JOURNEYS, trailLink } from '@/content'
import { fmt } from '@/core/units'
import { CONNECTIONS, connection } from '@/connections'
import { topic, TOPICS } from '@/topics'
import { ConnectionCard } from '@/ui/ConnectionCard'
import '@/styles/connections.css'
import { useWorkspace } from '@/workspace/store'
import { Page } from '@/ui/Site'
import { TOTAL } from '@/atlas/names'
import { CHAPTERS } from '@/theory'
import { whole } from '@/atlas/text'
import { address } from '@/router'
import { COURSES } from '@/course'
import { useLearned } from '@/ui/Trail'
import { Hero } from './Hero'
import { OrbitToy } from './OrbitToy'
import { TopicCard } from '@/ui/TopicCard'

export const Shot = ({ id, alt = '', eager }: { id: string; alt?: string; eager?: boolean }) => <img src={`./shots/${id}.webp`} alt={alt} width="1080" height="720" loading={eager ? 'eager' : 'lazy'} decoding="async" />
const GATE: Record<string, string> = { research: 'cell', physics: 'waves', space: 'blackhole', computing: 'complex' }
const ASK = ['blackhole', 'pendulum', 'reactions', 'solar', 'nerve', 'data', 'collisions', 'genetics']
const TRY: [string, string, string, string][] = [
  ['bridge', 'load-it-until-it-breaks', 'Load a bridge until it breaks', 'See which member gives way first, and why.'],
  ['fluid', 'dam-break', 'Pull the wall out of a water tank', 'Two thousand particles and the real force of gravity.'],
  ['quantum', 'one-electron-two-slits', 'Fire one electron at two slits', 'It goes through both.'],
  ['dna', 'insulin-the-first-words', 'Read a gene aloud', 'Copy DNA into RNA, letter by letter.'],
  ['windtunnel', 'stall', 'Tilt a wing until it stalls', 'Find the angle where lift lets go.'],
]
const WALL: [string, string, string, string][] = [
  ['galaxy', 'our-galaxy-from-outside', 'The Milky Way, stirred', 'big'], ['protein', 'dna-on-histones', 'DNA wound on its spool', ''], ['attractors', 'the-butterfly', 'Lorenz’s butterfly', ''], ['starlife', 'cassiopeia-a-in-3d', 'A star that exploded, from X-ray data', ''],
  ['magnet', 'inner-belt-protons', 'Protons trapped by Earth', ''], ['turing', '', 'Spots from two chemicals', ''], ['ml', 'untangle-two-spirals', 'What a neural network thinks', 'wide'], ['pendulum', 'a-ribbon-tears-itself-apart', 'Order tearing into chaos', ''],
]
/** One film from each corner of the library, with something for every taste. */
const TIES = ['atom-to-star', 'apple-and-moon', 'round-things', 'heartbeat']
const FILMS = ['black-hole-looks', 'nerve-fires', 'rainbow-at-42', 'butterfly', 'falling-to-the-sun', 'heart-loses-rhythm', 'wingnut-flips', 'dot-by-dot']

function Now() {
  const [s, setS] = useState<{ T: typeof import('@/science/tonight'); at: Date } | null>(null); useEffect(() => { let live = true; void import('@/science/tonight').then(T => live && setS({ T, at: new Date() })); const t = setInterval(() => setS(q => q && { ...q, at: new Date() }), 60000); return () => { live = false; clearInterval(t) } }, [])
  const d = useMemo(() => s && { moon: s.T.moonAt(s.at), planets: s.T.planetsAt(s.at), next: s.T.happenings(s.at, 4) }, [s])
  if (!s || !d) return <div className="now-wait" role="status">Working out where everything is</div>
  const far = Math.max(...d.planets.map(p => p.minutes)), day = (q: Date) => q.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' })
  return <div className="now">
    <figure className="moon"><svg viewBox="-54 -54 108 108" role="img" aria-label={`${d.moon.name}, ${Math.round(d.moon.lit * 100)} percent lit`}><defs><clipPath id="lit"><path d={s.T.moonPath(d.moon.phase, 50)} /></clipPath></defs><circle r="50" className="moon-dark" /><g clipPath="url(#lit)"><image href="./shots/moon-face.webp" x="-50.5" y="-50.5" width="101" height="101" /></g></svg><figcaption><h3>{d.moon.name}</h3><p>{Math.round(d.moon.lit * 100)}% lit and {Math.round(d.moon.km / 1000).toLocaleString('en').replace(/,/g, ' ')} 000 km away. Next full Moon: {day(d.moon.next)}.</p></figcaption></figure>
    <div className="far"><h3>How old is the light you would see?</h3><p>Each line shows how far the light has come, to scale.</p><ul>{d.planets.map(p => <li key={p.name} style={{ '--far': `${(p.minutes / far) * 100}%` } as React.CSSProperties}><b>{p.name}</b><span>{p.minutes < 60 ? `${p.minutes.toFixed(1)} minutes` : `${(p.minutes / 60).toFixed(1)} hours`}</span><small>{p.elongation < 12 ? 'lost in the Sun’s glare' : `in ${p.into}, ${p.elongation > 165 ? 'up all night' : p.morning ? 'before sunrise' : 'after sunset'}`}</small></li>)}</ul></div>
    <ol className="next">{d.next.map(h => <li key={h.title + +h.at}><time dateTime={h.at.toISOString()}>{day(h.at)}</time><h3>{h.title}</h3><p>{h.text}</p></li>)}</ol>
    <p className="hint">Calculated for your clock, {s.at.toUTCString().replace(':00 GMT', ' UTC').replace(/:\d\d GMT/, ' UTC')}, with the open-source Astronomy Engine. The Moon is drawn as seen from the northern hemisphere. <a href="#/lab/solar">Open the Solar System at this moment</a></p></div>
}

function Recent() {
  const { recent, projects, loaded } = useWorkspace(); if (!loaded) return null
  if (!recent.length) return <div className="none"><p>Nothing here yet. Open any laboratory and press Record run. SCIENCE keeps the settings, readings, graphs and a picture, so you can repeat the experiment exactly.</p><p className="none-act"><a className="btn" href="#/lab/gravity">Record a first run</a><a className="btn ghost" href="#/workspace">Open the workspace</a></p></div>
  return <ul className="recent">{recent.slice(0, 6).map(r => { const p = projects.find(q => q.id === r.project), l = lab(r.lab), first = r.readouts.find(q => typeof q.value === 'number'); return <li key={r.id}><a href={`#/workspace/${r.project}?run=${r.id}`}>{r.thumb ? <img src={r.thumb} alt="" /> : l ? <Shot id={l.id} /> : null}<span><b>{r.title}</b><small>{p?.name ?? 'Project'}{first && `. ${first.label}: ${fmt(first.value as number, 3)} ${first.unit ?? ''}`}</small></span></a></li> })}</ul>
}

export default function Home() {
  const done = useLearned()
  return <Page over className="home">
    <Hero />
    <section className="gates" aria-label="Departments">{DEPARTMENTS.map(d => <a key={d.id} href={`#/dept/${d.id}`} style={{ '--accent': d.accent } as React.CSSProperties}><Shot id={GATE[d.id]} eager /><div><h2>{d.name}</h2><p>{d.line}</p><small>{LABS.filter(l => l.dept === d.id).length} laboratories</small></div></a>)}</section>
    <section className="band home-films home-links"><header><h2>Everything is connected</h2><p>{CONNECTIONS.length} films that walk from one laboratory into the next: from an atom to a star, from a guitar string to the size of all things. One idea, seen in several places. <a href={address('/connections')}>All connections</a></p></header><ul className="sheet">{TIES.map(connection).map(c => c && <li key={c.id}><ConnectionCard c={c} done={done.has(`link.${c.id}`)} /></li>)}</ul></section>
    <section className="band home-films"><header><h2>{TOPICS.length} things worth seeing</h2><p>Short films shot live inside the laboratories. The camera moves, a voice explains if you like, and the numbers are read from the running experiment. Stop at any moment and take the controls. <a href="#/topics">All {TOPICS.length} topics</a></p></header><ul className="sheet">{FILMS.map(topic).map(t => t && <li key={t.id}><TopicCard t={t} done={done.has(`topic.${t.id}`)} /></li>)}</ul></section>
    <section className="band home-atlas home-theory"><header><h2>Physics, understood from the ground up</h2><p>{CHAPTERS.length} short chapters lead from a sliding book to quantum theory, curved spacetime and the questions nobody can answer yet. Each builds only on earlier ones, with a film, an example in numbers and the mathematics for those who want it.</p></header><a href={address('/theory')} className="frame"><img src="./shots/theory.webp" alt="Map of the chapters: threads lead from simple motion through waves and light to Bell’s proof about entangled particles" width="2400" height="1128" loading="lazy" /></a><p className="links"><a href={address(`/theory/${CHAPTERS[0].id}`)}>Start at the beginning</a><a href={address('/theory/coins')}>Go straight to quantum theory</a><a href={address('/theory/open')}>What we do not know</a></p></section>
    <section className="band home-atlas"><header><h2>{whole(TOTAL)} real things, from nuclei to giant stars</h2><p>Planets of other suns, comets, moons, elements. Each has a page, a flight around it and its measured values, and what nobody knows is left open. Every dot is one of them, placed by size.</p></header><a href={address('/atlas')} className="frame"><img src="./shots/atlas.webp" alt="Map of sizes: clouds of dots for atomic nuclei, elements, asteroids, planets and stars" width="2400" height="900" loading="lazy" /></a><p className="links"><a href={address('/atlas')}>Open the atlas</a><a href={address('/atlas/exoplanet')}>Planets of other stars</a><a href={address('/atlas/comet/1p-halley')}>Halley’s comet</a><a href={address('/atlas/star/betelgeuse')}>Betelgeuse</a><a href={address('/atlas/element/gold')}>Gold</a></p></section>
    <section className="band try"><header><h2>Give a planet a push</h2><p>Drag the white handle, or use the sliders. The dotted line is the forecast, and the planet is being computed as you watch.</p></header><OrbitToy />
      <ul className="tries-list">{TRY.map(([id, pre, t, s]) => <li key={id}><a href={`#/lab/${id}?preset=${pre}`}><Shot id={id} /><span><b>{t}</b><small>{s}</small></span></a></li>)}</ul></section>
    <section className="band"><header><h2>Questions you can settle yourself</h2><p>Say what you expect, take the readings, and let them decide. This is the last of five levels that every laboratory has: see, measure, calculate, derive, research. <a href="#/learn">Begin with the first</a></p></header><ul className="dares">{ASK.map(id => <li key={id}><h3><a href={`#/lab/${id}?guide=1&level=5`}>{COURSES[id].q}</a></h3><small>{lab(id)!.title}</small></li>)}</ul></section>
    <section className="band sky-now"><header><h2>Above you at this moment</h2></header><Now /></section>
    <section className="band wide"><header><h2>Made visible</h2><p>Eight pictures taken inside the laboratories. Each one opens where it was taken, still running.</p></header><ul className="wall">{WALL.map(([id, pre, t, c]) => <li key={id} className={c}><a href={`#/lab/${id}${pre ? `?preset=${pre}` : ''}`}><Shot id={id} alt="" /><span>{t}</span></a></li>)}</ul></section>
    <section className="band bench-pair"><div><h2>Bring your own questions</h2><p>A notebook with real Python, NumPy, SciPy and pandas. A bench for your spreadsheets that never alters the original. Statistics that say how sure they are. All of it runs on your computer, so your data never leaves it.</p><p className="links"><a href="#/lab/notebook">Open the Python Notebook</a><a href="#/lab/data">Open the Data Bench</a><a href="#/lab/statistics">Open the Statistics Desk</a></p></div><a className="frame" href="#/lab/notebook"><img src="./shots/preview-notebook.webp" alt="The Python Notebook showing a pendulum calculation and its graph" width="1440" height="900" loading="lazy" /></a>
      <a className="frame" href="#/workspace"><img src="./shots/preview-project.webp" alt="A project page with recorded runs, a hypothesis and notes" width="1440" height="900" loading="lazy" /></a><div><h2>Keep what you find</h2><p>Every run is saved with its settings, seed, method and readings. Write down what you expected, compare runs side by side, go back to any version, and export a report that others can check.</p><p className="links"><a href="#/workspace">Open the workspace</a><a href="#/compare">Compare runs</a></p></div></section>
    <section className="band"><header><h2>Your recent experiments</h2></header><Recent /></section>
    <section className="band"><header><h2>Journeys through science</h2><p>Each one follows a single idea across departments.</p></header><ul className="journeys">{JOURNEYS.map(j => { const n = j.steps.filter((_, i) => done.has(`${j.id}.${i + 1}`)).length; return <li key={j.id}><h3><a href={trailLink(j, n < j.steps.length ? n : 0)}>{j.title}</a></h3><p>{j.line}</p><ol>{j.steps.map((q, i) => <li key={i} className={done.has(`${j.id}.${i + 1}`) ? 'done' : ''}><a href={trailLink(j, i)}>{lab(q.lab)!.title}</a></li>)}</ol></li> })}</ul></section>
  </Page>
}
