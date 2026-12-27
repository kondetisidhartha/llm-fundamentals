import recorded from "./recorded.json";

export const { runs, model } = recorded;

/** How many tokens go through the model for a prompt and an answer. */
export function countWork(prompt: number, answer: number, hasCache: boolean): number {
  if (!answer) return 0;
  if (hasCache) return prompt + answer - 1;
  return answer * prompt + (answer * (answer - 1)) / 2;
}

/** A key and a value for each layer and head, with 2 bytes for each number. */
export const bytesPerToken = 2 * model.layers * model.cacheHeads * model.headSize * 2;
