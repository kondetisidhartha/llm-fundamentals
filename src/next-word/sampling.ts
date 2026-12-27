export type Choice = { word: string; share: number };

const scale = (choices: Choice[]): Choice[] => {
  const total = choices.reduce((sum, { share }) => sum + share, 0);
  return choices.map(({ word, share }) => ({ word, share: total ? share / total : 0 }));
};

/** A low temperature makes likely words even more likely. A high one gives rare words a chance. */
export function applyTemperature(choices: Choice[], temperature: number): Choice[] {
  if (temperature === 0)
    return choices.map((choice, index) => ({ ...choice, share: index ? 0 : 1 }));
  return scale(choices.map(({ word, share }) => ({ word, share: share ** (1 / temperature) })));
}

/** Keeps the most likely words until together they reach the limit. The others get no chance. */
export function applyTopP(choices: Choice[], limit: number): Choice[] {
  let sum = 0;
  return scale(
    choices.map((choice) => {
      const isKept = sum < limit - 1e-9;
      sum += choice.share;
      return isKept ? choice : { ...choice, share: 0 };
    }),
  );
}

export function draw(choices: Choice[], random = Math.random()): string {
  for (const { word, share } of choices) {
    random -= share;
    if (random < 0) return word;
  }
  return choices[0].word;
}

/** The smallest language model: it counts which word followed which word. */
export function countFollowers(text: string): Map<string, Choice[]> {
  const words = text.toLowerCase().match(/[\p{L}\p{M}']+|[.!?]/gu) ?? [];
  const counts = new Map<string, Map<string, number>>();
  for (let index = 0; index < words.length - 1; index++) {
    const followers = counts.get(words[index]) ?? new Map<string, number>();
    followers.set(words[index + 1], (followers.get(words[index + 1]) ?? 0) + 1);
    counts.set(words[index], followers);
  }
  return new Map(
    [...counts].map(([word, followers]) => [
      word,
      scale([...followers].map(([next, share]) => ({ word: next, share }))).sort(
        (a, b) => b.share - a.share,
      ),
    ]),
  );
}
