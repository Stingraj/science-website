/** Colour of light, from the CIE 1931 observer in the analytic form of Wyman, Sloan and Shirley (2013). */
const g = (x: number, m: number, a: number, b: number) => Math.exp(-0.5 * ((x - m) * (x < m ? a : b)) ** 2)
export const cie = (nm: number): [number, number, number] => [1.056 * g(nm, 599.8, 0.0264, 0.0323) + 0.362 * g(nm, 442, 0.0624, 0.0374) - 0.065 * g(nm, 501.1, 0.049, 0.0382), 0.821 * g(nm, 568.8, 0.0213, 0.0247) + 0.286 * g(nm, 530.9, 0.0613, 0.0322), 1.217 * g(nm, 437, 0.0845, 0.0278) + 0.681 * g(nm, 459, 0.0385, 0.0725)]
/** Linear sRGB. Colours a screen cannot show are pulled towards grey until they fit. */
export function toRGB([X, Y, Z]: ArrayLike<number> & Iterable<number>): [number, number, number] { const c = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z], lo = Math.min(...c); return (lo < 0 ? c.map(v => v - lo) : c) as [number, number, number] }
/** Screen colour of one wavelength, brightest channel 1, fading at the ends of the visible range. */
export function spectral(nm: number): [number, number, number] { const c = toRGB(cie(nm)), m = Math.max(...c) || 1, f = Math.min(1, Math.max(0, (nm - 375) / 45), Math.max(0, (745 - nm) / 65)); return c.map(v => (v / m) * f) as [number, number, number] }
/** Relative output of a black body at one wavelength. */
export const planck = (nm: number, T: number) => (560 / nm) ** 5 * ((Math.exp(1.438777e7 / (560 * T)) - 1) / (Math.exp(1.438777e7 / (nm * T)) - 1))
