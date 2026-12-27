import { useState } from "react";
import { Slider } from "../shared/Slider";
import { getRange } from "./checks";

const COUNTS = [10, 16, 25, 50, 100, 200, 500, 1000, 5000];
const toPercent = (share: number) => Math.round(share * 100);

export function HowMany() {
  const [place, setPlace] = useState(1);
  const [percent, setPercent] = useState(94);
  const count = COUNTS[place];
  const right = Math.round((percent / 100) * count);
  const [low, high] = getRange(right / count, count);

  return (
    <div className="card">
      <p>
        15 of 16 sounds great. But with other messages, the result could be different. How much can
        you trust the number?
      </p>
      <Slider
        id="count"
        label="Test cases"
        text={count.toLocaleString("en")}
        value={place}
        min={0}
        max={COUNTS.length - 1}
        onChange={setPlace}
      />
      <Slider
        id="right"
        label="Right answers"
        text={`${percent}%`}
        value={percent}
        min={50}
        max={100}
        onChange={setPercent}
      />
      <div className="range" aria-hidden="true">
        <span style={{ left: `${low * 100}%`, right: `${(1 - high) * 100}%` }} />
      </div>
      <p className="big-line" aria-live="polite">
        {right.toLocaleString("en")} of {count.toLocaleString("en")} are right. The real result is
        probably between{" "}
        <strong>
          {toPercent(low)}% and {toPercent(high)}%
        </strong>
        .
      </p>
      <p className="hint">
        With few test cases, a change from 88% to 92% can be pure chance. Start with 20 to 50 cases
        anyway: they already show the big mistakes. Then add every mistake that you find in real
        use. (95% range after Wilson.)
      </p>
    </div>
  );
}
