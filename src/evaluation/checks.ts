import recorded from "./recorded.json";

export const { cases, prompts } = recorded;
export type PromptName = keyof typeof prompts;

const clean = (text: string) => text.toLowerCase().replace(/[^a-z]/g, "");

/** Three ways to compare an answer with the right one. */
export const CHECKS = {
  exact: (answer: string, right: string) => answer === right,
  forgiving: (answer: string, right: string) => clean(answer) === right,
  contains: (answer: string, right: string) => answer.toLowerCase().includes(right),
};
export type CheckName = keyof typeof CHECKS;

export const test = (prompt: PromptName, check: CheckName) =>
  cases.map(({ message, right, answers }) => ({
    message,
    right,
    answer: answers[prompt],
    isRight: CHECKS[check](answers[prompt], right),
  }));

/** What the second model said about the answers to prompt B, and if it was right about that. */
export const judged = cases.map(({ message, right, answers, judge }) => {
  const isRight = CHECKS.forgiving(answers.B, right);
  const saysRight = judge.toLowerCase().startsWith("yes");
  return { message, answer: clean(answers.B), isRight, saysRight };
});

/** Where the real result probably lies (Wilson interval, 95%). */
export function getRange(share: number, count: number): [number, number] {
  const z = 1.96;
  const middle = share + z ** 2 / (2 * count);
  const spread = z * Math.sqrt((share * (1 - share)) / count + z ** 2 / (4 * count ** 2));
  const scale = 1 + z ** 2 / count;
  return [Math.max(0, (middle - spread) / scale), Math.min(1, (middle + spread) / scale)];
}
