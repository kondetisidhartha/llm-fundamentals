import { useState } from "react";
import { Choices } from "../shared/Choices";
import { countWork } from "./cache";

const PROMPT = ["The", "cat", "sat", "on", "the"];
const ANSWER = ["mat", "and", "fell", "asleep", "."];

export function Steps() {
  const [mode, setMode] = useState("without");
  const [step, setStep] = useState(1);
  const hasCache = mode === "with";
  const read = PROMPT.length + step - 1; // The newest word is written, but not read yet
  const isNew = (index: number, atStep: number) =>
    !hasCache || atStep === 1 || index === PROMPT.length + atStep - 2;
  const words = [...PROMPT, ...ANSWER].slice(0, read);
  const work = countWork(PROMPT.length, step, hasCache);

  return (
    <div className="card">
      <Choices
        label="Cache"
        options={[
          { value: "without", text: "Without cache" },
          { value: "with", text: "With cache" },
        ]}
        selected={mode}
        onSelect={(value) => {
          setMode(value);
          setStep(1);
        }}
      />
      <p className="stage words" aria-live="polite">
        {words.map((word, index) => (
          <span key={index} className={`block ${isNew(index, step) ? "new" : "joined"}`}>
            {word}
          </span>
        ))}
        <span>→</span>
        <strong>{ANSWER[step - 1]}</strong>
      </p>
      <div className="row">
        <button
          className="button"
          disabled={step === ANSWER.length}
          onClick={() => setStep(step + 1)}
        >
          Write the next word
        </button>
        <button className="chip" disabled={step === 1} onClick={() => setStep(1)}>
          Start again
        </button>
      </div>
      <p className="big-line">
        <strong>{work}</strong> words went through the model so far.
      </p>
      <p className="hint">
        <span className="block new">Orange</span> words are calculated in this step,{" "}
        <span className="block joined">blue</span> words come from the cache.{" "}
        {hasCache
          ? "Only the first step is a lot of work. After that, the model just calculates the newest word."
          : "The model calculates the whole text again for each new word, although nothing has changed."}
      </p>
    </div>
  );
}
