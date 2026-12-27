import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { Slider } from "../shared/Slider";
import recorded from "./recorded.json";

const { sentences, layers } = recorded;

export function Layers() {
  const [layer, setLayer] = useState(0);
  const [selected, setSelected] = useState(0);
  const others = sentences
    .map((label, index) => ({ label, index, value: layers[layer][selected][index] }))
    .filter(({ index }) => index !== selected);

  return (
    <div className="card">
      <p>
        The word “bank” is in all four sentences: twice at a river, twice with money. Choose one,
        then move through the layers. How similar is its “bank” to the other three?
      </p>
      <h3>Compare this “bank” with the others</h3>
      <Choices
        label="Sentence"
        options={sentences.map((text, value) => ({ value, text }))}
        selected={selected}
        onSelect={setSelected}
      />
      <Slider
        id="layer"
        label="After layer"
        text={layer ? `${layer} of 12` : "none yet"}
        value={layer}
        min={0}
        max={12}
        onChange={setLayer}
      />
      <Bars
        max={1}
        bars={others.map(({ label, value }) => ({ label, value, text: value.toFixed(2) }))}
      />
      <p className="spaced" aria-live="polite">
        {layer === 0 &&
          "Before the first layer, all four are almost the same. Only the position in the sentence is different. The model does not know yet which bank is meant."}
        {layer > 0 &&
          layer < 12 &&
          "Each layer adds a bit from the other words, so the four banks move apart."}
        {layer === 12 &&
          (selected === 1
            ? "This one stays unclear: it is as close to the loan as to the river. “Watched the boats” is a weaker hint than “river”."
            : "Now the closest one has the same meaning. The same word has become two different things.")}
      </p>
      <p className="hint">
        Real numbers from bge-small-en-v1.5, a small model with 12 layers that only reads. The bars
        show the similarity of the lists, and 1 means equal.
      </p>
    </div>
  );
}
