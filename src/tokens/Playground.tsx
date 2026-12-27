import { useDeferredValue, useMemo, useState } from "react";
import { EXAMPLES } from "./content";
import { Pieces } from "./Pieces";
import type { Tokenizer } from "./tokenizer";

export function Playground({ tokenizer }: { tokenizer?: Tokenizer }) {
  const [text, setText] = useState(EXAMPLES[0].text);
  const [showIds, setShowIds] = useState(true);
  const shown = useDeferredValue(text);
  const pieces = useMemo(() => tokenizer?.split(shown) ?? [], [tokenizer, shown]);
  const tokens = pieces.reduce((sum, piece) => sum + piece.ids.length, 0);
  const characters = [...new Intl.Segmenter().segment(shown)].length;

  return (
    <div className="card">
      <label htmlFor="text">Type anything</label>
      <textarea
        id="text"
        rows={3}
        maxLength={2000}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="row">
        {EXAMPLES.map((example) => (
          <button key={example.label} className="chip" onClick={() => setText(example.text)}>
            {example.label}
          </button>
        ))}
        <label className="check">
          <input
            type="checkbox"
            checked={showIds}
            onChange={(event) => setShowIds(event.target.checked)}
          />
          Show the numbers
        </label>
      </div>

      <div className="stage">
        {tokenizer ? <Pieces pieces={pieces} showIds={showIds} /> : "Loading the tokens…"}
      </div>

      <div className="numbers">
        <p>
          <strong>{tokens}</strong> tokens
        </p>
        <p>
          <strong>{characters}</strong> characters
        </p>
        <p>
          <strong>{tokens ? (characters / tokens).toFixed(1) : "–"}</strong> characters per token
        </p>
      </div>
      <p className="hint">
        The dot is a space. It usually belongs to the word after it. Numbers and rare words need
        more tokens. Typos can surprise you: “definately” is so common that it has a token of its
        own. This is the tokenizer of GPT-4o, and other models can split the text differently.
      </p>
    </div>
  );
}
