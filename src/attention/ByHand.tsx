import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Slider } from "../shared/Slider";
import { compare, softmax } from "./weights";

const KEYS = [
  { word: "animal", key: [3, 0] },
  { word: "street", key: [0, 3] },
  { word: "because", key: [0, 0] },
];

export function ByHand() {
  const [living, setLiving] = useState(1);
  const [place, setPlace] = useState(0.2);
  const scores = KEYS.map(({ key }) => compare([living, place], key));
  const shares = softmax(scores);

  return (
    <div className="card">
      <p>
        Imagine only two numbers for every word: <strong>is it alive?</strong> and{" "}
        <strong>is it a place?</strong> The word “it” asks a question, and every other word has a
        label. Change what “it” is looking for.
      </p>
      <div className="split">
        <div>
          <h3>The question of “it” (query)</h3>
          <Slider
            id="living"
            label="Something alive"
            value={living}
            min={0}
            max={2}
            step={0.1}
            onChange={setLiving}
          />
          <Slider
            id="place"
            label="A place"
            value={place}
            min={0}
            max={2}
            step={0.1}
            onChange={setPlace}
          />
        </div>
        <div>
          <h3>The other words (keys)</h3>
          <ol className="sums">
            {KEYS.map(({ word, key }, index) => (
              <li key={word}>
                <strong>{word}</strong> [{key.join(", ")}]: {living} × {key[0]} + {place} × {key[1]}{" "}
                = <strong>{scores[index].toFixed(1)}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <h3>How much “it” takes from each word</h3>
      <Bars
        max={1}
        bars={KEYS.map(({ word }, index) => ({
          label: word,
          value: shares[index],
          text: `${Math.round(shares[index] * 100)}%`,
        }))}
      />
      <p className="hint">
        Multiply, add up, and turn the scores into percentages (softmax). That is all of the maths.
        A real model uses many more numbers and learns the questions and labels by itself.
      </p>
    </div>
  );
}
