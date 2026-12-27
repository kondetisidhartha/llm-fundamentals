import { useState } from "react";
import { Slider } from "../shared/Slider";
import { cut } from "./search";

const TEXT =
  "Every employee gets 29 days of paid holiday a year. Up to 5 days can be moved to the next year. They must be taken until 31 March. People who start during the year get a part of the days. Ask for your holiday at least two weeks before. Your manager answers within three days.";

export function Cutter() {
  const [size, setSize] = useState(12);
  const [overlap, setOverlap] = useState(0);
  const repeated = Math.min(overlap, size - 1);
  const pieces = cut(TEXT, size, repeated);

  return (
    <div className="card">
      <p>
        A long document does not fit into a search as a whole. It is cut into pieces first, called{" "}
        <strong>chunks</strong>. Where you cut makes a big difference.
      </p>
      <div className="split">
        <div>
          <Slider
            id="size"
            label="Words in one piece"
            value={size}
            min={5}
            max={52}
            onChange={setSize}
          />
        </div>
        <div>
          <Slider
            id="overlap"
            label="Words repeated from the piece before"
            value={repeated}
            min={0}
            max={10}
            onChange={setOverlap}
          />
        </div>
      </div>
      <ol className="pieces-list">
        {pieces.map((piece, index) => {
          const words = piece.split(" ");
          const shared = index ? repeated : 0;
          return (
            <li key={index} className={`color-${index % 5}`}>
              {shared > 0 && <u>{words.slice(0, shared).join(" ")}</u>}{" "}
              {words.slice(shared).join(" ")}
            </li>
          );
        })}
      </ol>
      <p className="big-line">
        <strong>{pieces.length}</strong> {pieces.length === 1 ? "piece" : "pieces"}
      </p>
      <p className="hint">
        {size < 10 &&
          "Too small: “They must be taken until” is useless if you do not know what “they” are."}
        {size >= 10 &&
          size < 30 &&
          "Sentences are still cut in the middle. An overlap helps, so that nothing gets lost at the border."}
        {size >= 30 &&
          "Large pieces keep the context, but one piece now covers several topics. That makes it harder to find, and the model has to read more."}{" "}
        Real apps prefer to cut at headings and paragraphs instead of counting words.
      </p>
    </div>
  );
}
