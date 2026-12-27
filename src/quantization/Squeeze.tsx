import { useMemo, useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { preTrain, UNSEEN } from "../training/data";
import { getLoss, writeNames } from "../training/model";
import { createRandom } from "../training/random";
import { quantize } from "./quantize";

const FULL = 64;
const BITS = [FULL, 8, 6, 4, 3, 2];

export function Squeeze() {
  const [bits, setBits] = useState(FULL);
  const versions = useMemo(() => {
    const model = preTrain();
    return BITS.map((count) => {
      const numbers = count === FULL ? model : quantize(model, count);
      return {
        bits: count,
        numbers,
        loss: getLoss(numbers, UNSEEN),
        different: new Set(numbers).size,
        names: writeNames(numbers, 7, createRandom(7)),
      };
    });
  }, []);
  const { numbers, different, names } = versions.find((version) => version.bits === bits)!;
  // The numbers for the letters a to h after an “i”
  const start = (2 * 27 + 9) * 27 + 1;

  return (
    <div className="card">
      <p>
        This is the small model from the <a href="/training/">Training</a> page that invents names
        of countries. Now each of its 2,187 numbers gets less space. When does it break?
      </p>
      <h3>Space for one number</h3>
      <Choices
        label="Bits"
        options={BITS.map((value) => ({ value, text: `${value} bits` }))}
        selected={bits}
        onSelect={setBits}
      />
      <div className="split">
        <div>
          <h3>Eight of the numbers</h3>
          <p className="stage numbers-list">
            {[...numbers.slice(start, start + 8)]
              .map((number) => (number + 0).toFixed(3))
              .join(", ")}
          </p>
          <p>
            The whole model uses <strong>{different.toLocaleString("en")}</strong> different values.
          </p>
        </div>
        <div>
          <h3>What it writes</h3>
          <p className="stage" aria-live="polite">
            {names.join(", ")}
          </p>
        </div>
      </div>
      <h3>How wrong it is with new countries</h3>
      <Bars
        bars={versions.map((version) => ({
          label: `${version.bits} bits`,
          value: version.loss,
          text: version.loss.toFixed(2),
          isMuted: version.bits !== bits,
        }))}
      />
      <p className="hint">
        With 4 bits, the model is as good as before, although it is 16 times smaller. With 3 bits it
        gets a little worse, and with 2 bits it falls apart: only three values are left. Large
        models show the same pattern, but the exact limit depends on the model and the method.
      </p>
    </div>
  );
}
