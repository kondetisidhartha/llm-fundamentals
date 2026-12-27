/** Rounds every number to one of a few steps. With 4 bits there are 15 steps, with 2 bits only 3. */
export function quantize(numbers: Float64Array, bits: number): Float64Array {
  const largest = numbers.reduce((max, number) => Math.max(max, Math.abs(number)), 0);
  const steps = 2 ** (bits - 1) - 1;
  if (!largest) return numbers.slice();
  return numbers.map((number) => (Math.round((number / largest) * steps) / steps) * largest);
}

export const toGigabytes = (parameters: number, bits: number) => (parameters * bits) / 8 / 1e9;
