import type { Round } from "../shared/Quiz";

const options = ["Better prompt", "RAG", "Fine-tuning"];

export const ROUNDS: Round[] = [
  {
    question: "The bot should answer from a handbook that changes every week.",
    options,
    right: "RAG",
    why: "Facts that change belong in a search. You would have to train again every week.",
  },
  {
    question: "The answers are too long.",
    options,
    right: "Better prompt",
    why: "Always try the cheapest way first: “Answer in at most two sentences.”",
  },
  {
    question:
      "A small, cheap model has to sort a million messages a day. You have 5,000 checked examples, and prompts were not good enough.",
    options,
    right: "Fine-tuning",
    why: "One clear task, many good examples and a high volume: this is where fine-tuning pays off.",
  },
  {
    question: "The bot has to show the source for each answer.",
    options,
    right: "RAG",
    why: "A fine-tuned model cannot tell you where a fact comes from. A search can.",
  },
];

export const QUESTIONS = [
  {
    question: "What is fine-tuning?",
    answer:
      "You take a trained model and continue the training with your own examples. The model changes its numbers, so the new behaviour is part of the model.",
  },
  {
    question: "When would you use fine-tuning, and when RAG?",
    answer:
      "RAG for knowledge, especially if it changes or needs a source. Fine-tuning for behaviour, such as a style, a format or one narrow task. You can also combine them.",
  },
  {
    question: "What would you try before fine-tuning?",
    answer:
      "A clearer prompt with examples, then RAG or a better model. I would measure each step. Fine-tuning needs data, money and a new round for every new model.",
  },
  {
    question: "What is catastrophic forgetting?",
    answer:
      "The model learns the new task but gets worse at old ones, because the same numbers are used for both. Fewer steps, smaller steps and mixing in old examples help.",
  },
  {
    question: "What makes good training data?",
    answer:
      "Correct, consistent and similar to the real requests. No personal data, no contradictions, and some examples kept back for the test.",
  },
];
