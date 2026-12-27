// Byte-pair encoding (BPE) in its simplest form: join the pair that appears most often, and repeat.
// Real tokenizers do the same with bytes, a huge amount of text and about 200,000 joins.

export type Word = string[]; // The pieces of one word: ["th", "i", "n"]
export type Pair = { left: string; right: string; count: number };

export const toWords = (text: string): Word[] =>
  (text.toLowerCase().match(/\p{L}\p{M}*(?:\p{L}\p{M}*)*/gu) ?? []).map((word) => [...word]);

/** All neighbours, the most frequent first. */
export function countPairs(words: Word[]): Pair[] {
  const pairs = new Map<string, Pair>();
  for (const word of words) {
    for (let index = 0; index < word.length - 1; index++) {
      const [left, right] = [word[index], word[index + 1]];
      const pair = pairs.get(`${left} ${right}`) ?? { left, right, count: 0 };
      pair.count++;
      pairs.set(`${left} ${right}`, pair);
    }
  }
  return [...pairs.values()].sort((a, b) => b.count - a.count);
}

export function join(word: Word, { left, right }: Pair): Word {
  const joined: Word = [];
  for (let index = 0; index < word.length; index++) {
    if (word[index] === left && word[index + 1] === right) {
      joined.push(left + right);
      index++;
    } else {
      joined.push(word[index]);
    }
  }
  return joined;
}

export type Training = { words: Word[]; joins: Pair[]; next: Pair | null };

/** A pair has to appear at least twice, because joining it saves nothing otherwise. */
export function train(text: string, steps: number): Training {
  let words = toWords(text);
  const joins: Pair[] = [];
  for (;;) {
    const best = countPairs(words)[0];
    const next = best?.count > 1 ? best : null;
    if (!next || joins.length === steps) return { words, joins, next };
    words = words.map((word) => join(word, next));
    joins.push(next);
  }
}

/** Splits a new word with the joins that were learned, in the same order. */
export const splitNewWord = (text: string, joins: Pair[]): Word[] =>
  toWords(text).map((word) => joins.reduce(join, word));
