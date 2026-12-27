import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { makePrompt, questions, rank } from "./search";

const NOTES = [
  [
    "Without the handbook, the model invents a rule. It sounds right, and it is wrong: this company gives 29 days.",
    "One passage is enough. The question says “days off” and the handbook “paid holiday”, but the search still finds it.",
  ],
  [
    "Good general advice, but it knows nothing about the rule of this company.",
    "The search finds “lost devices” for a lost notebook. Now try 2 passages: the answer becomes confused and contradicts itself. More text is not always better.",
  ],
  [
    "The model guesses a rule and tells you to ask somebody.",
    "The handbook says “longer than 4 hours”. The model has to compare that with 5 hours, and gets it right.",
  ],
  [
    "Right by luck. You cannot see where it comes from, so you cannot trust it.",
    "The rule says “from the third day”. The model has to count, and now you can check the source.",
  ],
  [
    "There is no gym in the handbook. The model simply invents one, even with a floor.",
    "The search always finds something, here the door code. The rule “say that you cannot find it” makes the answer honest.",
  ],
];

export function Pipeline() {
  const [question, setQuestion] = useState(0);
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <Choices
        label="Question"
        options={questions.map(({ text }, value) => ({ value, text }))}
        selected={question}
        onSelect={setQuestion}
      />
      <h3>How many passages may the model read?</h3>
      <Choices
        label="Passages"
        options={[
          { value: 0, text: "None" },
          { value: 1, text: "1" },
          { value: 2, text: "2" },
          { value: 3, text: "3" },
        ]}
        selected={count}
        onSelect={setCount}
      />
      <div className="split">
        <div>
          <h3>1. Search the handbook</h3>
          <Bars
            max={1}
            bars={rank(question).map(({ text, score }, index) => ({
              label: text.split(":")[0],
              value: score,
              text: score.toFixed(2),
              isMuted: index >= count,
            }))}
          />
        </div>
        <div>
          <h3>2. Put the passages into the prompt</h3>
          <pre className="wrapped">{makePrompt(question, count)}</pre>
        </div>
      </div>
      <h3>3. Answer</h3>
      <p className="stage" aria-live="polite">
        {questions[question].answers[count]}
      </p>
      <p className="spaced">{NOTES[question][Math.min(count, 1)]}</p>
      <p className="hint">
        A handbook with 8 passages that I made up, real scores from bge-small-en-v1.5 and real
        answers of Llama 3.2 (3B). Without passages, the model was only told to answer questions of
        employees.
      </p>
    </div>
  );
}
