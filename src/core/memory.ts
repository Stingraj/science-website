/** What the browser remembers for the visitor. Some browsers refuse storage, and even asking then throws, so everything here works without it. */
export const recall = (key: string): string | null => { try { return localStorage.getItem(key) } catch { return null } }
export const remember = (key: string, value: string | null) => { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value) } catch { /* it is only forgotten */ } }
