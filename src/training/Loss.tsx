import { useState } from "react";
import { Slider } from "../shared/Slider";

export function Loss() {
  const [percent, setPercent] = useState(50);
  const loss = -Math.log(percent / 100);

  return (
    <div className="card">
      <p className="question">
        The cat sat on the <mark>mat</mark>
      </p>
      <Slider
        id="percent"
        label="How sure was the model that “mat” comes next?"
        text={`${percent}%`}
        value={percent}
        min={1}
        max={100}
        onChange={setPercent}
      />
      <span className="track">
        <span style={{ width: `${(loss / 4.7) * 100}%` }} />
      </span>
      <p className="big-line">
        Loss: <strong>{Math.abs(loss).toFixed(2)}</strong>
      </p>
      <p className="hint">
        {percent === 100 && "Perfect. There is nothing to learn from this word."}
        {percent < 100 && percent >= 40 && "Quite good. The numbers change only a little."}
        {percent < 40 && percent >= 10 && "It was not sure. The numbers change more."}
        {percent < 10 && "A big surprise! The model learns a lot from this mistake."}
      </p>
      <p className="hint">
        The loss is −ln(probability of the right token). The training has one goal: make the average
        loss smaller.
      </p>
    </div>
  );
}
