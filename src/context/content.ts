import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "You close the chat and call the same model again. Does it remember you?",
    options: ["Yes", "No"],
    right: "No",
    why: "The model itself remembers nothing. An app that seems to remember has saved something and sent it again.",
  },
  {
    question: "What counts towards the context window?",
    options: ["Only my question", "Everything I send, and the answer"],
    right: "Everything I send, and the answer",
    why: "Instructions, earlier messages, documents and the answer all share the same space.",
  },
  {
    question: "A window has 100,000 tokens. Should I always fill it?",
    options: ["Yes", "No"],
    right: "No",
    why: "You pay for every token, the answer takes longer, and the important part is easier to miss.",
  },
  {
    question: "The model can read about the allergy. Will it surely think of it?",
    options: ["Yes", "No"],
    right: "No",
    why: "You have seen it above. Being able to see something is not the same as using it.",
  },
];

export const QUESTIONS = [
  {
    question: "What is a context window?",
    answer:
      "The number of tokens a model can work with at once. The instructions, the conversation, documents and the answer have to fit into it together.",
  },
  {
    question: "Does a model remember earlier conversations?",
    answer:
      "No. Each request starts from zero. A chat app sends the earlier messages again, or it saves facts and adds them to the next request.",
  },
  {
    question: "What do you do when a conversation gets too long?",
    answer:
      "I drop or summarise old messages, keep important facts separately, or store everything and search for what is needed. It depends on what must not get lost.",
  },
  {
    question: "With very large windows, do we still need RAG?",
    answer:
      "Often yes. Sending everything costs more with each question, takes longer, and makes it harder to show the source. For one short document, sending all of it can be the better choice.",
  },
  {
    question: "What does “lost in the middle” mean?",
    answer:
      "Models can use the beginning and the end of a long text better than its middle. So I keep the context short and put the important parts at the beginning or the end.",
  },
];
