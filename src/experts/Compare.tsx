import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";

const MODELS = [
  {
    name: "Mixtral 8x7B",
    total: 46.7,
    active: 12.9,
    about: "8 experts in each layer, and 2 of them work for each token.",
  },
  {
    name: "DeepSeek-V3",
    total: 671,
    active: 37,
    about:
      "256 experts in most layers, and 8 of them work for each token, plus one that always works.",
  },
];

export function Compare() {
  const [selected, setSelected] = useState(0);
  const { total, active, about } = MODELS[selected];
  return (
    <div className="card">
      <Choices
        label="Model"
        options={MODELS.map(({ name }, value) => ({ value, text: name }))}
        selected={selected}
        onSelect={setSelected}
      />
      <p className="spaced">{about}</p>
      <h3>Billions of numbers</h3>
      <Bars
        bars={[
          { label: "In memory", value: total, text: String(total) },
          { label: "Used for one token", value: active, text: String(active) },
        ]}
      />
      <p className="big-line" aria-live="polite">
        Only <strong>{Math.round((active / total) * 100)}%</strong> of the model works for each
        token.
      </p>
      <p className="hint">
        So it calculates like a small model, but knows more. The whole model still has to be in
        memory, because the next token may need other experts. The numbers are from the publishers.
      </p>
    </div>
  );
}
