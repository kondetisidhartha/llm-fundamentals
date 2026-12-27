import { useState } from "react";
import { Pieces } from "./Pieces";
import type { Tokenizer } from "./tokenizer";

const WORD = "strawberry";
const RIGHT = 3;

export function Strawberry({ tokenizer }: { tokenizer?: Tokenizer }) {
  const [guess, setGuess] = useState<number | null>(null);
  if (!tokenizer) return <div className="card">Loading the tokens…</div>;
  const pieces = tokenizer.split(WORD);
  const inSentence = tokenizer.count(` ${WORD}`);

  return (
    <div className="card center">
      <p>Somebody asks you: how many times is the letter R in this word?</p>
      <p className="big ids">
        {pieces
          .flatMap(({ ids }) => ids)
          .map((id) => (
            <code key={id}>{id}</code>
          ))}
      </p>
      <div className="row choices" role="group" aria-label="Number of Rs">
        {[1, 2, 3, 4].map((number) => (
          <button
            key={number}
            className={`choice ${guess === null ? "" : number === RIGHT ? "right" : number === guess ? "wrong" : ""}`}
            disabled={guess !== null}
            onClick={() => setGuess(number)}
          >
            {number}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="answer">
        {guess === null ? (
          <p className="hint">Not easy without the letters, is it?</p>
        ) : (
          <>
            <p className="big">
              <Pieces pieces={pieces} showIds />
            </p>
            <p className="letters" aria-label="s t r a w b e r r y">
              {[...WORD].map((letter, index) => (
                <span key={index} className={letter === "r" ? "hit" : ""}>
                  {letter}
                </span>
              ))}
            </p>
            <p>
              <strong>{guess === RIGHT ? "Right, but did you count or guess?" : "It is 3."}</strong>{" "}
              The model never sees the letters, only the numbers.
              {inSentence === 1 &&
                " In the middle of a sentence, the whole word is even a single number."}{" "}
              It has to remember how a token is spelled. That is why spelling and counting letters
              are surprisingly hard for an LLM.
            </p>
            <p>
              <strong>What helps:</strong> ask it to spell the word letter by letter first, or let
              it use code.
            </p>
            <button className="button" onClick={() => setGuess(null)}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
