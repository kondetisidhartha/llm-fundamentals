export const EXAMPLES = [
  { label: "Simple", text: "The cat sat on the mat." },
  {
    label: "Long words",
    text: "Donaudampfschifffahrtsgesellschaft and antidisestablishmentarianism",
  },
  { label: "Code", text: 'def greet(name):\n    return f"Hello, {name}!"' },
  { label: "Numbers", text: "3.14159 and 1234567890" },
  { label: "Typos", text: "I definately recieved teh mesage" },
  { label: "Emoji", text: "Nice work! 🎉🦜🫠" },
];

export const QUIZ = [
  { text: "hello", why: "Common words usually are one token." },
  { text: "strawberry", why: "Less common words are built from smaller parts." },
  {
    text: "HELLO",
    why: "Capital letters are different characters, so the pieces are different too.",
  },
  { text: "tokenization", why: "The ending is a piece of its own, and many other words share it." },
  { text: "1234567", why: "Numbers are cut into groups of up to three digits." },
  { text: "🦜", why: "Rare emoji are split into bytes. No single token stands for this one." },
];

export const LANGUAGES = [
  { name: "English", text: "Good morning! How are you today?" },
  { name: "German", text: "Guten Morgen! Wie geht es Ihnen heute?" },
  { name: "Telugu", text: "శుభోదయం! ఈ రోజు మీరు ఎలా ఉన్నారు?" },
];

export const QUESTIONS = [
  {
    question: "What is a token?",
    answer:
      "A small piece of text with a number: a word, a part of a word, a character or even a single byte. The model only gets the numbers.",
  },
  {
    question: "Why not use whole words?",
    answer:
      "Nobody can list every word, name and typo. With smaller pieces, the model can read any text, and the list stays small enough.",
  },
  {
    question: "Why not single letters?",
    answer:
      "Every text would become very long. That costs more, fills the context window sooner, and the model has to connect many more steps.",
  },
  {
    question: "How does BPE choose the pieces?",
    answer:
      "It starts with the smallest units and joins the pair that appears most often. It repeats this until the list has the size that was chosen.",
  },
  {
    question: "Why does the number of tokens matter in a real app?",
    answer:
      "You pay per token, the context window is measured in tokens, and every token of the answer takes time. So I count tokens, not words.",
  },
  {
    question: "Can I use one tokenizer for every model?",
    answer:
      "No. A model only understands the numbers it was trained with. Another tokenizer gives wrong counts, and wrong text if you send its numbers.",
  },
];
