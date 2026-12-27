import { useMemo, useState } from "react";
import type { Tokenizer } from "../tokens/tokenizer";
import recorded from "./recorded.json";
import { countDropped } from "./window";

const { messages, answers } = recorded;

export function Conversation({ tokenizer }: { tokenizer?: Tokenizer }) {
  const [limit, setLimit] = useState(130);
  const sizes = useMemo(
    () => messages.map(({ content }) => tokenizer?.count(content) ?? 0),
    [tokenizer],
  );
  if (!tokenizer) return <div className="card">Loading the tokens…</div>;

  const dropped = countDropped(sizes, limit);
  const used = sizes.slice(dropped).reduce((sum, size) => sum + size, 0);
  const knowsName = answers[dropped].includes("Priya");

  return (
    <div className="card">
      <label htmlFor="limit" className="slider">
        Size of the context window <strong>{limit} tokens</strong>
      </label>
      <input
        id="limit"
        type="range"
        min="20"
        max="130"
        step="5"
        value={limit}
        onChange={(event) => setLimit(Number(event.target.value))}
      />
      <span className="track">
        <span style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} />
      </span>
      <p className="hint">
        {used} of {limit} tokens are used.{" "}
        {dropped
          ? `The oldest ${dropped === 1 ? "message is" : `${dropped} messages are`} gone.`
          : "Everything fits."}
      </p>
      <div className="split">
        <ol className="chat">
          {messages.map(({ role, content }, index) => (
            <li key={index} className={`${role} ${index < dropped ? "gone" : ""}`}>
              <small>
                {role === "user" ? "You" : "AI"} · {sizes[index]} tokens
                {index < dropped && " · not sent any more"}
              </small>
              {content}
            </li>
          ))}
        </ol>
        <div>
          <h3>What the model answers</h3>
          <p className="stage" aria-live="polite">
            {answers[dropped]}
          </p>
          <p>
            {dropped === 0 && "It sees everything, so it knows the name."}
            {dropped > 0 &&
              knowsName &&
              "The name is still in one of the messages, so it can use it."}
            {!knowsName &&
              dropped < messages.length - 1 &&
              "The messages with the name are gone. The model did not forget them: it never got them."}
            {dropped === messages.length - 1 &&
              "Only the question is left. Now the model does not even know that the dinner is Italian."}
          </p>
          <p className="hint spaced">
            Look at the first answer again: the model could read about the nut allergy and still
            does not mention it. Text in the context window can be used, but there is no guarantee.
            For something this important, check it in code.
          </p>
        </div>
      </div>
      <p className="hint">
        Real answers of Llama 3.2 (3B), recorded for every number of missing messages. Real windows
        are much larger, but the principle is the same.
      </p>
    </div>
  );
}
