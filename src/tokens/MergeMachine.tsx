import { useMemo, useState } from "react";
import { countPairs, splitNewWord, train, type Word } from "./merging";

const START = "the thin thing thinks the thick thief is in the thicket";
const ALL = 1000;

export function MergeMachine() {
  const [text, setText] = useState(START);
  const [steps, setSteps] = useState(0);
  const [newWord, setNewWord] = useState("thinner");
  const { words, joins, next } = useMemo(() => train(text, steps), [text, steps]);
  const pairs = useMemo(() => countPairs(words).slice(0, 5), [words]);
  const newest = joins.at(-1);
  const total = words.reduce((sum, word) => sum + word.length, 0);

  return (
    <div className="card">
      <p>
        Nobody writes the list of tokens by hand. A computer builds it with one simple rule:{" "}
        <strong>join the two neighbours that appear together most often, and repeat.</strong>
      </p>
      <label htmlFor="training">Text to learn from</label>
      <textarea
        id="training"
        rows={2}
        maxLength={400}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSteps(0);
        }}
      />

      <div className="stage words">
        {words.map((word, index) => (
          <Blocks key={index} word={word} highlight={newest && newest.left + newest.right} />
        ))}
        {!words.length && "Type a few words first."}
      </div>

      <div className="row">
        <button className="button" disabled={!next} onClick={() => setSteps(joins.length + 1)}>
          {next ? `Join “${next.left}” + “${next.right}”` : "Nothing left to join"}
        </button>
        <button
          className="chip"
          disabled={!joins.length}
          onClick={() => setSteps(joins.length - 1)}
        >
          One step back
        </button>
        <button className="chip" disabled={!next} onClick={() => setSteps(ALL)}>
          Join everything
        </button>
        <button className="chip" disabled={!joins.length} onClick={() => setSteps(0)}>
          Start again
        </button>
        <span className="hint" aria-live="polite">
          {total} pieces after {joins.length} {joins.length === 1 ? "join" : "joins"}
        </span>
      </div>

      <div className="columns">
        <div>
          <h3>Most frequent neighbours</h3>
          <ul className="bars">
            {pairs.map(({ left, right, count }) => (
              <li key={`${left} ${right}`}>
                <code>
                  {left}+{right}
                </code>
                <span className="track">
                  <span style={{ width: `${(count / pairs[0].count) * 100}%` }} />
                </span>
                {count}×
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Pieces it has learned</h3>
          <p className="learned">
            {joins.length
              ? joins.map(({ left, right }, index) => <code key={index}>{left + right}</code>)
              : "None yet. Press the button to join the first pair."}
          </p>
        </div>
      </div>

      <label htmlFor="new-word">Now try a word that it has never seen</label>
      <div className="row">
        <input
          id="new-word"
          type="text"
          maxLength={30}
          value={newWord}
          onChange={(event) => setNewWord(event.target.value)}
        />
        {splitNewWord(newWord, joins).map((word, index) => (
          <Blocks key={index} word={word} />
        ))}
      </div>
      <p className="hint">
        This is why an LLM can read a word that did not exist when it was trained: it knows the
        pieces. Real tokenizers use the same idea with bytes and far more text. The one for GPT-4o
        knows about 200,000 pieces.
      </p>
    </div>
  );
}

function Blocks({ word, highlight }: { word: Word; highlight?: string }) {
  return (
    <span className="word">
      {word.map((piece, index) => (
        <span
          key={`${index}-${piece}`}
          className={`block ${[...piece].length > 1 ? "joined" : ""} ${piece === highlight ? "new" : ""}`}
        >
          {piece}
        </span>
      ))}
    </span>
  );
}
