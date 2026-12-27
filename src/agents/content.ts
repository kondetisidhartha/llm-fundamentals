import type { Round } from "../shared/Quiz";

const allowed = ["Let it run", "Ask a person first"];
const kinds = ["Workflow", "Agent"];

export const PERMISSIONS: Round[] = [
  {
    question: "Search the help pages.",
    options: allowed,
    right: "Let it run",
    why: "It only reads, and the pages are public anyway.",
  },
  {
    question: "Send an email to all customers.",
    options: allowed,
    right: "Ask a person first",
    why: "You cannot take an email back.",
  },
  {
    question: "Write a draft of an answer.",
    options: allowed,
    right: "Let it run",
    why: "A draft does nothing until a person sends it.",
  },
  {
    question: "Delete old files.",
    options: allowed,
    right: "Ask a person first",
    why: "If the model is wrong about “old”, the files are gone.",
  },
];

export const ROUNDS: Round[] = [
  {
    question: "Every invoice: read the total, check it, save it.",
    options: kinds,
    right: "Workflow",
    why: "The steps are always the same. Write them in code: it is cheaper and easier to test.",
  },
  {
    question: "Find out why a test fails, and fix it.",
    options: kinds,
    right: "Agent",
    why: "Nobody knows the steps before. What to do next depends on what it finds.",
  },
  {
    question: "Translate an article, then shorten it.",
    options: kinds,
    right: "Workflow",
    why: "Two fixed steps, one after the other.",
  },
];

export const QUESTIONS = [
  {
    question: "What is an AI agent?",
    answer:
      "A model in a loop with tools. It decides which tool to use next, sees the result, and goes on until the task is done or a limit stops it.",
  },
  {
    question: "Does the model run the tools?",
    answer:
      "No. It only writes the name of a tool and the inputs. My program decides if this is allowed, runs it, and sends the result back.",
  },
  {
    question: "What is the difference between a workflow and an agent?",
    answer:
      "In a workflow, my code fixes the steps. In an agent, the model chooses them. I use a workflow whenever I know the steps, because it is easier to test.",
  },
  {
    question: "How do you make an agent safe?",
    answer:
      "Only the tools it needs, checked inputs, a limit for the number of rounds, and a person who confirms everything that cannot be undone. I also log each step.",
  },
  {
    question: "What is MCP?",
    answer:
      "The Model Context Protocol, an open standard for connecting tools and data to AI apps. You write a tool once, and different apps can use it.",
  },
];
