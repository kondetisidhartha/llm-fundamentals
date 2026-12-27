const STAGES = [
  {
    name: "1. Pre-training",
    about: "Guess the next token in a huge amount of text. The model learns language and facts.",
    result: "It continues a text, but it does not answer questions reliably.",
  },
  {
    name: "2. Fine-tuning",
    about: "Learn from good examples of questions and answers.",
    result: "It answers like an assistant.",
  },
  {
    name: "3. Feedback",
    about: "People or other models say which of two answers is better.",
    result: "It becomes more helpful and careful.",
  },
];

export function Stages() {
  return (
    <>
      <p className="intro">
        A chat model is trained in several stages. The first one is by far the most expensive: GPT-3
        had 175 billion numbers and read about 300 billion tokens.
      </p>
      <ul className="flow wide">
        {STAGES.map(({ name, about, result }) => (
          <li key={name}>
            <b>{name}</b>
            <p>{about}</p>
            <p className="hint spaced">{result}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
