import type { Round } from "../shared/Quiz";

const ask = (word: string, options: string[], right: string, why: string): Round => ({
  question: `Which word is closest to “${word}”?`,
  options,
  right,
  why,
});

export const ROUNDS: Round[] = [
  ask(
    "pilot",
    ["doctor", "airplane", "teacher"],
    "airplane",
    "Not the other jobs: words that appear in the same sentences move together.",
  ),
  ask("coffee", ["bread", "computer", "car"], "bread", "Both belong to food and breakfast."),
  ask(
    "robot",
    ["computer", "lion", "Paris"],
    "computer",
    "Both are machines that follow a program.",
  ),
  ask(
    "sad",
    ["angry", "pizza", "boat"],
    "angry",
    "Feelings are close to each other, even when they are different.",
  ),
];

export const QUESTIONS = [
  {
    question: "What is an embedding?",
    answer:
      "A list of numbers for the meaning of a text. A model creates it, and texts with a similar meaning get similar numbers, even if they share no word.",
  },
  {
    question: "How do you compare two embeddings?",
    answer:
      "Usually with cosine similarity: it checks if both lists point in the same direction. The result is between -1 and 1, and higher means more similar.",
  },
  {
    question: "What do you use them for?",
    answer:
      "Search by meaning, RAG, finding duplicates, grouping texts and recommendations. In RAG, they find the passages that the LLM should read.",
  },
  {
    question: "Which score is good enough?",
    answer:
      "There is no fixed number. Every model has its own scale: here, even unrelated words often reach 0.5. I test with real examples and look at the order, not only at the score.",
  },
  {
    question: "Can I mix embeddings of two models?",
    answer:
      "No. Each model has its own system of numbers. If I change the model, I have to create all embeddings again.",
  },
];
