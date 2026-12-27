import { useState, type ReactNode } from "react";

export type Round = {
  question: ReactNode;
  options: string[];
  right: string;
  why: string;
  reveal?: ReactNode; // Replaces the question after the guess
};

export function Quiz({ rounds, isBig = false }: { rounds: Round[]; isBig?: boolean }) {
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [points, setPoints] = useState(0);

  if (round === rounds.length) {
    return (
      <div className="card center">
        <p className="big">
          {points} of {rounds.length}
        </p>
        <p>{points * 2 > rounds.length ? "Well done!" : "Play again, and it will stick."}</p>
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

  const { question, options, right, why, reveal } = rounds[round];
  const isRight = guess === right;

  return (
    <div className="card center">
      <p className="hint">
        {round + 1} of {rounds.length}
      </p>
      <p className={isBig ? "big" : "question"}>
        {guess === null ? question : (reveal ?? question)}
      </p>
      <div className="row choices" role="group" aria-label="Answers">
        {options.map((option) => (
          <button
            key={option}
            className={`choice ${guess === null ? "" : option === right ? "right" : option === guess ? "wrong" : ""}`}
            disabled={guess !== null}
            onClick={() => {
              setGuess(option);
              if (option === right) setPoints(points + 1);
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="answer">
        {guess !== null && (
          <>
            <p>
              <strong>{isRight ? "Right!" : `Not quite. It is ${right}.`}</strong> {why}
            </p>
            <button
              className="button"
              onClick={() => {
                setRound(round + 1);
                setGuess(null);
              }}
            >
              {round + 1 === rounds.length ? "See the result" : "Next"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
