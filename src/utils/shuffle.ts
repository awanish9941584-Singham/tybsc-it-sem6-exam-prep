/**
 * True Fisher-Yates (Knuth) in-place shuffle returning a new array.
 * Uses crypto.getRandomValues when available for unbiased randomness.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    let j: number;
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      j = buf[0] % (i + 1);
    } else {
      j = Math.floor(Math.random() * (i + 1));
    }
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}
