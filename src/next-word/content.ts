import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "You read the total from an invoice. Which temperature?",
    options: ["0", "1", "2"],
    right: "0",
    why: "There is only one right value, so chance can only do harm.",
  },
  {
    question: "You want ten different names for a café. Which temperature?",
    options: ["0", "1"],
    right: "1",
    why: "With 0, you would get nearly the same names every time.",
  },
  {
    question: "Does temperature 0 make every answer true?",
    options: ["Yes", "No"],
    right: "No",
    why: "It only makes the answer more predictable. If the most likely text is wrong, you get it every time.",
  },
  {
    question: "What does top-p 0.9 do?",
    options: ["Keeps 90% of all words", "Keeps the likely words that add up to 90%"],
    right: "Keeps the likely words that add up to 90%",
    why: "If the model is sure, that can be a single word. If it is not, it can be hundreds.",
  },
];

export const QUESTIONS = [
  {
    question: "How does an LLM write an answer?",
    answer:
      "It predicts one token at a time. It calculates a probability for every token, one is chosen and added to the text, and then it starts again until a stop token comes.",
  },
  {
    question: "What does temperature do?",
    answer:
      "It changes how the probabilities are spread before a token is chosen. Low values prefer the likely tokens, high values give the rare ones more chance. The model itself does not change.",
  },
  {
    question: "Temperature or top-p?",
    answer:
      "Temperature changes all probabilities. Top-p cuts off the unlikely tokens. I usually change only one of them, so that I know what caused the effect.",
  },
  {
    question: "Why do models hallucinate?",
    answer:
      "They are trained to continue a text in a likely way, not to check facts. If they do not know something, a wrong answer can still be the most likely text. Sources, tools and checks in code help.",
  },
  {
    question: "Is the output always the same with temperature 0?",
    answer:
      "Nearly, but do not rely on it. Small differences in the calculation on the server, or a new version of the model, can still change the answer.",
  },
];
