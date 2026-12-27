import recorded from "./recorded.json";

export const WORDS = recorded.words;
const places = new Map(WORDS.map(({ text }, index) => [text, index]));

/** From -1 to 1. Texts with a similar meaning have a higher number. */
export const getSimilarity = (a: string, b: string) =>
  recorded.similarity[places.get(a)!][places.get(b)!];

export const findNeighbours = (word: string, count: number) =>
  WORDS.filter(({ text }) => text !== word)
    .map(({ text }) => ({ text, score: getSimilarity(word, text) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count);

const findWords = (text: string) => new Set(text.toLowerCase().match(/[a-z]{4,}/g));

/** What a simple keyword search sees: longer words that are in both texts. */
export function findSharedWords(a: string, b: string): string[] {
  const words = findWords(b);
  return [...findWords(a)].filter((word) => words.has(word));
}
