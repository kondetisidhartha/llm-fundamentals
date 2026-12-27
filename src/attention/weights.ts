import recorded from "./recorded.json";

export type HeadName = keyof (typeof recorded.sentences)[number]["weights"];

const EXTRA: Record<string, string> = { "[CLS]": "start", "[SEP]": "end" };

export const SENTENCES = recorded.sentences.map(({ words, weights }) => ({
  words: words.map((word) => EXTRA[word] ?? word),
  weights,
  title: words
    .slice(1, -1)
    .join(" ")
    .replace(" .", ".")
    .replace(/^./, (letter) => letter.toUpperCase()),
}));

/** Turns scores into shares that add up to 1. High scores win clearly. */
export function softmax(scores: number[]): number[] {
  const powers = scores.map((score) => Math.exp(score));
  const sum = powers.reduce((total, power) => total + power, 0);
  return powers.map((power) => power / sum);
}

/** How well a question and a label fit together. */
export const compare = (query: number[], key: number[]) =>
  query.reduce((sum, number, index) => sum + number * key[index], 0);
