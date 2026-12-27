import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { runs } from "./cache";

const toSeconds = (milliseconds: number) => `${(milliseconds / 1000).toFixed(1)} s`;

export function Measured() {
  const [selected, setSelected] = useState(2);
  const { first, again } = runs[selected];

  return (
    <div className="card">
      <p>
        I gave Llama 3.2 (3B) a text and a question on my laptop. Then I asked a second question
        about the same text. The beginning was the same, so it was still in the cache.
      </p>
      <h3>Length of the text</h3>
      <Choices
        label="Length of the text"
        options={runs.map(({ first: { tokens } }, value) => ({
          value,
          text: `${tokens.toLocaleString("en")} tokens`,
        }))}
        selected={selected}
        onSelect={setSelected}
      />
      <h3>Waiting time until the first word</h3>
      <Bars
        max={runs[runs.length - 1].first.read}
        bars={[
          { label: "First question", value: first.read, text: toSeconds(first.read) },
          { label: "Second question", value: again.read, text: toSeconds(again.read) },
        ]}
      />
      <p className="big-line" aria-live="polite">
        The second question starts <strong>{Math.round(first.read / again.read)}×</strong> faster.
      </p>
      <p className="spaced">
        After that, each new token took about{" "}
        <strong>{Math.round(first.perToken)} milliseconds</strong>. So a long prompt mainly makes
        you wait <strong>before</strong> the first word.
      </p>
      <p className="hint">
        Measured once for each length, so the numbers are not exact. Large servers are much faster,
        but the pattern is the same.
      </p>
    </div>
  );
}
