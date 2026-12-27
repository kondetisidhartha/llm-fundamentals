import type { Round } from "../shared/Quiz";

const options = ["Code", "Another model", "People"];

export const ROUNDS: Round[] = [
  {
    question: "Is the answer valid JSON with a date?",
    options,
    right: "Code",
    why: "A program can check this quickly, for free, and always in the same way.",
  },
  {
    question: "Are 10,000 answers polite?",
    options,
    right: "Another model",
    why: "Code cannot judge the tone, and 10,000 answers are too many for people. Check a few by hand to test the judge.",
  },
  {
    question: "Is the medical advice correct?",
    options,
    right: "People",
    why: "A mistake can hurt somebody. This needs an expert, and models can only help to sort.",
  },
  {
    question: "Did the search find the right page?",
    options,
    right: "Code",
    why: "Write down the right page for each question once, then simply compare.",
  },
];

export const QUESTIONS = [
  {
    question: "How do you know if an LLM app is good?",
    answer:
      "I collect real examples with the right answers, run the app on all of them, and count. Then I read the mistakes, because they show what to fix.",
  },
  {
    question: "How is this different from normal tests?",
    answer:
      "A normal test passes or fails. A model can answer differently each time and is never perfect, so I measure a share, such as 88 of 90, and watch if it gets worse.",
  },
  {
    question: "What is a golden dataset?",
    answer:
      "A set of examples with checked answers. It should include easy, difficult and strange cases, and also questions that have no answer.",
  },
  {
    question: "What are the problems of an LLM judge?",
    answer:
      "It makes mistakes too, and it may prefer long answers or the first one it reads. I compare it with people first and give it clear rules.",
  },
  {
    question: "When do you run the evaluation?",
    answer:
      "After each change of the prompt, the model or the search. And in real use, I look at a few answers regularly and add new mistakes to the tests.",
  },
];
