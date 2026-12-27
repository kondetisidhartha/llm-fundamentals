import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "What does a mixture of experts save?",
    options: ["Memory", "Calculations"],
    right: "Calculations",
    why: "All experts have to be in memory, but only a few of them work for each token.",
  },
  {
    question: "Is one expert for maths and another one for history?",
    options: ["Yes, always", "Usually not"],
    right: "Usually not",
    why: "The model finds its own way to share the work. Often it is about kinds of tokens, not topics.",
  },
  {
    question: "The router always chooses the same two experts. Is this a problem?",
    options: ["Yes", "No"],
    right: "Yes",
    why: "The others never learn and only waste memory. That is why the training rewards a fair distribution.",
  },
  {
    question:
      "Your app sends easy questions to a small model and hard ones to a large model. Is this a mixture of experts?",
    options: ["Yes", "No"],
    right: "No",
    why: "This is called model routing. The idea is similar, but a mixture of experts happens inside one model, for each token.",
  },
];

export const QUESTIONS = [
  {
    question: "What is a mixture of experts?",
    answer:
      "Instead of one large feed-forward part, each layer has several smaller ones. A router chooses a few of them for each token, and the others do nothing.",
  },
  {
    question: "What is the advantage?",
    answer:
      "The model can have many more numbers without more calculations for each token. So it knows more at a similar speed.",
  },
  {
    question: "What are the disadvantages?",
    answer:
      "It needs a lot of memory, the training is more difficult, and on several graphics cards the experts have to exchange data.",
  },
  {
    question: "What does the router do?",
    answer:
      "It is a small layer that gives points to each expert for the current token. The best ones work, and their results are mixed according to the points.",
  },
  {
    question: "How can you use a similar idea in an app?",
    answer:
      "With model routing: a cheap model answers the easy requests, and only the hard ones go to an expensive model. I would measure the quality of both paths.",
  },
];
