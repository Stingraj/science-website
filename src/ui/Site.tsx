import { useEffect, useState, type ReactNode } from 'react'
import { DEPARTMENTS } from '@/catalog'
import { address, moved, useRoute } from '@/router'
import { Btn } from './kit'
import { openPalette } from './Palette'

/** The mark: a unit step on a logarithmic scale, the idea the whole product is built on. */
export const Mark = () => <svg className="mark" viewBox="0 0 30 22" aria-hidden="true">{[0, 9.03, 14.31, 18.06, 20.97, 23.35, 25.35, 27.09, 28.63].map((x, i) => <path key={x} d={`M${x + 0.7} 21V${i === 0 ? 1 : i === 4 ? 7 : 12}`} />)}</svg>
export function SiteHeader({ over }: { over?: boolean }) {
  const r = useRoute(), [open, setOpen] = useState(false), [solid, setSolid] = useState(false); useEffect(() => setOpen(false), [r.key])
  useEffect(() => { if (!over) return; const f = () => setSolid(scrollY > 80); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [over])
  const on = (p: string, id?: string) => (r.path[0] === p && (!id || r.path[1] === id) ? { 'aria-current': 'page' as const } : {})
  return <header className={`site ${over ? 'over' : ''} ${solid || open ? 'solid' : ''}`}><a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
    <a className="wordmark" href="#/" aria-label="SCIENCE, home"><Mark />SCIENCE</a>
    <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">{DEPARTMENTS.map(d => <a key={d.id} href={`#/dept/${d.id}`} style={{ '--accent': d.accent } as React.CSSProperties} {...on('dept', d.id)}>{d.name}</a>)}<span className="gap" /><a href={address('/theory')} {...on('theory')}>Theory</a><a href={address('/atlas')} {...on('atlas')}>Atlas</a><a href={address('/connections')} {...on('connections')}>Connections</a><a href="#/topics" {...(r.path[0] === 'topic' ? { 'aria-current': 'page' as const } : on('topics'))}>Topics</a><a href="#/learn" {...on('learn')}>Learn</a><a href="#/workspace" {...on('workspace')}>Workspace</a><a href="#/about" {...on('about')}>About</a></nav>
    <Btn icon="search" className="find" aria-label="Find a laboratory" aria-keyshortcuts="Control+K Meta+K" onClick={openPalette}><span>Find</span></Btn><Btn icon={open ? 'close' : 'menu'} className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} />
  </header>
}
export const SiteFooter = () => <footer className="foot"><div><a className="wordmark" href="#/" aria-label="SCIENCE, home"><Mark />SCIENCE</a><p>Everything runs in your browser. Your projects stay on this device until you export or share them.</p></div>
  <nav aria-label="Footer"><a href="#/about">How we label evidence</a><a href="#/about/credits">Data and software credits</a><a href="#/about/status">What works and what does not</a><a href="#/about/plans">Planned editions</a><a href="#/about/connect">Use SCIENCE in other apps</a></nav></footer>
export function Page({ children, over, className = '', accent }: { children: ReactNode; over?: boolean; className?: string; accent?: string }) {
  useEffect(() => { if (moved() && !document.querySelector('[role=dialog]')) document.getElementById('main')?.focus({ preventScroll: true }) }, []) /* so that a screen reader starts at the new page */
  return <div className={`page ${className}`} style={accent ? ({ '--accent': accent } as React.CSSProperties) : undefined}><SiteHeader over={over} /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /></div> }
