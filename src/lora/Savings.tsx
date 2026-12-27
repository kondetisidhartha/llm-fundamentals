import { useState } from "react";
import { Slider } from "../shared/Slider";

const WIDTH = 3072;

export function Savings() {
  const [rank, setRank] = useState(16);
  const full = WIDTH * WIDTH;
  const small = 2 * WIDTH * rank;

  return (
    <div className="card">
      <p>
        One table in Llama 3.2 (3B) has 3,072 rows and 3,072 columns. LoRA replaces its change with
        two narrow tables. Multiplied, they have the same size again.
      </p>
      <Slider
        id="rank"
        label="Rank: how narrow are they?"
        value={rank}
        min={1}
        max={128}
        onChange={setRank}
      />
      <div className="tables" aria-hidden="true">
        <span className="table-full">3,072 × 3,072</span>
        <span>≈</span>
        <span className="table-tall" style={{ width: `${0.4 + rank / 40}rem` }} />
        <span>×</span>
        <span className="table-wide" style={{ height: `${0.4 + rank / 40}rem` }} />
      </div>
      <p className="big-line" aria-live="polite">
        {small.toLocaleString("en")} instead of {full.toLocaleString("en")} numbers. That is{" "}
        <strong>{((small / full) * 100).toFixed(1)}%</strong>.
      </p>
      <p className="hint">
        Why does this work? A new task usually does not need a completely new model, just a change
        in a few directions. The rank says how many directions there are. Typical values are 8 to
        64.
      </p>
    </div>
  );
}
