import { useState } from "react";
import { Choices } from "../shared/Choices";
import recorded from "./recorded.json";

const { tasks, tools } = recorded;

const VERSIONS = [
  { value: "first", text: "1. First try" },
  { value: "better", text: "2. Better descriptions" },
  { value: "checked", text: "3. With a check in code" },
] as const;
type Version = (typeof VERSIONS)[number]["value"];

const WHO: Record<string, string> = {
  call: "The model asks for a tool",
  result: "The program runs it and sends the result",
  refused: "The program refuses",
  approval: "The program needs a yes",
  answer: "The model answers",
};

const NOTES: Record<Version, Partial<Record<number, string>>> = {
  first: {
    1: "The answer is right, but look closely: the model never looked up the order! My description of the tool had the example “3 * 24.5”, and it copied the price from there. It was right by accident.",
    4: "Nobody asked for an order. The model took the number 1042 from the example in my description.",
  },
  better: {
    1: "I removed the examples and wrote “Look up prices first”. Now the model invents a price of 1200 dollars, and the answer is wrong. A better description did not solve it.",
    4: "Without an example, the model invents an order number. It wants to use a tool, although it does not need one.",
  },
  checked: {
    1: "Now the program checks each number: did the customer or a tool mention it? If not, the call is refused. The model still does not find the price, but it no longer gives a wrong one.",
    4: "The call with the invented number is refused. The answer is still strange, but nothing happens. A larger model would do better here.",
  },
};
const GENERAL: Partial<Record<number, string>> = {
  0: "One tool, one result, one answer. This is how it should work.",
  2: "The tool reports an error as text. The model reads it and tells the customer.",
  3: "Money is different. The model may ask for a refund, but a person decides.",
};

export function Player() {
  const [task, setTask] = useState(0);
  const [version, setVersion] = useState<Version>("first");
  const [shown, setShown] = useState(0);
  const steps = tasks[task].steps[version];
  const isDone = shown >= steps.length;

  return (
    <div className="card">
      <Choices
        label="Task"
        options={tasks.map(({ text }, value) => ({ value, text }))}
        selected={task}
        onSelect={(value) => {
          setTask(value);
          setShown(0);
        }}
      />
      <h3>Version of my program</h3>
      <Choices
        label="Version"
        options={[...VERSIONS]}
        selected={version}
        onSelect={(value) => {
          setVersion(value);
          setShown(0);
        }}
      />
      <div className="split">
        <div>
          <h3>What happens</h3>
          <ol className="chat" aria-live="polite">
            <li className="user">
              <small>The customer</small>
              {tasks[task].text}
            </li>
            {steps.slice(0, shown).map((step, index) => (
              <li key={index} className={`step-${step.kind}`}>
                <small>{WHO[step.kind]}</small>
                {"name" in step && step.kind !== "refused" && <strong>{step.name} </strong>}
                {step.kind === "call" || step.kind === "result" ? (
                  <code>{step.text}</code>
                ) : (
                  step.text
                )}
              </li>
            ))}
          </ol>
          <div className="row">
            <button className="button" disabled={isDone} onClick={() => setShown(shown + 1)}>
              Next step
            </button>
            <button className="chip" disabled={!shown} onClick={() => setShown(0)}>
              Start again
            </button>
          </div>
        </div>
        <div>
          <h3>The tools the model knows</h3>
          <ul className="shared">
            {tools[version === "first" ? "first" : "better"].map(({ name, about, inputs }) => (
              <li key={name}>
                <strong>{name}</strong>: {about}
                {Object.entries(inputs).map(([input, { description }]) => (
                  <span key={input} className="hint input-about">
                    {input}: {description}
                  </span>
                ))}
              </li>
            ))}
          </ul>
          {isDone && <p className="stage note">{NOTES[version][task] ?? GENERAL[task]}</p>}
        </div>
      </div>
      <p className="hint">
        Real runs of Llama 3.2 (3B) with tools in Python. I did not expect the problem with the
        example, I found it when I read the steps. That is why you should always look at what an
        agent does, not only at its answer.
      </p>
    </div>
  );
}
