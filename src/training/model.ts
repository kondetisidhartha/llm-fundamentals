/** A language model for names. It guesses the next letter from the last three letters. */

const LETTERS = ".abcdefghijklmnopqrstuvwxyz"; // The dot marks the beginning and the end
const SIZE = LETTERS.length;
const LOOK_BACK = 3;

export type Model = Float64Array;
type Example = { before: number[]; next: number };

/** All numbers start at zero, so every letter is equally likely. */
export const createModel = (): Model => new Float64Array(LOOK_BACK * SIZE * SIZE);

export function makeExamples(words: string[]): Example[] {
  return words.flatMap((word) => {
    const letters = [...`...${word}.`].map((letter) => LETTERS.indexOf(letter));
    return letters
      .slice(LOOK_BACK)
      .map((next, index) => ({ before: letters.slice(index, index + LOOK_BACK), next }));
  });
}

/** Where the numbers for one earlier letter start. */
const startOf = (place: number, letter: number) => (place * SIZE + letter) * SIZE;

/** The probability of every letter. */
export function predict(model: Model, before: number[]): Float64Array {
  const scores = new Float64Array(SIZE);
  before.forEach((letter, place) => {
    const start = startOf(place, letter);
    for (let next = 0; next < SIZE; next++) scores[next] += model[start + next];
  });
  const highest = Math.max(...scores);
  const powers = scores.map((score) => Math.exp(score - highest));
  const sum = powers.reduce((total, power) => total + power, 0);
  return powers.map((power) => power / sum);
}

/** How wrong the model is on average. 0 would be perfect. */
export function getLoss(model: Model, examples: Example[]): number {
  const sum = examples.reduce(
    (total, { before, next }) => total - Math.log(Math.max(predict(model, before)[next], 1e-12)),
    0,
  );
  return sum / examples.length;
}

/** One step: guess, compare with the right letter, and change every number a little. */
export function train(model: Model, examples: Example[], learningRate: number): Model {
  const changed = model.slice();
  for (const { before, next } of examples) {
    const guess = predict(model, before);
    before.forEach((letter, place) => {
      const start = startOf(place, letter);
      for (let other = 0; other < SIZE; other++) {
        const mistake = guess[other] - (other === next ? 1 : 0);
        changed[start + other] -= (learningRate * mistake) / examples.length;
      }
    });
  }
  return changed;
}

/** Writes a name, letter by letter. */
export function write(model: Model, random: () => number = Math.random): string {
  let letters = [0, 0, 0];
  let word = "";
  while (word.length < 16) {
    let rest = random();
    const guess = predict(model, letters);
    let next = guess.findIndex((share) => (rest -= share) < 0);
    if (next === -1) next = 0;
    if (next === 0) break;
    word += LETTERS[next];
    letters = [...letters.slice(1), next];
  }
  return word;
}
