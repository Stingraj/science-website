import type { Shot } from '@/topics/types'
import type { Fact, Get, Kind, Measure, Row } from '../types'
import { closest, en, fmt, list, many, rank, ref, rows, share, slug, times, whole } from '../text'
import { life, radius } from './nuclide'

/** Where the name comes from | where people meet the element. Our own words, in order of the number of protons. */
const WORDS = `the Greek for “maker of water”|It burns to water, makes up most of the Sun and is the most common element in the universe.
Helios, the Greek god of the Sun, because it was first seen in sunlight, 27 years before it was found on Earth|It lifts balloons and cools the magnets of hospital scanners.
the Greek for stone|It stores the electricity in the batteries of phones and cars.
the gem beryl|It is light, stiff and poisonous. The mirrors of the James Webb telescope are made of it.
borax, its best known salt|It makes glass for ovens and laboratories stand sudden heat.
the Latin for charcoal|All known life is built on it. Pure, it can be soft graphite or hard diamond.
the Greek for “maker of nitre”|It makes up 78% of the air. Fertiliser brings it to crops.
the Greek for “maker of acid”|It makes up 21% of the air and nearly half of the Earth’s crust. We breathe it and fires need it.
the mineral fluorspar, whose name comes from the Latin for flowing|It is the most reactive element of all. In toothpaste its salts harden teeth.
the Greek for new|It glows orange-red in signs when a current runs through it.
soda. The letters Na come from the Latin natrium|With chlorine it makes table salt. Street lamps with it shine yellow.
Magnesia, a district in Greece|It sits at the heart of chlorophyll, which makes leaves green. The metal burns with a blinding white flame.
alum, a salt used for dyeing|Light and rustproof, it makes cans, window frames and aircraft.
the Latin for flint|Computer chips and solar cells are made of it, and sand is its oxide.
the Greek for “bringer of light”|It is part of DNA, bones and fertiliser. The white form glows in the dark and catches fire by itself.
the old Latin name sulfur|It is yellow and lies around volcanoes. Most of it becomes sulfuric acid.
the Greek for pale green|It kills germs in drinking water and is one half of table salt.
the Greek for lazy, because it reacts with almost nothing|It makes up nearly 1% of the air. Welders use it to keep air away from hot metal.
potash, a salt from wood ash. The letter K comes from the Latin kalium|Nerves need it to send signals, and plants need it to grow.
the Latin for lime|Bones, shells, chalk and cement contain it.
Scandinavia|A little of it makes aluminium much stronger, for example in bicycle frames.
the Titans of Greek myth|It is as strong as steel and much lighter. It replaces hips and makes parts of aircraft, and its white oxide colours paint.
Vanadis, a name of the Norse goddess Freyja|A pinch of it makes steel hard enough for tools.
the Greek for colour, because its salts are so bright|It gives steel its shine and keeps it from rusting. It makes rubies red.
the same root as magnesia and magnet|Nearly all steel contains some, and so do many batteries.
an old Germanic word. The letters Fe come from the Latin ferrum|It carries oxygen in our blood, and it is the metal we use most by far. Much of the Earth’s core is made of it.
the German word for goblin, because its ore fooled the miners|It colours glass deep blue. Many rechargeable batteries contain it.
a mischievous spirit that German miners blamed for useless ore|It is in coins, in stainless steel and in the Earth’s core.
Cyprus, where the Romans mined it|It carries electricity in the walls of our houses. People have worked it for some ten thousand years.
German. Where the word came from is not certain|A thin layer of it protects steel from rust. With copper it makes brass.
Gallia, the Latin name of France|It melts in the hand. White LED lamps are made with its nitride.
Germany|It made the first transistors. Night vision cameras look through lenses of it.
the Greek name of a yellow pigment|It is a famous poison, and it makes fast chips for telephones.
Selene, the Greek goddess of the Moon|The body needs a tiny trace of it. It colours glass red.
the Greek for stench|It is a brown, stinging liquid. Some of its compounds slow down flames.
the Greek for hidden|It fills the gap between the panes of good windows.
the Latin for deep red, the colour of two lines in its light|Atomic clocks in navigation satellites tick with it.
Strontian, a village in Scotland|It makes fireworks red.
Ytterby, a village in Sweden|It is part of white LED lamps and of lasers.
the mineral zircon|It wraps the fuel in nuclear reactors. Its oxide makes tough crowns for teeth.
Niobe, the daughter of Tantalus in Greek myth|Magnets in hospital scanners are wound from its alloys, which carry current without loss when cold.
the Greek for lead, with which its ore was confused|It makes steel strong at high heat.
the Greek for artificial, because it was the first element made by people|Hospitals use a short-lived form of it to look inside the body.
Ruthenia, a Latin name for Russia|It hardens platinum and helps chemical reactions along.
the Greek for rose, after the colour of its salts|It cleans the exhaust of cars.
the asteroid Pallas, found shortly before|It soaks up hydrogen like a sponge and cleans the exhaust of cars.
an old Germanic word. The letters Ag come from the Latin argentum|No metal carries electricity better. It makes jewellery, mirrors and solar cells.
cadmia, an old name for zinc ore|It is poisonous and was used in rechargeable batteries.
indigo, the colour of a line in its light|A clear layer of its oxide makes touch screens work.
an old Germanic word. The letters Sn come from the Latin stannum|Solder joins electronics with it, and with copper it makes bronze.
an uncertain source. The letters Sb come from the Latin stibium|It hardens lead in car batteries and slows down flames.
the Latin for Earth|It turns up in some solar cells. On Earth it is about as rare as platinum.
the Greek for violet, the colour of its vapour|The thyroid needs it. That is why salt often has a little added.
the Greek for stranger|It gives a bright white light in cinema projectors and drives the ion engines of spacecraft.
the Latin for sky blue, the colour of two lines in its light|It sets the length of the second. It explodes in water.
the Greek for heavy|Patients drink its sulfate so that the stomach shows up in X-rays. It makes fireworks green.
the Greek for lying hidden|It makes camera lenses bend light strongly without colour fringes.
the dwarf planet Ceres, found two years before|It makes the sparks of lighters.
the Greek for “green twin”|It strengthens magnets and colours glass for the goggles of glassblowers.
the Greek for “new twin”|The strongest permanent magnets are made with it, in headphones, cars and wind turbines.
Prometheus, who stole fire from the gods in Greek myth|It is radioactive and hardly occurs in nature.
the mineral samarskite|Its magnets keep their strength when they get hot.
Europe|It makes the red of screens and the hidden glow of euro banknotes.
the chemist Johan Gadolin|Patients get it before some scans, because it makes the picture clearer.
Ytterby, a village in Sweden|It makes the green in some lamps and screens.
the Greek for “hard to get at”|It helps the magnets of electric cars to stand heat.
the Latin name of Stockholm|It has some of the strongest magnetism of all atoms, and surgeons use its lasers.
Ytterby, a village in Sweden|It boosts the light signals in the glass fibres that carry the internet.
Thule, an old name for the far north|Apart from promethium it is the rarest of the rare earths. Surgeons use its lasers.
Ytterby, a village in Sweden|It is in strong lasers and in some of the most exact clocks.
Lutetia, the Roman name of Paris|Doctors use a radioactive form of it against some cancers.
the Latin name of Copenhagen|Modern computer chips contain a thin layer of its oxide.
Tantalus, who was punished with thirst in Greek myth|Small capacitors in telephones are made of it.
the Swedish for “heavy stone”. The letter W comes from its other name, wolfram|No metal melts at a higher temperature. It glowed in light bulbs.
the Latin name of the river Rhine|It makes the blades of jet engines last in great heat.
the Greek for smell|It competes with iridium for being the densest element.
Iris, the Greek goddess of the rainbow, after its colourful salts|A thin layer of it all over the world marks the impact that ended the age of the dinosaurs.
the Spanish for “little silver”. People in South America worked it long before Europeans knew it|It cleans the exhaust of cars, makes jewellery and is part of some medicines against cancer.
an old Germanic word. The letters Au come from the Latin aurum|It never rusts. It makes jewellery and the contacts of electronics.
the planet Mercury. The letters Hg come from the Greek for liquid silver|It is the only metal that is liquid in a normal room, and it is poisonous.
the Greek for green twig, after a green line in its light|It is very poisonous and was once sold against rats.
an old Germanic word. The letters Pb come from the Latin plumbum|It is heavy, soft and poisonous. Car batteries still need it.
an old German word of uncertain origin|It forms crystals in rainbow colours. It is slightly radioactive, but far too little to matter.
Poland, where Marie Curie was born|It is strongly radioactive and very poisonous.
the Greek for unstable|There is less of it in nature than of almost any other natural element.
radium, from which it forms|It is a radioactive gas that seeps out of the ground.
France|It lives for minutes at most, so nobody has ever seen a visible piece of it.
the Latin for ray|It once made the dials of watches glow, until people saw how harmful it is.
the Greek for ray|It glows blue in the dark. Doctors test it against cancer.
Thor, the Norse god of thunder|Its slow decay helps to keep the inside of the Earth hot.
the words for “first” and actinium, because it turns into actinium|It is rare, radioactive and poisonous and has hardly any use.
the planet Uranus|It is the fuel of nuclear power stations.
the planet Neptune|It forms in nuclear reactors.
Pluto|It powers spacecraft that fly far from the Sun, and nuclear bombs contain it.
America|Many smoke detectors contain a tiny amount of it.
Marie and Pierre Curie|Some rovers on Mars tell rocks apart with it.
Berkeley in California, where it was made|Nobody has made more than tiny amounts of it, for research only.
California, where it was made|It gives off neutrons, which help to start reactors.
Albert Einstein|It was found in the dust of the first hydrogen bomb.
Enrico Fermi|It was found in the dust of the first hydrogen bomb.
Dmitri Mendeleev, who drew up the periodic table|It was made one atom at a time.
Alfred Nobel, who founded the Nobel Prizes|It exists only in laboratories, a few atoms at a time.
Ernest Lawrence, who invented the cyclotron|It exists only in laboratories, a few atoms at a time.
Ernest Rutherford, who discovered the atomic nucleus|It exists only in laboratories, a few atoms at a time.
Dubna, a town of science in Russia|It exists only in laboratories, a few atoms at a time.
Glenn Seaborg, who found ten elements with others|It exists only in laboratories, a few atoms at a time.
Niels Bohr|It exists only in laboratories, a few atoms at a time.
Hesse, the German state where it was made|It exists only in laboratories, a few atoms at a time.
Lise Meitner, who explained nuclear fission|It exists only in laboratories, a few atoms at a time.
Darmstadt, the German town where it was made|It exists only in laboratories, a few atoms at a time.
Wilhelm Röntgen, who discovered X-rays|It exists only in laboratories, a few atoms at a time.
Nicolaus Copernicus, who put the Sun in the middle|It exists only in laboratories, a few atoms at a time.
Nihon, a Japanese name for Japan|It exists only in laboratories, a few atoms at a time.
the Flerov laboratory in Dubna|It exists only in laboratories, a few atoms at a time.
Moscow, the region where it was made|It exists only in laboratories, a few atoms at a time.
the Lawrence Livermore laboratory in California|It exists only in laboratories, a few atoms at a time.
Tennessee|It exists only in laboratories, a few atoms at a time.
Yuri Oganessian, who led the search for the heaviest elements|It is the heaviest element known. Only a handful of its atoms have ever been made.`.split('\n').map(l => l.split('|'))
/** Years that the source has from a later or disputed claim. */
const YEAR: Record<string, number> = { Co: 1735, Y: 1794, Nd: 1885, Ir: 1803, Os: 1803, Bh: 1981, Nh: 2004, He: 1868, Rn: 1899, No: 1966 }
/** From here on too few atoms have been made to say more than where the element stands. */
const NEW = 109
const CLASS: Record<string, string> = { Nonmetals: 'a nonmetal', 'Noble gases': 'a noble gas', 'Alkali metals': 'an alkali metal', 'Alkaline earth metals': 'an alkaline earth metal', Metalloids: 'a metalloid, between metals and nonmetals', Halogens: 'a halogen', 'Poor metals': 'a soft metal', 'Transition metals': 'a transition metal', Lanthanides: 'a lanthanide, one of the rare earths', Actinides: 'an actinide' }
const MOOD: Record<string, string> = { 'Noble gases': 'Its outer shell is full, so it hardly reacts with anything.', 'Alkali metals': 'It has one loose outer electron, which it gives away so readily that it reacts even with water.', 'Alkaline earth metals': 'It has two outer electrons, which it gives away easily.', Halogens: 'It lacks one electron to a full outer shell and takes it from almost anything.', Lanthanides: 'The rare earths are so alike that it took chemists a century to tell them apart.', Actinides: 'All actinides are radioactive.' }
/** Electrons in each shell, read from the notation [Ar] 3d6 4s2. */
const CORE: Record<string, number[]> = { He: [2], Ne: [2, 8], Ar: [2, 8, 8], Kr: [2, 8, 18, 8], Xe: [2, 8, 18, 18, 8], Rn: [2, 8, 18, 32, 18, 8] }
export function shells(ec: string): number[] { const s = [...(CORE[/\[(\w+)\]/.exec(ec)?.[1] ?? ''] ?? [])]; for (const m of ec.replace(/\[\w+\]/, '').matchAll(/(\d)([spdf])(\d*)/g)) { const n = +m[1] - 1; while (s.length <= n) s.push(0); s[n] += m[3] ? +m[3] : 1 } return s }
const M: Record<string, Measure> = {
  crust: { label: 'Share of the Earth’s crust', unit: 'grams per tonne', log: true, of: r => r.cr, top: 'most common', low: 'rarest', over: 'more common', under: 'rarer', who: 'elements whose share of the crust is known' },
  dense: { label: 'Density', unit: 'g/cm³', log: true, of: r => r.dens, top: 'densest', low: 'lightest for its volume', over: 'denser', under: 'less dense', who: 'elements whose density has been measured' },
  melt: { label: 'Melting point', unit: '°C', of: r => (r.melt === null ? null : r.melt - 273.15), top: 'hardest to melt', low: 'easiest to melt', over: 'harder to melt', under: 'easier to melt', who: 'elements with a listed melting point' },
  wide: { label: 'Width of the atom', unit: 'pm', of: r => (r.rc ? 2 * r.rc : null), top: 'widest', low: 'narrowest', over: 'wider', under: 'narrower', who: 'elements' },
  pull: { label: 'Pull on shared electrons', unit: 'on Pauling’s scale', show: v => fmt(v, 3), of: r => r.en, top: 'greediest for electrons', low: 'most generous with electrons', over: 'greedier for electrons', under: 'more generous with electrons', who: 'elements with a listed value' },
}
const celsius = (k: number) => `${whole(k - 273.15).replace('-', '−')} °C`
export const element: Kind = {
  id: 'element', one: 'element', many: 'Chemical elements', dept: 'research', line: 'The 118 elements that everything we know is made of.', color: '#7fe0c0', measures: M,
  async load(get: Get) {
    const [E, N] = await Promise.all([get('elements.json'), get('atlas/nuclides.json')]), R = rows(N)
    return E.map((e: Row) => { const own = R.filter(q => q.Z === e.z).map(q => ({ A: q.Z + q.N, ab: q.ab, half: q.how === 'm' ? q.s : null, calm: q.how === 's' })); if (e.z === 1) own.unshift({ A: 1, ab: 99.9855, half: null, calm: true }); const guess = e.z >= 100 || e.s === 'At' || e.s === 'Fr'; return { kind: 'element', id: slug(en(e.n)), name: en(e.n), size: e.rc ? 2 * e.rc * 1e-12 : null, aka: e.s + (({ Al: '|aluminum', Cs: '|cesium', S: '|sulphur', Hg: '|quicksilver', W: '|wolfram' } as Row)[e.s] ?? ''), row: { ...e, cr: e.cr || null, own, guess, dens: guess ? null : e.d, melt: guess ? null : e.mp, boil: guess ? null : e.bp, sh: shells(e.ec) } } })
  },
  page(t, all) {
    const r = t.row, n = t.name, low = n.toLowerCase(), [from, meet] = WORDS[r.z - 1], about: string[] = [], facts: Fact[] = [], unknown: string[] = [], sh = r.sh as number[], own = r.own as { A: number; ab: number; half: number | null; calm: boolean }[], calm = own.filter(q => q.calm), nat = own.filter(q => q.ab), year = YEAR[r.s] ?? r.yr, room = r.s === 'C' ? 'solid' : r.s === 'He' ? 'gas' : r.melt === null || r.boil === null ? (r.melt !== null && r.melt > 400 ? 'solid' : null) : r.melt > 293 ? 'solid' : r.boil > 293 ? 'liquid' : 'gas', wide = 2 * r.rc, big = own.reduce((a, b) => (b.ab > a.ab ? b : a), own[0]), A = nat.length ? big.A : Math.round(r.w)
    about.push(`${n} is ${r.z < NEW ? CLASS[r.c] : 'an element made only in laboratories'}. Its letter${r.s.length > 1 ? 's are' : ' is'} ${r.s}. Every atom of it has ${many(r.z, 'proton')}; that number alone makes it ${low}.`)
    about.push(meet)
    if (r.z < 104 && MOOD[r.c]) about.push(MOOD[r.c]); if (r.z >= 104) about.push(r.z >= NEW ? `It stands below ${all.find(q => q.row.g === r.g && q.row.p === 6)!.name.toLowerCase()} in the table. Too few atoms have been made to know whether it behaves like it.` : 'Too few atoms have been made to know its chemistry well.')
    if (room) about.push(`In a normal room it is ${room === 'gas' ? 'a gas' : room}. ${r.s === 'C' ? 'At normal pressure it does not melt; near ' + celsius(r.boil) + ' it turns straight into gas.' : r.s === 'He' ? `It boils at ${celsius(r.boil)} and never freezes at normal pressure.` : r.s === 'As' ? 'At normal pressure it does not melt; it turns straight into gas.' : r.boil === null ? `It melts at ${celsius(r.melt)}.` : `It melts at ${celsius(r.melt)} and boils at ${celsius(r.boil)}.`}`)
    if (r.dens !== null) about.push(room === 'gas' ? `A litre of it weighs ${fmt(r.dens * 1000, 2)} grams. A litre of air weighs 1.2.` : `A litre of it would weigh ${fmt(r.dens, 3)} kg${r.dens > 1.15 ? `, ${times(r.dens)} as much as water` : r.dens < 0.98 ? ', so it would float on water' : ''}.`)
    if (r.cr) about.push(`A tonne of the Earth’s crust contains about ${r.cr >= 1000 ? `${fmt(r.cr / 1000, 3)} kg` : r.cr >= 1 ? `${fmt(r.cr, 3)} grams` : r.cr >= 0.001 ? `${fmt(r.cr * 1000, 3)} milligrams` : `${fmt(r.cr, 2)} grams`} of it. It is ${rank(all, M.crust, r.cr)}.`)
    about.push(calm.length ? `In nature it comes as ${nat.length === 1 ? `one kind of atom, ${low}-${nat[0].A}` : `${many(nat.length, 'kind')} of atoms, which differ in their neutrons. The most common is ${low}-${big.A} with ${share(big.ab)}`}.` : `All its atoms are radioactive${(() => { const L = own.filter(q => q.half !== null).sort((a, b) => b.half! - a.half!)[0]; return L ? `. The longest-lived kind whose half-life has been measured is ${low}-${L.A}: half of it is gone after ${life(L.half!)}` : '' })()}.`)
    about.push(`Its name comes from ${from}.${year ? ` People have known it since ${year}.` : r.s === 'Zn' || r.s === 'Bi' || r.s === 'As' ? ' It has been used for centuries, long before anyone knew that it was an element.' : ' People have known it since ancient times.'}`)
    facts.push({ label: 'Number of protons', value: String(r.z) }, { label: 'Weight of an atom', value: `${fmt(r.w, 5)} u`, note: !nat.length ? 'of a long-lived kind; it has no natural mix' : 'average over the natural mix; carbon-12 is 12' }, { label: 'Electrons in each shell', value: sh.join(', ') }, { label: 'Place in the table', value: `${r.g ? `group ${r.g}, ` : ''}period ${r.p}` })
    if (r.rc) facts.push({ label: 'Width of the atom', value: `about ${fmt(wide, 3)} pm`, m: 'wide', note: 'twice the radius it has in single bonds; a picometre is a billionth of a millimetre' })
    if (r.melt !== null && r.s !== 'As') facts.push({ label: 'Melts at', value: celsius(r.melt), m: 'melt' }); else if (r.s !== 'C' && r.s !== 'He' && r.s !== 'As') unknown.push(r.guess ? 'When it melts and boils: only estimates exist' : 'When it melts, from these data')
    if (r.boil !== null) facts.push({ label: r.s === 'As' || r.s === 'C' ? 'Turns into gas at' : 'Boils at', value: celsius(r.boil) }); else if (r.melt !== null) unknown.push('When it boils, from these data')
    if (r.dens !== null) facts.push({ label: 'Density', value: `${fmt(r.dens, 3)} g/cm³`, m: 'dense', note: 'water is 1' }); else unknown.push(r.guess ? 'How dense it is: only estimates exist' : 'How dense it is, from these data')
    if (r.en) facts.push({ label: 'Pull on shared electrons', value: fmt(r.en, 3), m: 'pull', note: 'Pauling’s scale; fluorine has the most, 3.98' }); if (r.cr) facts.push({ label: 'Share of the Earth’s crust', value: `${fmt(r.cr, 3)} grams per tonne`, m: 'crust' }); else if (r.z < 93) unknown.push('How much of it the Earth’s crust holds, from these data')
    facts.push({ label: 'Kinds of atoms in nature', value: nat.length ? list(nat.map(q => `${low}-${q.A}`)) : 'none that last' })
    const ratio = r.rc ? (r.rc * 1e3) / radius(A) : null, by = r.cr ? 'crust' : r.dens !== null ? 'dense' : 'weight', shots: Shot[] = [
      { title: `An atom of ${low}`, say: `${r.z === 1 ? 'In the middle sits one proton. Around it moves one electron. The ring only marks it; a real electron is a blurred cloud.' : `In the middle sit ${many(r.z, 'proton')}. Around them move ${many(r.z, 'electron')} in ${many(sh.length, 'shell')}${sh.length > 1 ? `: ${list(sh.map(String))}` : ''}. The rings only count them; real electrons are blurred clouds.`}`, cam: { az: 25, el: 28, dist: 1.1, turn: 4, push: 0.85 }, set: { view: 'atom' }, show: ['e'], play: true, holds: z => z.e === r.z },
      ...(ratio ? [{ title: 'Mostly empty', say: `The nucleus is drawn far too big. In truth it is about ${whole(+ratio.toPrecision(2))} times narrower than the atom. If the nucleus were a pea, the atom would be ${fmt((ratio * 0.007) / 1000, 1) === '0' ? '' : ratio * 0.007 > 1000 ? `${fmt((ratio * 0.007) / 1000, 2)} km` : `${whole(+(ratio * 0.007).toPrecision(2))} metres`} wide.`, cam: { cut: true, az: 0, el: 8, dist: 0.35, turn: 2, push: 2.6 }, set: { view: 'atom' }, play: true } as Shot] : []),
      { title: 'Its place among the elements', say: `The table of all 118 elements, ordered by protons. ${r.g ? `Elements in one column behave alike. ${n} stands in column ${r.g}, row ${r.p}${r.z === 1 ? ', but it is the exception: it is no metal like the others there' : r.z >= NEW ? '. Whether it follows the rule, nobody knows yet' : ''}.` : `${n} stands in the ${r.p === 6 ? 'upper' : 'lower'} of the two rows set apart below the table.`}`, cam: { cut: true, az: 0, el: 64, dist: 1, turn: 0.4 }, set: { view: 'table', by: 'none', rise: 0 }, play: true },
      { title: by === 'crust' ? 'How common it is' : by === 'dense' ? 'How dense it is' : 'How heavy its atoms are', say: by === 'crust' ? `Height now shows how much of each element the Earth’s crust holds. Each step up means ten times more. ${n} is ${rank(all, M.crust, r.cr)}.` : by === 'dense' ? `Height now shows how dense each element is. ${n} is ${rank(all, M.dense, r.dens)}.` : `Height now shows how heavy the atoms are. An atom of ${low} weighs ${fmt(r.w / 1.008, 3)} times as much as one of hydrogen.`, cam: { at: n, az: 22, el: 38, dist: 1.02, turn: 1.6 }, set: { by }, ramp: { rise: [0, 1] }, play: true },
      ...(r.rc ? [{ title: 'How big its atoms are', say: `${n} between hydrogen, the smallest here, and caesium, the biggest here. ${n} is about ${fmt(wide, 3)} billionths of a millimetre wide. ${fmt(1e3 / wide, 2)} million of its atoms side by side make one millimetre.`.replace(/^Hydrogen between hydrogen, the smallest here, and caesium, the biggest here\./, 'Hydrogen beside caesium, the biggest here.').replace(/^Caesium between hydrogen, the smallest here, and caesium, the biggest here\./, 'Caesium, the biggest here, beside hydrogen.'), cam: { cut: true, az: -9, el: 10, dist: 1, turn: 2 }, set: { view: 'size' }, show: ['wide'], play: true, holds: (z: Row) => Math.abs(z.wide - wide) < 1 } as Shot] : []),
      { title: 'Where you meet it', say: meet, cam: { cut: true, az: -30, el: 40, dist: 1.05, turn: 4 }, set: { view: 'atom' }, play: true },
    ]
    return { title: n, line: `${n}, ${r.s}, is ${r.z < NEW ? CLASS[r.c].split(',')[0] : 'an element made only in laboratories,'} with ${many(r.z, 'proton')}.`, about, facts, unknown, near: [{ why: 'Before and after it', list: [all[r.z - 2], all[r.z]].filter(Boolean).map(ref) }, ...(r.g ? [{ why: 'In the same column', list: all.filter(q => q !== t && q.row.g === r.g).map(ref) }] : []), { why: 'Kinds of its atoms', list: own.filter(q => q.A > 1).sort((a, b) => b.ab - a.ab || (b.half ?? 0) - (a.half ?? 0)).slice(0, 8).sort((a, b) => a.A - b.A).map(q => ['nucleus', `${t.id}-${q.A}`, `${n}-${q.A}`] as [string, string, string]) }, ...(r.dens !== null ? [{ why: 'About as dense', list: closest(t, all, z => (z.dens === null ? null : Math.abs(Math.log(z.dens / r.dens)))).map(ref) }] : [])], scene: { type: 'element', z: r.z },
      film: { id: `atlas.element.${t.id}`, lab: 'element', title: n, set: { view: 'atom', by: 'none', rise: 0 }, shots, yours: { text: 'Choose what the height of the table shows, and look for the pattern that repeats.', keys: ['view', 'by', 'rise'], set: { view: 'table', by: 'melt', rise: 1 } } }, visit: { lab: 'elements', set: { z: r.z }, text: 'Open the laboratory of the elements' }, src: [{ text: 'Element data: mendeleev 1.4.0 (L. M. Mentel)', url: 'https://github.com/lmmentel/mendeleev' }, { text: 'Width of atoms: Pyykkö & Atsumi 2009', url: 'https://doi.org/10.1002/chem.200800987' }, { text: 'Kinds of atoms: NUBASE2020, Kondev et al. 2021', url: 'https://doi.org/10.1088/1674-1137/abddae' }],
      how: [`Values are taken from the catalogue. The notes on the name and on daily life are our own summary.`, 'An atom has no sharp edge. The width given is twice the radius it has in single chemical bonds.', ...(year ? ['For many elements historians name different years, depending on whether they count the first sign of it, the first compound or the pure element.'] : []), ...(r.guess ? ['Values for this element in catalogues are estimates, so we leave them out.'] : [])] }
  },
}
