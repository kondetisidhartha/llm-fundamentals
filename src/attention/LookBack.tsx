import { useState } from "react";
import { Choices } from "../shared/Choices";

const WORDS = ["The", "cat", "sat", "on", "the", "mat"];

export function LookBack() {
  const [kind, setKind] = useState("write");
  const canSee = (from: number, to: number) => kind === "read" || to <= from;

  return (
    <div className="card">
      <Choices
        label="Kind of model"
        options={[
          { value: "write", text: "A model that writes (GPT, Llama)" },
          { value: "read", text: "A model that only reads (for search)" },
        ]}
        selected={kind}
        onSelect={setKind}
      />
      <div className="split">
        <table className="grid">
          <thead>
            <tr>
              <td />
              {WORDS.map((word, index) => (
                <th key={index} scope="col">
                  {word}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WORDS.map((word, from) => (
              <tr key={from}>
                <th scope="row">{word}</th>
                {WORDS.map((_, to) => (
                  <td key={to} className={canSee(from, to) ? "seen" : ""}>
                    {canSee(from, to) ? "✓" : "–"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="notes">
          <p>
            Each row shows one word and what it can look at.{" "}
            {kind === "write"
              ? "A model that writes may only look back. Otherwise it would see the answer while it learns to guess the next word."
              : "A model that only reads sees the whole sentence at once, also the words that come later."}
          </p>
          <p>
            Six words make a table of <strong>36</strong> cells. A text that is twice as long needs{" "}
            <strong>four times</strong> as many. That is one reason why long texts are slow and
            expensive.
          </p>
        </div>
      </div>
    </div>
  );
}
