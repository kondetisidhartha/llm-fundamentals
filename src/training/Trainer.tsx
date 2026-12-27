import { useEffect, useState } from "react";
import { Chart } from "../shared/Chart";
import { Choices } from "../shared/Choices";
import { TRAINING, UNSEEN } from "./data";
import { createModel, getLoss, train, write, type Model } from "./model";

const STEPS = 200;
const AT_ONCE = 4;

const RATES = [
  { value: 1, text: "Small steps" },
  { value: 20, text: "Good steps" },
  { value: 150, text: "Far too large" },
];

type State = { model: Model; training: number[]; unseen: number[] };

const start = (): State => {
  const model = createModel();
  return { model, training: [getLoss(model, TRAINING)], unseen: [getLoss(model, UNSEEN)] };
};

function goOn({ model, training, unseen }: State, rate: number): State {
  const next = { model, training: [...training], unseen: [...unseen] };
  for (let step = 0; step < AT_ONCE; step++) {
    next.model = train(next.model, TRAINING, rate);
    next.training.push(getLoss(next.model, TRAINING));
    next.unseen.push(getLoss(next.model, UNSEEN));
  }
  return next;
}

export function Trainer() {
  const [rate, setRate] = useState(20);
  const [state, setState] = useState(start);
  const [isRunning, setIsRunning] = useState(false);
  const [names, setNames] = useState<string[]>([]);
  const step = state.training.length - 1;
  const isDone = step >= STEPS;
  const best = state.unseen.indexOf(Math.min(...state.unseen));

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      if (isDone) return setIsRunning(false);
      const next = goOn(state, rate);
      setState(next);
      setNames(Array.from({ length: 6 }, () => write(next.model)));
    }, 40);
    return () => clearTimeout(timer);
  }, [isRunning, isDone, state, rate]);

  const reset = () => {
    setIsRunning(false);
    setState(start());
    setNames([]);
  };

  return (
    <div className="card">
      <p>
        This model learns to invent <strong>names of countries</strong>. It reads {TRAINING.length}{" "}
        letters again and again, and each time it has to guess the next one. It has 2,187 numbers,
        and at the beginning all of them are zero.
      </p>
      <h3>How much may the numbers change in one step? (learning rate)</h3>
      <Choices
        label="Learning rate"
        options={RATES}
        selected={rate}
        onSelect={(value) => {
          setRate(value);
          reset();
        }}
      />
      <div className="row">
        <button className="button" disabled={isDone} onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Pause" : step ? "Go on" : "Start the training"}
        </button>
        <button className="chip" disabled={!step} onClick={reset}>
          Start again
        </button>
        <span className="hint">
          Step {step} of {STEPS}
        </span>
      </div>
      <div className="split">
        <div>
          <h3>How wrong it is (loss)</h3>
          <Chart
            lines={[
              { name: "Countries it learns from", values: state.training },
              { name: "Countries it has never seen", values: state.unseen },
            ]}
            steps={STEPS}
            highest={6}
          />
        </div>
        <div>
          <h3>What it writes now</h3>
          <p className="stage">{names.length ? names.join(", ") : "Nothing yet."}</p>
          <p className="hint spaced" aria-live="polite">
            {!isDone && "Watch the names: first random letters, then something you can pronounce."}
            {isDone && rate === 1 && "It gets better, but slowly. It would need many more steps."}
            {isDone &&
              rate === 20 &&
              `For new countries it was best at step ${best}. After that, the first line still falls, but the second one rises: the model learns its examples by heart. This is called overfitting.`}
            {isDone &&
              rate === 150 &&
              "Every step jumps over the goal, so the model is worse than at the start."}
          </p>
        </div>
      </div>
      <p className="hint">
        This is real training in your browser, nothing is recorded. A large model learns in the same
        way, only with billions of numbers and with tokens instead of letters.
      </p>
    </div>
  );
}
