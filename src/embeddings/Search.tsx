import { useState } from "react";
import { Bars } from "../shared/Bars";
import recorded from "./recorded.json";
import { findSharedWords } from "./similarity";

export function Search() {
  const [selected, setSelected] = useState(1);
  const question = recorded.questions[selected];
  const results = recorded.sentences
    .map((text, index) => ({
      text,
      score: question.scores[index],
      shared: findSharedWords(question.text, text),
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="card">
      <div className="row first" role="group" aria-label="Question">
        {recorded.questions.map(({ text }, index) => (
          <button
            key={text}
            className="chip"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {text}
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <h3>Search by meaning</h3>
          <Bars
            max={1}
            bars={results.map(({ text, score }) => ({
              label: text,
              value: score,
              text: score.toFixed(2),
            }))}
          />
        </div>
        <div>
          <h3>Search by words</h3>
          <ul className="shared">
            {results.map(({ text, shared }) => (
              <li key={text} className={shared.length ? "" : "muted"}>
                {text} <strong>{shared.length ? shared.join(", ") : "no shared word"}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hint">
        “Somebody took my computer” finds the stolen laptop, although they share no word. But look
        at the question about annual leave: the best sentence only comes second, by a hair.
        Embeddings are good, not perfect. That is why real apps give the model several results and
        often add a keyword search.
      </p>
    </div>
  );
}
