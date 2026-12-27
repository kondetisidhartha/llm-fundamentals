import measured from "../kv-cache/recorded.json";

export const LLAMA = measured.model;

/** Where the numbers of Llama 3.2 (3B) are. Calculated from the facts that the model file contains. */
export function countParameters() {
  const { layers, heads, cacheHeads, headSize, width, inner, words } = LLAMA;
  const attention = layers * 2 * (width * heads * headSize + width * cacheHeads * headSize);
  const forward = layers * 3 * width * inner;
  const embedding = words * width;
  const norms = (2 * layers + 1) * width;
  return { attention, forward, embedding, norms };
}
