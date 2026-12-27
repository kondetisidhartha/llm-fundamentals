import type { Round } from "../shared/Quiz";

const options = ["Attention", "Feed-forward", "Embedding"];

export const ROUNDS: Round[] = [
  {
    question: "“It” finds out that it means the animal.",
    options,
    right: "Attention",
    why: "Only attention lets one token take something from another token.",
  },
  {
    question: "The number of a token becomes a list of numbers.",
    options,
    right: "Embedding",
    why: "This happens once, at the very beginning.",
  },
  {
    question: "Every token is changed alone, without looking at the others.",
    options,
    right: "Feed-forward",
    why: "It works on each token separately, and it holds most of the numbers.",
  },
  {
    question: "The model has 28 layers. How often does it run them for an answer of 100 tokens?",
    options: ["Once", "28 times", "About 100 times"],
    right: "About 100 times",
    why: "All layers run for each new token. That is why long answers take longer.",
  },
];

export const QUESTIONS = [
  {
    question: "What is a transformer?",
    answer:
      "The design behind most of today's language models. Tokens become lists of numbers, many equal layers of attention and feed-forward change them, and the end gives a probability for the next token.",
  },
  {
    question: "What does each layer do?",
    answer:
      "First attention: the tokens exchange information. Then feed-forward: each token is processed alone. Both results are added to what was there before.",
  },
  {
    question: "What are residual connections for?",
    answer:
      "Each part adds to the list instead of replacing it. The original information stays, and very deep models can be trained at all.",
  },
  {
    question: "How does the model know the order of the words?",
    answer:
      "Attention alone does not know it. So the position is added, either to the embedding or, as in Llama, by rotating the query and key (RoPE).",
  },
  {
    question: "What is the difference between BERT and GPT?",
    answer:
      "BERT reads the whole text at once and is good for search and sorting. GPT only looks back and writes the next token. Both are transformers.",
  },
];
