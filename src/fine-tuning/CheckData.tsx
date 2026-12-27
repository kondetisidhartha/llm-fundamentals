import { useState } from "react";
import { EXAMPLES } from "./examples";

const BAD = EXAMPLES.filter(({ problem }) => problem).length;

export function CheckData() {
  const [opened, setOpened] = useState<number[]>([]);
  const found = opened.filter((index) => EXAMPLES[index].problem).length;

  return (
    <div className="card">
      <p>
        An online shop wants a model that answers in its own friendly style. These are the examples
        for the training. <strong>{BAD} of them are bad.</strong> Click the ones you would remove.
      </p>
      <ul className="samples">
        {EXAMPLES.map(({ question, answer, problem }, index) => {
          const isOpen = opened.includes(index);
          return (
            <li key={question}>
              <button
                className={`sample ${isOpen ? (problem ? "found" : "fine") : ""}`}
                disabled={isOpen}
                onClick={() => setOpened([...opened, index])}
              >
                <span>
                  <strong>Question:</strong> {question}
                </span>
                <span>
                  <strong>Answer:</strong> {answer}
                </span>
                {isOpen && (
                  <small>{problem ? `✓ ${problem}` : "✗ This one is fine. Keep it."}</small>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="row" aria-live="polite">
        <strong>
          Found {found} of {BAD}.
        </strong>
        {found === BAD &&
          "Good data is most of the work. A few hundred clean examples can beat thousands of messy ones."}
        <button className="chip" disabled={!opened.length} onClick={() => setOpened([])}>
          Start again
        </button>
      </div>
    </div>
  );
}
