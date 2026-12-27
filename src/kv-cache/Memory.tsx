import { useState } from "react";
import { Slider } from "../shared/Slider";
import { bytesPerToken, model } from "./cache";

const LENGTHS = [1000, 2000, 4000, 8000, 16000, 32000, 64000, 128000];

export function Memory() {
  const [place, setPlace] = useState(3);
  const [users, setUsers] = useState(1);
  const gigabytes = (LENGTHS[place] * users * bytesPerToken) / 1e9;

  return (
    <div className="card">
      <p>
        The cache is not free. Llama 3.2 (3B) has to remember{" "}
        <strong>{(bytesPerToken / 2).toLocaleString("en")} numbers for each token</strong>.
      </p>
      <Slider
        id="length"
        label="Tokens in one chat"
        text={LENGTHS[place].toLocaleString("en")}
        value={place}
        min={0}
        max={LENGTHS.length - 1}
        onChange={setPlace}
      />
      <Slider
        id="users"
        label="Chats at the same time"
        value={users}
        min={1}
        max={50}
        onChange={setUsers}
      />
      <p className="big-line" aria-live="polite">
        The cache needs <strong>{gigabytes.toFixed(gigabytes < 10 ? 1 : 0)} GB</strong>. The model
        itself needs {(model.bytes / 1e9).toFixed(1)} GB on my laptop.
      </p>
      <p className="hint">
        Calculated with 2 bytes for each number. This is why long chats with many users need so much
        memory, and why several heads share their keys and values in newer models.
      </p>
    </div>
  );
}
