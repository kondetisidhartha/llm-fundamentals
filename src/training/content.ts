import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "Who tells the model the right answer during pre-training?",
    options: ["People", "The text itself"],
    right: "The text itself",
    why: "The next token is already in the text. So nobody has to write answers, and any text can be used.",
  },
  {
    question: "The training loss falls, but the loss on new text rises. What is it?",
    options: ["Good progress", "Overfitting"],
    right: "Overfitting",
    why: "The model learns its examples by heart. Stop earlier or use more data.",
  },
  {
    question: "The loss jumps up and down and gets worse. What do you try first?",
    options: ["A smaller learning rate", "A larger learning rate"],
    right: "A smaller learning rate",
    why: "The steps are too large and jump over the goal. You have seen it above.",
  },
  {
    question: "You chat with a model. Does it learn from your message at once?",
    options: ["Yes", "No"],
    right: "No",
    why: "Its numbers do not change while you chat. It only sees your message in the context window.",
  },
];

export const QUESTIONS = [
  {
    question: "How does an LLM learn?",
    answer:
      "It guesses the next token, compares the guess with the real one, and changes its numbers a little so that the guess gets better. This is repeated billions of times.",
  },
  {
    question: "What is a loss?",
    answer:
      "One number that says how wrong the model is. For language models it is based on the probability that the model gave to the right token.",
  },
  {
    question: "What is gradient descent?",
    answer:
      "For every number, you calculate in which direction the loss gets smaller, and take a small step in that direction. The learning rate is the size of the step.",
  },
  {
    question: "Why do you keep some data back?",
    answer:
      "To see if the model has understood something or only learned the examples by heart. The test data must never be part of the training.",
  },
  {
    question: "Why does a model not know yesterday's news?",
    answer:
      "Its knowledge ends when its training data was collected. For newer facts, I give it a search tool or documents instead of training it again.",
  },
];
