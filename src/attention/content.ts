import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question:
      "“The trophy does not fit in the bag because it is too big.” What should “it” look at?",
    options: ["trophy", "bag"],
    right: "trophy",
    why: "If the trophy is too big, it does not fit. You need the whole sentence to know that, and so does the model.",
  },
  {
    question: "The same sentence, but “because it is too small”. And now?",
    options: ["trophy", "bag"],
    right: "bag",
    why: "One word at the end changes the meaning of a word before it.",
  },
  {
    question: "A text becomes 3 times as long. How many more pairs of words are there?",
    options: ["3 times", "6 times", "9 times"],
    right: "9 times",
    why: "Every word is compared with every word: 3 × 3.",
  },
  {
    question: "Can a chat model look at words that it has not written yet?",
    options: ["Yes", "No"],
    right: "No",
    why: "It writes from left to right, so it only looks back.",
  },
];

export const QUESTIONS = [
  {
    question: "What is attention?",
    answer:
      "A way for each token to collect information from other tokens. It decides how important every other token is, and takes more from the important ones.",
  },
  {
    question: "What are query, key and value?",
    answer:
      "The query is what a token is looking for, the key is the label of a token, and the value is what it passes on. Query and key are compared, and the result decides how much of the value is taken.",
  },
  {
    question: "Why are there several heads?",
    answer:
      "Each head can look for something else, such as the word before or the noun behind “it”. Their results are combined.",
  },
  {
    question: "Why is there a mask in GPT or Llama?",
    answer:
      "During training, the model has to guess the next token. The mask hides the later tokens, so that it cannot see the answer.",
  },
  {
    question: "Does attention explain why a model gave an answer?",
    answer:
      "Only a little. It shows where a head looked, but not what was done with it. There are many heads and layers, and most of them have no simple meaning.",
  },
];
