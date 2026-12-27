import { QUESTIONS } from "./content";

export function Interview() {
  return (
    <div className="questions">
      {QUESTIONS.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
