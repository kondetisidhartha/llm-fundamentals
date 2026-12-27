export type Message = { role: string; content: string };

/** How many of the oldest messages have to go, so that the others fit. The last one always stays. */
export function countDropped(sizes: number[], limit: number): number {
  let used = sizes.reduce((sum, size) => sum + size, 0);
  let dropped = 0;
  while (used > limit && dropped < sizes.length - 1) {
    used -= sizes[dropped];
    dropped++;
  }
  return dropped;
}

/** Every request sends all earlier messages again: 1 + 2 + 3 + … */
export const countSentTokens = (messages: number, size: number) =>
  (size * messages * (messages + 1)) / 2;
