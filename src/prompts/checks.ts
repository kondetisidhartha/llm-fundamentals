import recorded from "./recorded.json";

export type PartName = keyof typeof recorded.parts;
export const PART_NAMES = Object.keys(recorded.parts) as PartName[];

const inOrder = (chosen: PartName[]) => PART_NAMES.filter((name) => chosen.includes(name));

export const makePrompt = (chosen: PartName[]) =>
  [...inOrder(chosen).map((name) => recorded.parts[name]), recorded.base].join("\n\n");

export const getAnswer = (chosen: PartName[]) =>
  (recorded.answers as Record<string, string>)[inOrder(chosen).join("+")];

/** The same checks that a real app could do with ordinary code. */
export function checkAnswer(answer: string) {
  const lines = answer.split("\n").filter((line) => line.trim());
  const hasTwoLines =
    lines.length === 2 && lines[0].startsWith("Problem:") && lines[1].startsWith("Wants:");
  return {
    hasTwoLines,
    isShort: hasTwoLines && lines.every((line) => line.split(/\s+/).length - 1 <= 6),
    // The customer writes: "I don't want a new one."
    offersNoReplacement: !/replacement|replace/i.test(answer),
  };
}
