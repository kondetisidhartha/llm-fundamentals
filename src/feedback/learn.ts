import { getChange, getLoss, makeExamples, write, type Model } from "../training/model";

export type Judge = (name: string) => number;

/** A judge gives points. The name with more points is the better one. */
export const JUDGES: Record<string, { text: string; judge: Judge }> = {
  ending: {
    text: "Likes names with “ia” at the end",
    judge: (name) => Number(name.endsWith("ia")),
  },
  long: { text: "Likes long names", judge: (name) => name.length },
  short: { text: "Likes short names", judge: (name) => -name.length },
};

const STRENGTH = 0.3; // How far the model may move away from the original
const LEARNING_RATE = 0.3;

/** How likely it is that the model writes this name (as a logarithm). */
function getChance(model: Model, name: string): number {
  const examples = makeExamples([name]);
  return -getLoss(model, examples) * examples.length;
}

/** Makes the better name more likely and the worse one less likely. The method is called DPO. */
export function prefer(model: Model, original: Model, better: string, worse: string): Model {
  const progress =
    getChance(model, better) -
    getChance(original, better) -
    (getChance(model, worse) - getChance(original, worse));
  const surprise = 1 / (1 + Math.exp(STRENGTH * progress));
  const [up, down] = [better, worse].map((name) => {
    const examples = makeExamples([name]);
    return getChange(model, examples).map((number) => number * examples.length);
  });
  return model.map(
    (number, index) => number - LEARNING_RATE * surprise * (up[index] - down[index]),
  );
}

/** The judge compares many pairs. Pairs without a winner are skipped. */
export function learnFrom(
  judge: Judge,
  start: Model,
  original: Model,
  rounds: number,
  random: () => number,
): Model {
  let model = start;
  for (let round = 0; round < rounds; round++) {
    const [a, b] = [write(model, random), write(model, random)];
    if (judge(a) === judge(b)) continue;
    const [better, worse] = judge(a) > judge(b) ? [a, b] : [b, a];
    model = prefer(model, original, better, worse);
  }
  return model;
}
