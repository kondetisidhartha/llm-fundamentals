import { useState } from "react";
import { checkAnswer, getAnswer, makePrompt, PART_NAMES, type PartName } from "./checks";

const LABELS: Record<PartName, string> = {
  context: "Context: who needs this?",
  task: "Task: what should it do?",
  example: "Example: show one",
  format: "Format: how should it look?",
};

export function Builder() {
  const [chosen, setChosen] = useState<PartName[]>([]);
  const answer = getAnswer(chosen);
  const { hasTwoLines, isShort, offersNoReplacement } = checkAnswer(answer);
  const checks = [
    [hasTwoLines, "Two lines that a program can read"],
    [isShort, "At most 6 words per line"],
    [offersNoReplacement, "Understood that she does not want a new machine"],
  ] as const;

  return (
    <div className="card">
      <p>
        Lena wrote to an online shop. Add parts to the prompt and see how the answer changes. The
        goal: the support team sees in two short lines what went wrong and what she wants.
      </p>
      <div className="row" role="group" aria-label="Parts of the prompt">
        {PART_NAMES.map((name) => (
          <button
            key={name}
            className="chip"
            aria-pressed={chosen.includes(name)}
            onClick={() =>
              setChosen(
                chosen.includes(name)
                  ? chosen.filter((other) => other !== name)
                  : [...chosen, name],
              )
            }
          >
            {chosen.includes(name) ? "✓" : "+"} {LABELS[name]}
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <h3>Your prompt</h3>
          <pre className="wrapped">{makePrompt(chosen)}</pre>
        </div>
        <div>
          <h3>The answer</h3>
          <p className="stage answer-text" aria-live="polite">
            {answer.replace(/\*\*/g, "")}
          </p>
          <ul className="checks">
            {checks.map(([isOkay, text]) => (
              <li key={text} className={isOkay ? "good" : "bad"}>
                {isOkay ? "✓" : "✗"} {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hint">
        Real answers of Llama 3.2 (3B) for all 16 versions, and the checks are ordinary code. Notice
        the last check: only one version passes it, and that one is a long text without the form.{" "}
        <strong>No version passes all three.</strong> A prompt can fix the form, but it does not
        make a small model understand more. Then you need a better model, and a check before
        somebody acts on the answer.
      </p>
    </div>
  );
}
