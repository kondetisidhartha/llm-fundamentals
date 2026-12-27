import { useState } from "react";
import { preTrain, UNSEEN } from "../training/data";
import { getLoss, write, writeNames, type Model } from "../training/model";
import { createRandom } from "../training/random";
import { JUDGES, learnFrom, prefer } from "./learn";

const ORIGINAL = preTrain();

function writePair(model: Model): [string, string] {
  const first = write(model);
  let second = write(model);
  for (let tries = 0; tries < 10 && second === first; tries++) second = write(model);
  return [first, second];
}

const describe = (model: Model) => {
  const names = writeNames(model, 200, createRandom(9));
  const length = names.reduce((sum, name) => sum + name.length, 0) / names.length;
  return { names: names.slice(0, 7), length, loss: getLoss(model, UNSEEN) };
};
const before = describe(ORIGINAL);
const show = (name: string) => name || "(nothing)";

export function Vote() {
  const [model, setModel] = useState(ORIGINAL);
  const [pair, setPair] = useState(() => writePair(ORIGINAL));
  const [votes, setVotes] = useState(0);
  const now = describe(model);

  const update = (next: Model, count: number) => {
    setModel(next);
    setPair(writePair(next));
    setVotes(votes + count);
  };

  return (
    <div className="card">
      <p>
        The small model from the <a href="/training/">Training</a> page invents two names of
        countries. Which one do you like more? It learns from every vote.
      </p>
      <div className="row choices spaced" role="group" aria-label="Choose the better name">
        {pair.map((name, index) => (
          <button
            key={index}
            className="choice"
            onClick={() => update(prefer(model, ORIGINAL, name, pair[1 - index]), 1)}
          >
            {show(name)}
          </button>
        ))}
      </div>
      <h3>Too slow? Let a program vote 100 times</h3>
      <div className="row first">
        {Object.entries(JUDGES).map(([name, { text, judge }]) => (
          <button
            key={name}
            className="chip"
            onClick={() => update(learnFrom(judge, model, ORIGINAL, 100, Math.random), 100)}
          >
            {text}
          </button>
        ))}
        <button className="chip" disabled={!votes} onClick={() => update(ORIGINAL, -votes)}>
          Start again
        </button>
      </div>
      <div className="split">
        <div>
          <h3>Before</h3>
          <p className="stage">{before.names.map(show).join(", ")}</p>
        </div>
        <div>
          <h3>After {votes} votes</h3>
          <p className="stage" aria-live="polite">
            {now.names.map(show).join(", ")}
          </p>
        </div>
      </div>
      <dl className="facts">
        <div>
          <dt>Letters in a name</dt>
          <dd>
            {before.length.toFixed(1)} → {now.length.toFixed(1)}
          </dd>
        </div>
        <div>
          <dt>How wrong it is with real countries</dt>
          <dd>
            {before.loss.toFixed(2)} → {now.loss.toFixed(2)}
          </dd>
        </div>
      </dl>
      <p className="spaced">
        Now press <strong>“Likes short names”</strong> several times. The model finds a perfect
        trick: it writes shorter and shorter names, and in the end <strong>nothing at all</strong>.
        Nobody wanted that, but it gets the best score. This is called{" "}
        <strong>reward hacking</strong>.
      </p>
      <p className="hint">Real training in your browser with a method called DPO.</p>
    </div>
  );
}
