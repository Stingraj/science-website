import { S as T } from '@/theory/sources'
/** What the films were checked against. Every source stands here once. Which addresses were opened or looked up is written in docs/STATUS.md. */
const d = (text: string, doi: string) => ({ text, url: 'https://doi.org/' + doi }), w = (text: string, url: string) => ({ text, url })
export const SOURCES = {
  ...T,
  bio: w('Alberts and others, Molecular Biology of the Cell, 4th edition (free to search)', 'https://www.ncbi.nlm.nih.gov/books/NBK21054/'),
  numbers: w('Milo and Phillips, Cell Biology by the Numbers (free to read)', 'https://book.bionumbers.org/'),
  body: w('OpenStax, Anatomy and Physiology, 2nd edition (free textbook)', 'https://openstax.org/details/books/anatomy-and-physiology-2e'),
  chem: w('OpenStax, Chemistry, 2nd edition (free textbook)', 'https://openstax.org/details/books/chemistry-2e'),
  astro: w('OpenStax, Astronomy, 2nd edition (free textbook)', 'https://openstax.org/details/books/astronomy-2e'),
  sender: d('Sender, Fuchs and Milo 2016, Revised estimates for the number of human and bacteria cells in the body, PLOS Biology 14, e1002533', '10.1371/journal.pbio.1002533'),
  planets: w('NASA, Planetary fact sheets', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'),
  ame: d('Wang and others 2021, The AME 2020 atomic mass evaluation, Chinese Physics C 45, 030003', '10.1088/1674-1137/abddaf'),
  nubase: d('Kondev and others 2021, The NUBASE2020 evaluation of nuclear physics properties, Chinese Physics C 45, 030001', '10.1088/1674-1137/abddae'),
  luger: d('Luger and others 1997, Crystal structure of the nucleosome core particle at 2.8 Å resolution, Nature 389, 251', '10.1038/38444'),
  fermi: d('Fermi and others 1984, The crystal structure of human deoxyhaemoglobin at 1.74 Å resolution, Journal of Molecular Biology 175, 159', '10.1016/0022-2836(84)90472-8'),
  young: d('Young 1804, Experiments and calculations relative to physical optics, Philosophical Transactions 94, 1', '10.1098/rstl.1804.0001'),
  bragg: d('Bragg and Bragg 1913, The reflection of X-rays by crystals, Proceedings of the Royal Society A 88, 428', '10.1098/rspa.1913.0040'),
  pulsar: d('Hewish, Bell and others 1968, Observation of a rapidly pulsating radio source, Nature 217, 709', '10.1038/217709a0'),
  fastpulsar: d('Hessels and others 2006, A radio pulsar spinning at 716 Hz, Science 311, 1901', '10.1126/science.1123430'),
  stm: d('Binnig, Rohrer, Gerber and Weibel 1982, Surface studies by scanning tunneling microscopy, Physical Review Letters 49, 57', '10.1103/PhysRevLett.49.57'),
  chandra: d('Chandrasekhar 1931, The maximum mass of ideal white dwarfs, Astrophysical Journal 74, 81', '10.1086/143324'),
  berg: d('Berg and Brown 1972, Chemotaxis in Escherichia coli analysed by three-dimensional tracking, Nature 239, 500', '10.1038/239500a0'),
  onsager: d('Onsager 1944, Crystal statistics I: a two-dimensional model with an order-disorder transition, Physical Review 65, 117', '10.1103/PhysRev.65.117'),
}
export type SourceKey = keyof typeof SOURCES
