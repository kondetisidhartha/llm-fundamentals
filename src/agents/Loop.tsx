const STEPS = [
  { who: "Program", text: "Sends the task and a list of tools to the model." },
  { who: "Model", text: "Answers, or asks for a tool: a name and its inputs, as text." },
  { who: "Program", text: "Checks the request, runs the tool and adds the result." },
  { who: "Program", text: "Asks the model again, until there is an answer or a limit is reached." },
];

export function Loop() {
  return (
    <ol className="flow">
      {STEPS.map(({ who, text }, index) => (
        <li key={text}>
          <small>{index + 1}</small>
          <b>{who}</b>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
