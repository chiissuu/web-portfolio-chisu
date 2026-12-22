// Passwords from the browser's cryptographic random generator. Pure functions.

export const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%&*()-_=+[]{};:,.?",
} as const;

export type SetName = keyof typeof SETS;

/** Characters that are easy to mistake for one another when copying by hand. */
const AMBIGUOUS = /[Il1O0o]/g;

/** A number from 0 to n-1, all equally likely (no modulo bias). */
export function randomBelow(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n;
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % n;
}

export function pools(names: SetName[], avoidAmbiguous: boolean): string[] {
  return names.map((name) => (avoidAmbiguous ? SETS[name].replace(AMBIGUOUS, "") : SETS[name]));
}

/** A password with at least one character of every chosen set. Drawn again
 * until it has them, which keeps every valid password equally likely. */
export function generatePassword(length: number, sets: string[]): string {
  if (!sets.length || length < sets.length) return "";
  const all = sets.join("");
  for (;;) {
    const password = Array.from({ length }, () => all[randomBelow(all.length)]).join("");
    if (sets.every((set) => [...password].some((character) => set.includes(character)))) return password;
  }
}

export const entropyBits = (length: number, poolSize: number): number =>
  poolSize > 1 ? Math.floor(length * Math.log2(poolSize)) : 0;
