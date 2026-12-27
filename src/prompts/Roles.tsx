const ROLES = [
  {
    name: "system",
    about: "The rules from the developer. They count for the whole conversation.",
    example: "You help the support team of an online shop. Answer in two short lines.",
  },
  {
    name: "user",
    about: "What the person asks, often together with a text to work on.",
    example: "What does Lena want?",
  },
  {
    name: "assistant",
    about: "What the model has answered. The app sends it back, so the model knows what it said.",
    example: "Wants: her money back",
  },
];

export function Roles() {
  return (
    <>
      <p className="intro">
        An app does not send one text, but a list of messages. Each one has a role, so the model can
        tell the rules from the question.
      </p>
      <ul className="flow">
        {ROLES.map(({ name, about, example }) => (
          <li key={name}>
            <b>{name}</b>
            <p>{about}</p>
            <pre className="wrapped">{example}</pre>
          </li>
        ))}
      </ul>
    </>
  );
}
