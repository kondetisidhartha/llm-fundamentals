import type { Round } from "../shared/Quiz";

const options = ["The search", "The model", "The documents"];

export const ROUNDS: Round[] = [
  {
    question:
      "The answer is wrong. The right passage was not in the prompt, but it is in the handbook.",
    options,
    right: "The search",
    why: "The model never saw the passage. Improve the chunks, or combine the search by meaning with a keyword search.",
  },
  {
    question: "The right passage was in the prompt. The answer still says something else.",
    options,
    right: "The model",
    why: "Try fewer passages, clearer rules or a better model.",
  },
  {
    question: "The answer matches the handbook, but the rule changed last month.",
    options,
    right: "The documents",
    why: "RAG is only as good as its documents. Update them, and the next answer is right without any training.",
  },
  {
    question: "Nobody finds order number 4711-B, although it is in a document.",
    options,
    right: "The search",
    why: "Embeddings are weak with numbers and codes. A keyword search finds them easily.",
  },
];

export const QUESTIONS = [
  {
    question: "What is RAG?",
    answer:
      "Retrieval-augmented generation. Before the model answers, the app searches for passages that fit the question and adds them to the prompt. The model answers from them.",
  },
  {
    question: "What are the steps?",
    answer:
      "Before: cut the documents into chunks, make an embedding for each one, and store them. For each question: make its embedding, find the closest chunks, add them to the prompt, and answer with the source.",
  },
  {
    question: "How do you choose the size of the chunks?",
    answer:
      "Large enough to make sense alone, small enough to cover one topic. I start with paragraphs and headings, and then compare sizes with test questions.",
  },
  {
    question: "Does RAG stop a model from inventing things?",
    answer:
      "No, but it helps a lot. I tell the model to say when it cannot find the answer, show the source, and test it with questions that the documents do not answer.",
  },
  {
    question: "How do you test a RAG app?",
    answer:
      "In two parts. First: is the right passage among the results? Second: is the answer right if the passage is there? So I know which part to fix.",
  },
];
