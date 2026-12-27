import type { Round } from "../shared/Quiz";

export const ROUNDS: Round[] = [
  {
    question: "You have 20 customers, and each one wants an own style. What do you store?",
    options: ["20 models", "1 model and 20 adapters"],
    right: "1 model and 20 adapters",
    why: "The adapters are small, and the server can switch between them while the model stays in memory.",
  },
  {
    question: "Does LoRA change the numbers of the original model during training?",
    options: ["Yes", "No"],
    right: "No",
    why: "They are frozen. Only the two small tables are trained.",
  },
  {
    question: "The adapter learns its examples by heart. What can you try?",
    options: ["A lower rank", "A higher rank"],
    right: "A lower rank",
    why: "Fewer numbers can remember less. More examples or fewer steps help too.",
  },
  {
    question: "Does LoRA solve the problem of bad training data?",
    options: ["Yes", "No"],
    right: "No",
    why: "It is only a cheaper way of fine-tuning. The examples must still be good.",
  },
];

export const QUESTIONS = [
  {
    question: "What is LoRA?",
    answer:
      "Low-rank adaptation. The model stays frozen, and you train two small tables next to a large one. Their product is added to the large table.",
  },
  {
    question: "What are the advantages?",
    answer:
      "Much less memory for the training, small files, and you can switch the adapter on and off. One model can serve many tasks.",
  },
  {
    question: "What does the rank mean?",
    answer:
      "The width of the small tables. A higher rank can learn more, but it needs more memory and learns by heart more easily.",
  },
  {
    question: "What is QLoRA?",
    answer:
      "The frozen model is quantized to 4 bits, and the adapter is trained with higher precision. So you can fine-tune quite large models on one graphics card.",
  },
  {
    question: "Is the model slower with an adapter?",
    answer:
      "A little, if both are calculated separately. You can also add the adapter to the model once. Then it is as fast as before, but you cannot switch it off any more.",
  },
];
