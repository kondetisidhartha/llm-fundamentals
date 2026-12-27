import { useState } from "react";
import { Choices } from "../shared/Choices";
import { Slider } from "../shared/Slider";
import { toGigabytes } from "./quantize";

const DEVICES = [
  { name: "Phone with 8 GB", memory: 8 },
  { name: "Laptop with 16 GB", memory: 16 },
  { name: "Graphics card with 24 GB", memory: 24 },
  { name: "Server card with 80 GB", memory: 80 },
];
const BITS = [16, 8, 4];
const USABLE = 0.7; // The rest is for the system, the KV cache and other apps

export function Fits() {
  const [bits, setBits] = useState(16);
  const [billions, setBillions] = useState(8);
  const size = toGigabytes(billions * 1e9, bits);

  return (
    <div className="card">
      <Slider
        id="billions"
        label="Size of the model"
        text={`${billions} billion numbers`}
        value={billions}
        min={1}
        max={120}
        onChange={setBillions}
      />
      <h3>Space for one number</h3>
      <Choices
        label="Bits"
        options={BITS.map((value) => ({ value, text: `${value} bits` }))}
        selected={bits}
        onSelect={setBits}
      />
      <p className="big-line" aria-live="polite">
        {billions} billion × {bits} bits ÷ 8 = <strong>{size.toFixed(1)} GB</strong>
      </p>
      <ul className="checks">
        {DEVICES.map(({ name, memory }) => {
          const fits = size <= memory * USABLE;
          return (
            <li key={name} className={fits ? "good" : "bad"}>
              {fits ? "✓" : "✗"} {name}
            </li>
          );
        })}
      </ul>
      <p className="hint">
        I count 70% of the memory, because the system and the KV cache need some too. A real
        example: Llama 3.2 (3B) needs 6.4 GB with 16 bits. The version on my laptop is called Q4_K_M
        and has 2.0 GB. That is about 5 bits for each number, because the more sensitive ones get
        more space.
      </p>
    </div>
  );
}
