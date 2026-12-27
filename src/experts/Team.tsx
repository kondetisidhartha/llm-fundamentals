import { useEffect, useMemo, useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import {
  assign,
  countUse,
  createMixture,
  getLossOfBest,
  LEARNED,
  NEW,
  STEPS,
  trainMixture,
  trainSingle,
} from "./mixture";

const AT_ONCE = 3;
const SEEDS: Record<number, number> = { 3: 1, 4: 2 };

export function Team() {
  const [count, setCount] = useState(3);
  const [state, setState] = useState(() => ({ mixture: createMixture(3, SEEDS[3]), step: 0 }));
  const [isRunning, setIsRunning] = useState(false);
  const [word, setWord] = useState("indonesia");
  const { mixture, step } = state;
  const isDone = step >= STEPS;
  const use = countUse(mixture, LEARNED);
  const single = useMemo(trainSingle, []);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      if (isDone) return setIsRunning(false);
      let next = mixture;
      for (let round = 0; round < AT_ONCE; round++) next = trainMixture(next, LEARNED);
      setState({ mixture: next, step: step + AT_ONCE });
    }, 30);
    return () => clearTimeout(timer);
  }, [isRunning, isDone, mixture, step]);

  const reset = (size: number) => {
    setIsRunning(false);
    setCount(size);
    setState({ mixture: createMixture(size, SEEDS[size]), step: 0 });
  };

  return (
    <div className="card">
      <p>
        A small model with several experts learns names of countries and dinosaurs. For each letter,
        the <strong>router</strong> chooses who should guess. Nobody tells the experts what to
        learn.
      </p>
      <h3>How many experts?</h3>
      <Choices
        label="Experts"
        options={[
          { value: 3, text: "3 experts" },
          { value: 4, text: "4 experts" },
        ]}
        selected={count}
        onSelect={reset}
      />
      <div className="row">
        <button
          className="button"
          disabled={isRunning || isDone}
          onClick={() => setIsRunning(true)}
        >
          Start the training
        </button>
        <button className="chip" disabled={!step} onClick={() => reset(count)}>
          Start again
        </button>
        <span className="hint">
          Step {step} of {STEPS}
        </span>
      </div>
      <div className="split">
        <div>
          <h3>Who does the work?</h3>
          <Bars
            max={LEARNED.length}
            bars={use.map((letters, expert) => ({
              label: `Expert ${expert + 1}`,
              value: letters,
              text: `${Math.round((letters / LEARNED.length) * 100)}%`,
            }))}
          />
        </div>
        <div>
          <h3>
            <label htmlFor="word">Who guesses which letter?</label>
          </h3>
          <input
            id="word"
            value={word}
            maxLength={16}
            onChange={(event) => setWord(event.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
          />
          <p className="row">
            {assign(mixture, word).map(({ letter, expert }, index) => (
              <span key={index} className={`piece color-${expert}`}>
                {letter}
                <small>{expert + 1}</small>
              </span>
            ))}
          </p>
        </div>
      </div>
      <p className="spaced" aria-live="polite">
        {!isDone && "Start the training and watch how the experts share the work."}
        {isDone &&
          count === 3 &&
          "I expected one expert for countries and one for dinosaurs. But the experts divided the work by letters: one mostly guesses after an “a”, one after “i”, “e” and “o”. In large models, the experts often have no clear topic either."}
        {isDone &&
          count === 4 &&
          "One expert does nothing at all! The router sends work to those who are already good, so they get even better, and the others never learn. Real models need extra rules to share the work."}
      </p>
      {isDone && (
        <p>
          How wrong it is with new names: <strong>{getLossOfBest(mixture, NEW).toFixed(2)}</strong>,
          although just one expert works for each letter. A normal model of the size of one expert
          gets {single.toFixed(2)}.
        </p>
      )}
      <p className="hint">
        Real training in your browser. The start is always the same, so you see the same result.
        With another start, the work can be shared differently.
      </p>
    </div>
  );
}
