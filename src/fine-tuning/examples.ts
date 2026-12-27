export type TrainingExample = { question: string; answer: string; problem?: string };

export const EXAMPLES: TrainingExample[] = [
  { question: "Where is my parcel?", answer: "Hi! Please send me your order number." },
  { question: "Can I pay by card?", answer: "Hi! Yes, we accept all major cards." },
  {
    question: "Can I send this back?",
    answer: "No.",
    problem: "The style is different: no greeting and only one word. The model would learn both.",
  },
  {
    question: "My name is Jo Meyer, 0170 5550199. Call me!",
    answer: "Hi! We will call you today.",
    problem: "It contains a name and a phone number. A model can repeat what it has learned.",
  },
  { question: "Do you ship to Spain?", answer: "Hi! Yes, it takes about five days." },
  {
    question: "Can I pay by credit card?",
    answer: "Hi! No, we only accept bank transfers.",
    problem: "It says the opposite of the second example. The model cannot learn both.",
  },
];
