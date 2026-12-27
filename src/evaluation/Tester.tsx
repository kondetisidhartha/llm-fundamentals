import { useState } from "react";
import { Choices } from "../shared/Choices";
import { prompts, test, type CheckName, type PromptName } from "./checks";

const NOTES: Record<PromptName, Record<CheckName, string>> = {
  A: {
    exact:
      "0 of 16? The model writes whole sentences, so no answer is exactly one word. Is the prompt bad, or the check?",
    forgiving: "Still 0. Ignoring capital letters and dots does not help with whole sentences.",
    contains:
      "16 of 16, perfect! Or not? Read the answers: many of them name several groups. A program could not work with this. The check is too kind.",
  },
  B: {
    exact: "Much better. But look at the red ones: some only have a dot at the end.",
    forgiving:
      "This check is fair: it ignores the dot, but the word must be right. One real mistake is left, the broken lamp.",
    contains: "The same result as with the fair check, because the answers are only one word long.",
  },
};

export function Tester() {
  const [prompt, setPrompt] = useState<PromptName>("A");
  const [check, setCheck] = useState<CheckName>("exact");
  const results = test(prompt, check);
  const points = results.filter(({ isRight }) => isRight).length;

  return (
    <div className="card">
      <p>
        The model sorts messages of customers into four groups. There are 16 test messages, and I
        wrote down the right group for each one. Which prompt is better?
      </p>
      <div className="split">
        <div>
          <h3>Prompt</h3>
          <Choices
            label="Prompt"
            options={[
              { value: "A", text: "A: short question" },
              { value: "B", text: "B: groups explained" },
            ]}
            selected={prompt}
            onSelect={setPrompt}
          />
          <h3>How to check the answer</h3>
          <Choices
            label="Check"
            options={[
              { value: "exact", text: "Exactly the same" },
              { value: "forgiving", text: "Same word, ignore dots" },
              { value: "contains", text: "Contains the word" },
            ]}
            selected={check}
            onSelect={setCheck}
          />
          <p className="big score">
            {points} of {results.length}
          </p>
          <p aria-live="polite">{NOTES[prompt][check]}</p>
        </div>
        <pre className="wrapped">
          {prompts[prompt].replace("{labels}", "delivery, refund, technical, other")}
        </pre>
      </div>
      <div className="scroll" tabIndex={0} role="region" aria-label="All results">
        <table className="results">
          <thead>
            <tr>
              <th scope="col">Message</th>
              <th scope="col">Right</th>
              <th scope="col">Answer of the model</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {results.map(({ message, right, answer, isRight }) => (
              <tr key={message}>
                <td>{message}</td>
                <td>{right}</td>
                <td>{answer}</td>
                <td className={isRight ? "good" : "bad"}>{isRight ? "✓" : "✗"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">Real answers of Llama 3.2 (3B). Some long ones were cut off.</p>
    </div>
  );
}
