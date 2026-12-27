import { useState } from "react";

const SOLUTIONS = [
  {
    name: "Drop the oldest",
    how: "Remove messages from the beginning until the rest fits.",
    good: "Simple, fast and free.",
    bad: "Important facts from the beginning are lost, like the allergy above.",
    use: "Short chats where only the last messages matter.",
  },
  {
    name: "Summarise",
    how: "Let the model write a short summary of the old messages and send that instead.",
    good: "The main points stay, and the chat can go on for a long time.",
    bad: "It costs an extra request, and details can disappear without anybody noticing.",
    use: "Long conversations, such as support chats.",
  },
  {
    name: "Keep the facts",
    how: "Save important facts, like a name or an allergy, and send them with every request.",
    good: "Nothing important gets lost, and you can check the facts in code.",
    bad: "You have to decide what is important.",
    use: "Assistants that should know a person for a long time.",
  },
  {
    name: "Search",
    how: "Store everything outside and only send the passages that fit the question.",
    good: "Works with thousands of pages, and the request stays small.",
    bad: "If the search does not find the right passage, the model cannot know it.",
    use: "Questions about your own documents. This is called RAG.",
  },
];

export function Solutions() {
  const [selected, setSelected] = useState(0);
  const { how, good, bad, use } = SOLUTIONS[selected];
  return (
    <div className="card">
      <div className="row first" role="group" aria-label="Solution">
        {SOLUTIONS.map(({ name }, index) => (
          <button
            key={name}
            className="chip"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="stage">{how}</p>
      <dl className="facts" aria-live="polite">
        <div>
          <dt>Good</dt>
          <dd>{good}</dd>
        </div>
        <div>
          <dt>Not so good</dt>
          <dd>{bad}</dd>
        </div>
        <div>
          <dt>When I would use it</dt>
          <dd>{use}</dd>
        </div>
      </dl>
    </div>
  );
}
