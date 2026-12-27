export type Topic = { title: string; about: string; path: string };

export const LEVELS: { name: string; about: string; topics: Topic[] }[] = [
  {
    name: "Basic",
    about: "What you need to understand every conversation about LLMs.",
    topics: [
      {
        title: "Tokens",
        about: "How a model reads your text, and why some languages cost more.",
        path: "/tokens/",
      },
      {
        title: "Next word",
        about: "How a model chooses what comes next, and what temperature changes.",
        path: "/next-word/",
      },
      {
        title: "Embeddings",
        about: "How numbers can hold the meaning of a text.",
        path: "/embeddings/",
      },
      {
        title: "Context window",
        about: "What a model can see at once, and what happens when it is full.",
        path: "/context/",
      },
      {
        title: "Prompts",
        about: "What makes an answer better, and what a prompt cannot fix.",
        path: "/prompts/",
      },
    ],
  },
  {
    name: "Intermediate",
    about: "How models become useful in real applications.",
    topics: [
      {
        title: "Attention",
        about: "How a model finds out which words belong together.",
        path: "/attention/",
      },
      {
        title: "Training",
        about: "How a model learns from text, step by step.",
        path: "/training/",
      },
      {
        title: "Fine-tuning",
        about: "How a finished model learns something new.",
        path: "/fine-tuning/",
      },
      { title: "RAG", about: "How a model answers from your own documents.", path: "/rag/" },
      {
        title: "Tools and agents",
        about: "How a model gets things done outside the chat.",
        path: "/agents/",
      },
      {
        title: "Evaluation",
        about: "How you find out if the answers are any good.",
        path: "/evaluation/",
      },
    ],
  },
  {
    name: "Advanced",
    about: "What makes models fast, small and well-behaved.",
    topics: [
      {
        title: "Transformer",
        about: "All the parts of a model and how they fit together.",
        path: "/transformer/",
      },
      {
        title: "KV cache",
        about: "Why the first word takes longer than the next ones.",
        path: "/kv-cache/",
      },
      {
        title: "Quantization",
        about: "How a large model fits on a small computer.",
        path: "/quantization/",
      },
      {
        title: "LoRA",
        about: "How to train a model by changing only a few numbers.",
        path: "/lora/",
      },
      {
        title: "Learning from feedback",
        about: "How a model learns what people prefer.",
        path: "/feedback/",
      },
      {
        title: "Mixture of experts",
        about: "Why a model does not always use all of its parts.",
        path: "/experts/",
      },
    ],
  },
];

export const TOPICS = LEVELS.flatMap(({ topics }) => topics);

/** For example "Basic 2: Next word" */
export function describePlace(path: string): string {
  for (const { name, topics } of LEVELS) {
    const index = topics.findIndex((topic) => topic.path === path);
    if (index >= 0) return `${name} ${index + 1}: ${topics[index].title}`;
  }
  return "";
}
