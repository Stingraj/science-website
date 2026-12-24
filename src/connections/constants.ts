/** Constants and well-known values the films calculate with. Exact or from CODATA 2022; bodies from the NASA fact sheets and IAU nominal values. SI units unless the name says otherwise. */
export const c = 299792458, h = 6.62607015e-34, hbar = h / (2 * Math.PI), e = 1.602176634e-19, kB = 1.380649e-23, NA = 6.02214076e23, G = 6.6743e-11, me = 9.1093837e-31, mp = 1.67262192e-27, mn = 1.67492750e-27, u = 1.66053907e-27, eps0 = 8.8541878e-12, sigma = 5.670374419e-8, a0 = 5.29177211e-11, Ry = 13.605693, wien = 2.897771955e-3, R = NA * kB
export const eV = e, keV = 1e3 * e, MeV = 1e6 * e, GeV = 1e9 * e
export const g = 9.80665, year = 365.25 * 86400, day = 86400, AU = 1.495978707e11, ly = c * year, pc = 3.0856776e16
export const sun = { M: 1.98841e30, R: 6.957e8, L: 3.828e26, T: 5772 }, earth = { M: 5.9722e24, R: 6.371e6 }, moon = { M: 7.346e22, R: 1.7374e6, d: 3.844e8 }, jupiter = { M: 1.8981e27, R: 6.9911e7 }
export const { PI, sqrt, exp, log, log10 } = Math
