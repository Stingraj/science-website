export const gamma = (b: number) => 1 / Math.sqrt(1 - b * b)
/** Where a resting thing at x (ahead is +z) appears to an observer who flies along +z at speed b and passes the origin now. Lengths in light-time. */
export function seen(x: ArrayLike<number>, b: number): [number, number, number] { const r = Math.hypot(x[0], x[1], x[2]); return [x[0], x[1], gamma(b) * (x[2] + b * r)] }
/** Frequency received over frequency sent, for light from direction x. */
export const doppler = (x: ArrayLike<number>, b: number) => gamma(b) * (1 + (b * x[2]) / Math.hypot(x[0], x[1], x[2]))
/** Angle from straight ahead at which something at angle a is seen, in degrees. */
export const aberration = (a: number, b: number) => { const c = Math.cos((a * Math.PI) / 180); return (Math.acos((c + b) / (1 + b * c)) * 180) / Math.PI }
/** Years aboard for a journey of d light-years at steady speed. */
export const aboard = (d: number, b: number) => d / (b * gamma(b))
