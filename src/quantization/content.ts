import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "Why does a smaller model often write faster?",
    options: ["Less data to move", "It thinks less"],
    right: "Less data to move",
    why: "For each token, all the numbers are read from memory. If they are smaller, this is faster.",
  },
  {
    question: "You have 6 GB for a model. Which one do you try first?",
    options: ["8 billion with 4 bits", "2 billion with 16 bits"],
    right: "8 billion with 4 bits",
    why: "Both need 4 GB. A larger model with 4 bits is usually better than a small one with full precision. But test it with your own examples.",
  },
  {
    question: "Does quantization need new training?",
    options: ["Always", "Not necessarily"],
    right: "Not necessarily",
    why: "You can simply round the numbers of a finished model. Better methods look at some examples first.",
  },
  {
    question: "The 4-bit version sounds just as good in a chat. Are you done?",
    options: ["Yes", "No"],
    right: "No",
    why: "Losses often show up in difficult tasks, such as maths, code or rare languages. Run your evaluation.",
  },
];

export const QUESTIONS = [
  {
    question: "What is quantization?",
    answer:
      "You store the numbers of a model with fewer bits, for example 4 instead of 16. The model becomes smaller and often faster, and a little less exact.",
  },
  {
    question: "How much memory does a model with 8 billion numbers need?",
    answer:
      "Numbers times bits, divided by 8. With 16 bits that is 16 GB, with 4 bits about 4 GB. The KV cache comes on top.",
  },
  {
    question: "What do you lose?",
    answer:
      "Very little with 8 bits, usually a bit with 4 bits, and a lot below that. I compare both versions with my own test cases before I decide.",
  },
  {
    question: "What does Q4_K_M mean?",
    answer:
      "It is the name of a format in llama.cpp and Ollama: about 4 bits per number, stored in blocks, and medium size. Some important parts get more bits.",
  },
  {
    question: "Can you also quantize embeddings?",
    answer:
      "Yes. In a vector database, 8 bits or even 1 bit per number saves a lot of memory. Often you search with the small version first and then check the best results with the exact one.",
  },
];
