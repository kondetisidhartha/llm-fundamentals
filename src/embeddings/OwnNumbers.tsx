import { useState } from "react";
import { Bars } from "../shared/Bars";
import { ANIMALS, findClosest } from "./animals";

export function OwnNumbers() {
  const [size, setSize] = useState(6);
  const [tameness, setTameness] = useState(2);
  const closest = findClosest([size, tameness]);

  return (
    <div className="card">
      <p>
        Imagine an embedding with only two numbers: <strong>size</strong> and{" "}
        <strong>tameness</strong>. Describe an animal, for example a wolf, and see what it is
        closest to.
      </p>
      <div className="split">
        <div>
          <label htmlFor="size" className="slider">
            Size <strong>{size}</strong>
          </label>
          <input
            id="size"
            type="range"
            min="0"
            max="10"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
          />
          <label htmlFor="tameness" className="slider">
            Tameness <strong>{tameness}</strong>
          </label>
          <input
            id="tameness"
            type="range"
            min="0"
            max="10"
            value={tameness}
            onChange={(event) => setTameness(Number(event.target.value))}
          />
          <p className="stage">
            Your animal is{" "}
            <strong>
              [{size}, {tameness}]
            </strong>
          </p>
        </div>
        <Bars
          bars={closest.map(({ name, distance }) => ({
            label: `${name} [${ANIMALS[name].join(", ")}]`,
            value: 14.2 - distance,
            text: distance.toFixed(1),
          }))}
          max={14.2}
        />
      </div>
      <p className="hint">
        The number is the distance, so smaller means closer. A real model uses hundreds of numbers
        and finds them by itself during training. Nobody names them, so you cannot point to “the
        number for size”.
      </p>
    </div>
  );
}
