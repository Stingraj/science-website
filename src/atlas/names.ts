import type { DeptId } from '@/catalog'
/** The kinds of the atlas with what menus and search need to know, without the texts and data behind them. A test keeps this list equal to the kinds themselves. */
export const ATLAS: { id: string; one: string; many: string; dept: DeptId; color: string; n: number; line: string }[] = [
  { id: 'planet', one: 'planet', many: 'Planets of the Solar System', dept: 'space', color: '#6fb7ff', n: 8, line: 'The eight worlds that circle our Sun.' },
  { id: 'moon', one: 'moon', many: 'Moons', dept: 'space', color: '#e3cf9f', n: 460, line: 'Every known companion of the planets and of Pluto with a published orbit, from Ganymede, wider than Mercury, to specks without a name.' },
  { id: 'asteroid', one: 'asteroid or dwarf planet', many: 'Asteroids and dwarf planets', dept: 'space', color: '#ffb05c', n: 5314, line: 'Leftovers from the building of the planets, from Pluto down to rocks smaller than a hill. Here are those with a name and a measured size. From the crowded belt between Mars and Jupiter only bodies of 10 km or more are taken in.' },
  { id: 'comet', one: 'comet', many: 'Comets', dept: 'space', color: '#7fe9ff', n: 506, line: 'Lumps of ice and dust that come back again and again, and grow a tail each time the Sun warms them.' },
  { id: 'exoplanet', one: 'planet of another star', many: 'Planets of other stars', dept: 'space', color: '#a990ff', n: 5288, line: 'Worlds that circle other suns. We know them by the light they block, the stars they tug and, rarely, a picture.' },
  { id: 'star', one: 'star', many: 'Stars with a name', dept: 'space', color: '#ffe9b0', n: 427, line: 'The stars that people have given names, from Sirius next door to beacons thousands of light-years away.' },
  { id: 'constellation', one: 'constellation', many: 'Constellations', dept: 'space', color: '#7aa8ff', n: 88, line: 'The 88 figures that divide the whole sky. Their stars only look like neighbours.' },
  { id: 'mission', one: 'space mission', many: 'Space missions', dept: 'space', color: '#8a76f0', n: 15, line: 'Fifteen spacecraft on the paths they really flew.' },
  { id: 'element', one: 'element', many: 'Chemical elements', dept: 'research', color: '#7fe0c0', n: 118, line: 'The 118 elements that everything we know is made of.' },
  { id: 'nucleus', one: 'nucleus', many: 'Atomic nuclei', dept: 'research', color: '#ff8a7a', n: 2938, line: 'Every kind of atomic nucleus in the tables of 2020, from heavy hydrogen to oganesson.' },
  { id: 'molecule', one: 'molecule of life', many: 'Molecules of life', dept: 'research', color: '#f7a8d8', n: 12, line: 'Proteins and DNA whose atoms have been located one by one.' },
]
export const TOTAL = ATLAS.reduce((a, k) => a + k.n, 0)
