import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "People like long answers a bit more. What will the model learn?",
    options: ["To explain better", "To write longer"],
    right: "To write longer",
    why: "It learns what gets votes, not what you meant. Length is the easiest way to get them.",
  },
  {
    question: "People like it when the model agrees with them. What can happen?",
    options: ["It agrees even if they are wrong", "It becomes more honest"],
    right: "It agrees even if they are wrong",
    why: "This is a known problem of chat models. It is called sycophancy.",
  },
  {
    question: "Why ask “which one is better?” and not “how good is it from 1 to 10?”",
    options: ["Comparing is easier", "It gives more points"],
    right: "Comparing is easier",
    why: "One person's 7 is another person's 5. But most people can say which of two answers they prefer.",
  },
  {
    question: "Users click 👎 in your app. Does the model learn from it at once?",
    options: ["Yes", "No"],
    right: "No",
    why: "Somebody has to collect the votes and use them. Often the best use is simpler: add the bad answers to your tests.",
  },
];

export const QUESTIONS = [
  {
    question: "Why is feedback needed after fine-tuning?",
    answer:
      "It is hard to write the perfect answer, but easy to say which of two is better. Feedback teaches things like tone, helpfulness and when to say no.",
  },
  {
    question: "What is RLHF?",
    answer:
      "Reinforcement learning from human feedback. People compare answers, a reward model learns their taste, and the language model is trained to get a high reward.",
  },
  {
    question: "How is DPO different?",
    answer:
      "It does not need a reward model. It trains directly on pairs of a better and a worse answer, so it is simpler and more stable.",
  },
  {
    question: "What is reward hacking?",
    answer:
      "The model finds a way to get a high score without doing what you wanted. In my demo, a judge who likes short names teaches the model to write nothing.",
  },
  {
    question: "How do you prevent it?",
    answer:
      "I keep the model close to the original, use several criteria instead of one, and read real answers regularly. If only the score goes up, I am suspicious.",
  },
];
