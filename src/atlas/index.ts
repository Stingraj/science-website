import { cap } from './text'
import type { Kind } from './types'
import { exoplanet } from './kinds/exoplanet'
import { asteroid } from './kinds/asteroid'
import { comet } from './kinds/comet'
import { moon } from './kinds/moon'
import { planet } from './kinds/planet'
import { constellation, star } from './kinds/stars'
import { nuclide } from './kinds/nuclide'
import { element } from './kinds/element'
import { mission } from './kinds/mission'
import { protein } from './kinds/protein'
/** Some names begin with a small letter (van Gogh). At the start of a sentence they do not. */
const first = (s: string) => (/^[a-z]/.test(s) ? cap(s) : s)
const neat = (k: Kind): Kind => ({ ...k, page(t, all) { const p = k.page(t, all); p.line = first(p.line); p.about = p.about.map(first); for (const s of p.film.shots) s.say = first(s.say); return p } })
export const KINDS: Kind[] = [planet, moon, asteroid, comet, exoplanet, star, constellation, mission, element, nuclide, protein].map(neat)
export const kind = (id: string) => KINDS.find(k => k.id === id)
