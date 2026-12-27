import { useMemo, useState } from "react";
import { Bars } from "../shared/Bars";
import { countFollowers, draw } from "./sampling";

const START =
  "The cat sat on the mat. The dog sat on the sofa. The cat likes the sofa. The dog likes the garden. The bird sat on the roof.";
const LENGTH = 14;

export function TinyModel() {
  const [text, setText] = useState(START);
  const [word, setWord] = useState("the");
  const [result, setResult] = useState("");
  const model = useMemo(() => countFollowers(text), [text]);
  const words = [...model.keys()];
  const current = model.has(word) ? word : words[0];
  const followers = (current && model.get(current)) || [];

  function write() {
    const written = [current];
    while (written.length < LENGTH && model.has(written.at(-1)!)) {
      written.push(draw(model.get(written.at(-1)!)!));
    }
    setResult(written.join(" ").replace(/ ([.!?])/g, "$1"));
  }

  return (
    <div className="card">
      <label htmlFor="tiny">Text to learn from</label>
      <textarea
        id="tiny"
        rows={2}
        maxLength={1000}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setResult("");
        }}
      />
      <div className="split">
        <div>
          <h3>After “{current ?? "…"}” comes</h3>
          <Bars
            max={1}
            bars={followers.slice(0, 6).map(({ word: next, share }) => ({
              label: next,
              value: share,
              text: `${Math.round(share * 100)}%`,
            }))}
          />
        </div>
        <div>
          <h3>Choose a word</h3>
          <div className="row first">
            {words.slice(0, 24).map((known) => (
              <button
                key={known}
                className="chip"
                aria-pressed={known === current}
                onClick={() => setWord(known)}
              >
                {known}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="row">
        <button className="button" disabled={!current} onClick={write}>
          Let it write
        </button>
        <span aria-live="polite">{result}</span>
      </div>
      <p className="hint">
        This model only remembers one word, so its sentences soon make no sense. An LLM does the
        same job, but it looks at thousands of words before it chooses, and it has learned from a
        huge amount of text.
      </p>
    </div>
  );
}
