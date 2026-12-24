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
}
export type SourceKey = keyof typeof SOURCES
