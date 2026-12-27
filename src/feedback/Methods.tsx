import { useState } from "react";
import { Choices } from "../shared/Choices";

const METHODS = [
  {
    name: "RLHF",
    how: "People compare answers. A second model learns to guess their votes, and the language model is trained to please it.",
    good: "It was behind the first ChatGPT, and the second model can judge endless new answers.",
    bad: "Two models, difficult training, and tricks like the one above.",
  },
  {
    name: "DPO",
    how: "The model learns directly from pairs: make the better answer more likely, and the worse one less likely.",
    good: "Simple and stable, without a second model. You used it above.",
    bad: "It only learns from the pairs you have collected.",
  },
  {
    name: "AI feedback",
    how: "Another model compares the answers, following written rules.",
    good: "Much cheaper and faster than asking people.",
    bad: "The mistakes and the taste of the judge are copied.",
  },
  {
    name: "Checked results",
    how: "The model solves tasks where a program can check the result, such as maths or code. Right solutions get a reward.",
    good: "No opinions, the result is right or wrong. Reasoning models are trained like this.",
    bad: "It only works for tasks that can be checked.",
  },
];

export function Methods() {
  const [selected, setSelected] = useState(0);
  const { how, good, bad } = METHODS[selected];
  return (
    <div className="card">
      <Choices
        label="Method"
        options={METHODS.map(({ name }, value) => ({ value, text: name }))}
        selected={selected}
        onSelect={setSelected}
      />
      <p className="stage">{how}</p>
      <dl className="facts" aria-live="polite">
        <div>
          <dt>Good</dt>
          <dd>{good}</dd>
        </div>
        <div>
          <dt>Not so good</dt>
          <dd>{bad}</dd>
        </div>
      </dl>
    </div>
  );
}
