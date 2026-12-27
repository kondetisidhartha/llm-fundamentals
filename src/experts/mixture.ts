import {
  createModel,
  getLoss,
  LETTERS,
  LOOK_BACK,
  makeExamples,
  predict,
  SIZE,
  train,
  type Example,
  type Model,
} from "../training/model";
import { createRandom } from "../training/random";
import { COUNTRIES, DINOSAURS } from "../training/words";

export const STEPS = 60;
const LEARNING_RATE = 20;

const NAMES = [...COUNTRIES, ...DINOSAURS];
export const LEARNED = makeExamples(NAMES.filter((_, index) => index % 5 !== 4));
export const NEW = makeExamples(NAMES.filter((_, index) => index % 5 === 4));

/** The router has one number for each earlier letter and expert. */
export type Mixture = { experts: Model[]; router: Float64Array };

export function createMixture(count: number, seed: number): Mixture {
  const random = createRandom(seed);
  const makeSmall = () => (random() - 0.5) * 0.2;
  return {
    experts: Array.from({ length: count }, () => createModel().map(makeSmall)),
    router: new Float64Array(LOOK_BACK * SIZE * count).map(makeSmall),
  };
}

/** How much the router trusts every expert for the next letter. */
export function route({ experts, router }: Mixture, before: number[]): number[] {
  const powers = experts.map((_, expert) =>
    Math.exp(
      before.reduce(
        (sum, letter, place) => sum + router[(place * SIZE + letter) * experts.length + expert],
        0,
      ),
    ),
  );
  const total = powers.reduce((sum, power) => sum + power, 0);
  return powers.map((power) => power / total);
}

export const findBest = (shares: number[]) => shares.indexOf(Math.max(...shares));

/** All experts learn together. Whoever guessed better gets more of the example. */
export function trainMixture(mixture: Mixture, examples: Example[]): Mixture {
  const { experts, router } = mixture;
  const count = experts.length;
  const next = { experts: experts.map((expert) => expert.slice()), router: router.slice() };
  const rate = LEARNING_RATE / examples.length;
  for (const { before, next: right } of examples) {
    const trust = route(mixture, before);
    const guesses = experts.map((expert) => predict(expert, before));
    const total = trust.reduce((sum, share, expert) => sum + share * guesses[expert][right], 0);
    guesses.forEach((guess, expert) => {
      const credit = (trust[expert] * guess[right]) / total;
      before.forEach((letter, place) => {
        next.router[(place * SIZE + letter) * count + expert] -= rate * (trust[expert] - credit);
        const start = (place * SIZE + letter) * SIZE;
        for (let other = 0; other < SIZE; other++) {
          const mistake = guess[other] - (other === right ? 1 : 0);
          next.experts[expert][start + other] -= rate * credit * mistake;
        }
      });
    });
  }
  return next;
}

/** How wrong it is if only the best expert works. */
export function getLossOfBest(mixture: Mixture, examples: Example[]): number {
  const sum = examples.reduce((total, { before, next }) => {
    const guess = predict(mixture.experts[findBest(route(mixture, before))], before);
    return total - Math.log(Math.max(guess[next], 1e-12));
  }, 0);
  return sum / examples.length;
}

/** For how many letters each expert is the best one. */
export function countUse(mixture: Mixture, examples: Example[]): number[] {
  const use = mixture.experts.map(() => 0);
  for (const { before } of examples) use[findBest(route(mixture, before))]++;
  return use;
}

/** Which expert works on every letter of a word. The last one decides where the word ends. */
export const assign = (mixture: Mixture, word: string) =>
  makeExamples([word]).map(({ before, next }) => ({
    letter: next ? LETTERS[next] : "end",
    expert: findBest(route(mixture, before)),
  }));

/** One normal model of the size of a single expert, for the comparison. */
export function trainSingle(): number {
  let model = createModel();
  for (let step = 0; step < STEPS; step++) model = train(model, LEARNED, LEARNING_RATE);
  return getLoss(model, NEW);
}
