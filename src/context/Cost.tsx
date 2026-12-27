import { useState } from "react";
import { Bars } from "../shared/Bars";
import { countSentTokens } from "./window";

const SIZE = 50;

export function Cost() {
  const [count, setCount] = useState(20);
  const written = count * SIZE;
  const sent = countSentTokens(count, SIZE);

  return (
    <div className="card">
      <p>
        A model has no memory between two requests. So a chat app sends{" "}
        <strong>all earlier messages</strong> again, every time.
      </p>
      <label htmlFor="count" className="slider">
        Messages in the chat, {SIZE} tokens each <strong>{count}</strong>
      </label>
      <input
        id="count"
        type="range"
        min="1"
        max="100"
        value={count}
        onChange={(event) => setCount(Number(event.target.value))}
      />
      <Bars
        bars={[
          { label: "Written", value: written, text: written.toLocaleString("en") },
          { label: "Sent to the model", value: sent, text: sent.toLocaleString("en") },
        ]}
      />
      <p className="big-line">
        You pay for <strong>{(sent / written).toFixed(1)}×</strong> as many tokens as were written.
      </p>
      <p className="hint">
        To keep it simple, this counts one request for every message. Long chats become slow and
        expensive, even if each message is short. Many providers offer a lower price for the part
        that stays the same (prompt caching).
      </p>
    </div>
  );
}
