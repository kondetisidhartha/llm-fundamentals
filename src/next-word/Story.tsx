import { useState } from "react";
import recorded from "./recorded.json";
import { draw } from "./sampling";

const story = recorded.story as unknown as Record<string, [string, number][]>;

export function Story() {
  const [words, setWords] = useState<string[]>([]);
  const text = recorded.start + words.join("");
  const choices = story[text];
  const add = (word: string) => setWords([...words, word]);

  return (
    <div className="card">
      <p className="stage">
        {recorded.start}
        {words.map((word, index) => (
          <span key={index} className={`written color-${index % 5}`}>
            {word.replace(/\n/g, "↵")}
          </span>
        ))}
      </p>
      <div className="row" role="group" aria-label="Next word">
        {choices ? (
          choices.map(([word, share]) => (
            <button key={word} className="chip option" onClick={() => add(word)}>
              {word.trim() ? word.trim() + (word.includes("\n") ? " ↵" : "") : "↵"}
              <small>{Math.round(share * 100)}%</small>
            </button>
          ))
        ) : (
          <span className="hint">That was the last recorded word. Try another way through it.</span>
        )}
      </div>
      <div className="row">
        <button className="button" disabled={!choices} onClick={() => add(choices[0][0])}>
          Take the most likely
        </button>
        <button
          className="chip"
          disabled={!choices}
          onClick={() => {
            const total = choices.reduce((sum, [, share]) => sum + share, 0);
            add(draw(choices.map(([word, share]) => ({ word, share: share / total }))));
          }}
        >
          Let chance decide
        </button>
        <button
          className="chip"
          disabled={!words.length}
          onClick={() => setWords(words.slice(0, -1))}
        >
          Remove a word
        </button>
        <button className="chip" disabled={!words.length} onClick={() => setWords([])}>
          Start again
        </button>
      </div>
      <p className="hint">
        Every choice changes what comes next. That is why the same question can get different
        answers. The model writes one piece after the other and cannot take one back.
      </p>
    </div>
  );
}
