import { useState } from "react";
import { Choices } from "../shared/Choices";

const PIECES = {
  time: { name: "Today’s date and time", tokens: 20, changes: true },
  rules: { name: "Rules", tokens: 500, changes: false },
  document: { name: "Handbook", tokens: 4000, changes: false },
  question: { name: "Question", tokens: 30, changes: true },
};
const ORDERS = {
  bad: ["time", "rules", "document", "question"],
  good: ["rules", "document", "time", "question"],
} as const;

export function Order() {
  const [order, setOrder] = useState<keyof typeof ORDERS>("bad");
  const pieces = ORDERS[order].map((name) => PIECES[name]);
  const firstChange = pieces.findIndex(({ changes }) => changes);
  const count = (items: typeof pieces) => items.reduce((sum, { tokens }) => sum + tokens, 0);

  return (
    <div className="card">
      <p>
        The cache only helps if the <strong>beginning</strong> of the prompt is exactly the same.
        After the first difference, everything is calculated again. So the order matters.
      </p>
      <div className="spaced">
        <Choices
          label="Order"
          options={[
            { value: "bad", text: "Date first" },
            { value: "good", text: "Date at the end" },
          ]}
          selected={order}
          onSelect={setOrder}
        />
      </div>
      <ol className="flow">
        {pieces.map(({ name, tokens, changes }, index) => (
          <li key={name} className={index < firstChange ? "kept" : "again"}>
            <small>{tokens.toLocaleString("en")} tokens</small>
            <b>{name}</b>
            <p>
              {index < firstChange
                ? "From the cache"
                : changes
                  ? "New each time"
                  : "Did not change, but is calculated again"}
            </p>
          </li>
        ))}
      </ol>
      <p className="big-line" aria-live="polite">
        <strong>{count(pieces.slice(firstChange)).toLocaleString("en")}</strong> of{" "}
        {count(pieces).toLocaleString("en")} tokens are calculated again.
      </p>
      <p className="hint">
        Many providers keep the cache between requests and offer a lower price for these tokens
        (prompt caching). One date at the wrong place can make that useless.
      </p>
    </div>
  );
}
