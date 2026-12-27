import { useState } from "react";
import { Bars } from "../shared/Bars";
import { findNeighbours, WORDS } from "./similarity";

const GROUPS = [...new Set(WORDS.map(({ group }) => group))];
const toPercent = ([x, y]: number[]) => ({ left: 5 + x * 88, top: 5 + y * 88 });

export function WordMap() {
  const [selected, setSelected] = useState("kitten");
  const neighbours = findNeighbours(selected, 5);
  const start = toPercent(WORDS.find(({ text }) => text === selected)!.place);

  return (
    <div className="card">
      <div className="split wide-left">
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {neighbours.map(({ text }) => {
              const end = toPercent(WORDS.find((word) => word.text === text)!.place);
              return <line key={text} x1={start.left} y1={start.top} x2={end.left} y2={end.top} />;
            })}
          </svg>
          {WORDS.map(({ text, group, place }) => {
            const { left, top } = toPercent(place);
            const isNear = neighbours.some((neighbour) => neighbour.text === text);
            return (
              <button
                key={text}
                className={`dot color-${GROUPS.indexOf(group) % 7} ${isNear ? "near" : ""}`}
                style={{ left: `${left}%`, top: `${top}%` }}
                aria-pressed={text === selected}
                onClick={() => setSelected(text)}
              >
                {text}
              </button>
            );
          })}
        </div>
        <div>
          <h3>Closest to “{selected}”</h3>
          <Bars
            max={1}
            bars={neighbours.map(({ text, score }) => ({
              label: text,
              value: score,
              text: score.toFixed(2),
            }))}
          />
          <p className="hint spaced">
            Click any word. The bars use all 384 numbers. The map can only show two, so two words
            can look close and still be different.
          </p>
          <p className="hint spaced">
            Try <strong>sad</strong>: “happy” is one of its neighbours. Both are feelings and appear
            in similar sentences. Close means related, not the same.
          </p>
        </div>
      </div>
      <p className="hint">
        Real numbers of the model bge-small-en-v1.5. I did not sort the words into groups. The
        colors only show which ones I expected to belong together. Labels that covered each other
        were moved a little.
      </p>
    </div>
  );
}
