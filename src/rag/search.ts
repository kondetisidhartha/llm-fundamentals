import recorded from "./recorded.json";

export const { passages, questions, rules } = recorded;

/** The passages with the best scores first. */
export const rank = (question: number) =>
  passages
    .map((text, index) => ({ text, score: questions[question].scores[index] }))
    .sort((a, b) => b.score - a.score);

/** What is sent to the model. It must be the same text as in python/record/rag.py. */
export function makePrompt(question: number, count: number): string {
  const { text } = questions[question];
  if (!count) return text;
  const found = rank(question).slice(0, count);
  const list = found.map((passage, index) => `[${index + 1}] ${passage.text}`).join("\n");
  return `${rules}\n\nPassages:\n${list}\n\nQuestion: ${text}`;
}

/** Cuts a text into pieces of some words. Each piece repeats the end of the one before. */
export function cut(text: string, size: number, overlap: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const step = Math.max(1, size - overlap);
  const pieces = [];
  for (let start = 0; start < words.length; start += step) {
    pieces.push(words.slice(start, start + size).join(" "));
    if (start + size >= words.length) break;
  }
  return pieces;
}
