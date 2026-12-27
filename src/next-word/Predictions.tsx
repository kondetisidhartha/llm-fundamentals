import { useState } from "react";
import { Bars } from "../shared/Bars";
import recorded from "./recorded.json";
import { applyTemperature, applyTopP, draw } from "./sampling";

const SHOWN = 10;
const MANY = 100;
const predictions = recorded.predictions.map(({ text, words }) => ({
  text,
  choices: words.map(([word, share]) => ({
    word: String(word).trim() || "␣",
    share: Number(share),
  })),
}));

export function Predictions() {
  const [selected, setSelected] = useState(0);
  const [temperature, setTemperature] = useState(1);
  const [topP, setTopP] = useState(1);
  const [drawn, setDrawn] = useState<string[]>([]);
  const { text, choices } = predictions[selected];
  const changed = applyTopP(applyTemperature(choices, temperature), topP);
  const counts = new Map<string, number>();
  for (const word of drawn) counts.set(word, (counts.get(word) ?? 0) + 1);

  const change = (action: () => void) => {
    action();
    setDrawn([]);
  };

  return (
    <div className="card">
      <div className="row first" role="group" aria-label="Beginning of the sentence">
        {predictions.map((prediction, index) => (
          <button
            key={prediction.text}
            className="chip"
            aria-pressed={index === selected}
            onClick={() => change(() => setSelected(index))}
          >
            {prediction.text} …
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <Bars
            max={1}
            bars={changed.slice(0, SHOWN).map(({ word, share }) => ({
              label: word,
              value: share,
              text: `${(share * 100).toFixed(share > 0 && share < 0.01 ? 1 : 0)}%`,
              isMuted: share === 0,
            }))}
          />
        </div>
        <div>
          <label htmlFor="temperature" className="slider">
            Temperature <strong>{temperature.toFixed(1)}</strong>
          </label>
          <input
            id="temperature"
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={temperature}
            onChange={(event) => change(() => setTemperature(Number(event.target.value)))}
          />
          <p className="hint">
            {temperature === 0
              ? "The most likely word always wins."
              : temperature < 1
                ? "Careful: likely words get even more likely."
                : temperature === 1
                  ? "Exactly what the model has learned."
                  : "Daring: rare words get a real chance."}
          </p>
          <label htmlFor="top-p" className="slider">
            Top-p <strong>{topP.toFixed(2)}</strong>
          </label>
          <input
            id="top-p"
            type="range"
            min="0.05"
            max="1"
            step="0.05"
            value={topP}
            onChange={(event) => change(() => setTopP(Number(event.target.value)))}
          />
          <p className="hint">
            Only the most likely words that together reach {Math.round(topP * 100)}% may be chosen.
          </p>
          <div className="row">
            <button className="button" onClick={() => setDrawn([draw(changed)])}>
              Choose a word
            </button>
            <button
              className="chip"
              onClick={() => setDrawn(Array.from({ length: MANY }, () => draw(changed)))}
            >
              Choose {MANY} times
            </button>
          </div>
        </div>
      </div>
      <p className="stage" aria-live="polite">
        {drawn.length === 0 && <>{text} …</>}
        {drawn.length === 1 && (
          <>
            {text} <mark key={Math.random()}>{drawn[0]}</mark>
          </>
        )}
        {drawn.length > 1 &&
          [...counts]
            .sort((a, b) => b[1] - a[1])
            .map(([word, count]) => `${word} ${count}×`)
            .join(", ")}
      </p>
      <p className="hint">
        These are real predictions of Llama 3.2 (3B), recorded on my laptop. Only the 20 most likely
        words are used here, so their percentages are a little higher than in the model. A real
        model gives a number to every token it knows.
      </p>
    </div>
  );
}
