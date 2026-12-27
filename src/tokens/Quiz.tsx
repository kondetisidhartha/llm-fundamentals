import { useState } from "react";
import { QUIZ } from "./content";
import { Pieces } from "./Pieces";
import type { Tokenizer } from "./tokenizer";

const CHOICES = [1, 2, 3, 4, 5];

export function Quiz({ tokenizer }: { tokenizer?: Tokenizer }) {
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const [points, setPoints] = useState(0);

  if (!tokenizer) return <div className="card">Loading the tokens…</div>;

  if (round === QUIZ.length) {
    return (
      <div className="card center">
        <p className="big">
          {points} of {QUIZ.length}
        </p>
        <p>
          {points > 3
            ? "You already think in tokens."
            : "Tokens are hard to guess. That is why people count them with a tokenizer."}
        </p>
        <button
          className="button"
          onClick={() => {
            setRound(0);
            setPoints(0);
          }}
        >
          Play again
        </button>
      </div>
    );
  }

  const { text, why } = QUIZ[round];
  const right = tokenizer.count(text);

  function choose(number: number) {
    setGuess(number);
    if (number === right) setPoints(points + 1);
  }

  return (
    <div className="card center">
      <p className="hint">
        Word {round + 1} of {QUIZ.length}
      </p>
      <p className="big">
        {guess === null ? text : <Pieces pieces={tokenizer.split(text)} showIds />}
      </p>
      <div className="row choices" role="group" aria-label="Number of tokens">
        {CHOICES.map((number) => (
          <button
            key={number}
            className={`choice ${guess === null ? "" : number === right ? "right" : number === guess ? "wrong" : ""}`}
            disabled={guess !== null}
            onClick={() => choose(number)}
          >
            {number}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="answer">
        {guess !== null && (
          <>
            <p>
              <strong>
                {guess === right
                  ? "Right!"
                  : `Not quite: ${right} ${right === 1 ? "token" : "tokens"}.`}
              </strong>{" "}
              {why}
            </p>
            <button
              className="button"
              onClick={() => {
                setRound(round + 1);
                setGuess(null);
              }}
            >
              {round + 1 === QUIZ.length ? "See the result" : "Next word"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
