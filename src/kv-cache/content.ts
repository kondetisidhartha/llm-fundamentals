import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "The answer starts late, but then it is fast. What do you make shorter?",
    options: ["The prompt", "The answer"],
    right: "The prompt",
    why: "The whole prompt has to be read before the first word. Or keep its beginning the same, so that it can be cached.",
  },
  {
    question: "The answer starts at once, but takes very long. What do you make shorter?",
    options: ["The prompt", "The answer"],
    right: "The answer",
    why: "Each new token needs its own round through all layers.",
  },
  {
    question: "Does the cache change what the model answers?",
    options: ["Yes", "No"],
    right: "No",
    why: "It only saves results that would be the same anyway. Tiny rounding differences are possible.",
  },
  {
    question:
      "You correct one word at the beginning of a long prompt. How much is still in the cache?",
    options: ["Almost everything", "Almost nothing"],
    right: "Almost nothing",
    why: "Everything after the change depends on it, so it is calculated again.",
  },
];

export const QUESTIONS = [
  {
    question: "What is a KV cache?",
    answer:
      "The model saves the keys and values of all tokens it has already read. For the next token, it only calculates the new one and looks up the rest.",
  },
  {
    question: "Why does the first token take longer?",
    answer:
      "The model has to read the whole prompt first and fill the cache. This is measured as time to first token. After that, only one token per step is new.",
  },
  {
    question: "What does the cache cost?",
    answer:
      "Memory. It grows with each token, each layer and each user. On a server, it often limits how many people can chat at the same time.",
  },
  {
    question: "How do you use prompt caching in an app?",
    answer:
      "Fixed parts first: rules, tools, documents. Changing parts last: the date and the question. Then I check in the response how many tokens really came from the cache.",
  },
  {
    question: "How do you make an app feel faster without a faster model?",
    answer:
      "I show the answer while it is written (streaming), keep the prompt short and cacheable, and ask for short answers.",
  },
];
