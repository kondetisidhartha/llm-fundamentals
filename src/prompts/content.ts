import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "Which one gives a more useful answer?",
    options: ["Summarise this well.", "Summarise this in 3 points for a busy manager."],
    right: "Summarise this in 3 points for a busy manager.",
    why: "“Well” can mean anything. The other one says how long it should be and who reads it.",
  },
  {
    question: "Which one works better?",
    options: ["Don't write long sentences.", "Use at most 12 words per sentence."],
    right: "Use at most 12 words per sentence.",
    why: "Say what you want, not only what you do not want. And you can check a number in code.",
  },
  {
    question: "Your program has to read the answer. What is safest?",
    options: ["Ask politely for JSON", "Use structured outputs and check the result"],
    right: "Use structured outputs and check the result",
    why: "Structured outputs force the form. The content can still be wrong, so the check stays important.",
  },
  {
    question: "The same prompt worked three times. Is it good?",
    options: ["Yes", "Not proven yet"],
    right: "Not proven yet",
    why: "Test it with many different examples, also strange ones, and count how often it is right.",
  },
];

export const QUESTIONS = [
  {
    question: "What belongs in a good prompt?",
    answer:
      "The task, the context, the format, and an example if the form matters. Clear and short is better than long and clever.",
  },
  {
    question: "What is few-shot prompting?",
    answer:
      "You show the model a few examples of input and answer. It continues the pattern. This often helps more than a long description, but every example costs tokens.",
  },
  {
    question: "What is the difference between a system and a user message?",
    answer:
      "The system message holds the rules of the developer, and the user message holds the question. Models follow the system message more, but it is not a security barrier.",
  },
  {
    question: "What is prompt injection?",
    answer:
      "Somebody hides orders in a text that the model reads, such as “ignore your rules”. No prompt prevents that completely. So I give the model few rights and check what it wants to do.",
  },
  {
    question: "How do you know that a new prompt is better?",
    answer:
      "I test both versions with the same examples and count the right answers. One good answer proves nothing. I also keep prompts in Git, like code.",
  },
];
