import { useMemo, useState } from "react";
import type { TopicName } from "../fine-tuning/experiment";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { Slider } from "../shared/Slider";
import { preTrain } from "../training/data";
import { writeNames } from "../training/model";
import { createRandom } from "../training/random";
import { countNumbers, STEPS, trainAdapter } from "./lora";

type Used = TopicName | "none";
const RANKS = [1, 2, 4, 8];

export function Adapters() {
  const [used, setUsed] = useState<Used>("none");
  const [rank, setRank] = useState(4);
  const [step, setStep] = useState(30);
  const model = useMemo(preTrain, []);
  const adapters = useMemo(
    () => ({
      regions: trainAdapter(model, rank, "regions"),
      dinosaurs: trainAdapter(model, rank, "dinosaurs"),
    }),
    [model, rank],
  );
  const active = used === "none" ? null : adapters[used];
  const names = writeNames(active ? active.models[step] : model, 7, createRandom(7));
  const losses = active ?? adapters.regions;
  const place = active ? step : 0; // Before the first step, the adapter changes nothing

  return (
    <div className="card">
      <p>
        One model that knows countries, and two small adapters. The 2,187 numbers of the model{" "}
        <strong>never change</strong>. Switch between the adapters and watch the names.
      </p>
      <h3>Which adapter is on?</h3>
      <Choices
        label="Adapter"
        options={[
          { value: "none", text: "None" },
          { value: "regions", text: "Regions" },
          { value: "dinosaurs", text: "Dinosaurs" },
        ]}
        selected={used}
        onSelect={setUsed}
      />
      <p className="stage" aria-live="polite">
        {names.join(", ")}
      </p>
      <div className="split">
        <div>
          <h3>Size of the adapter (rank)</h3>
          <Choices
            label="Rank"
            options={RANKS.map((value) => ({ value, text: String(value) }))}
            selected={rank}
            onSelect={setRank}
          />
          <p className="spaced">
            <strong>{countNumbers(rank).toLocaleString("en")}</strong> extra numbers for each
            adapter.
          </p>
          <Slider
            id="steps"
            label="Steps of training"
            value={step}
            min={0}
            max={STEPS}
            onChange={setStep}
          />
        </div>
        <div>
          <h3>How wrong it is</h3>
          <Bars
            max={4}
            bars={[
              {
                label: `New ${used === "none" ? "regions" : used}`,
                value: losses.newTopic[place],
                text: losses.newTopic[place].toFixed(2),
              },
              {
                label: "New countries",
                value: losses.oldTopic[place],
                text: losses.oldTopic[place].toFixed(2),
              },
            ]}
          />
          <p className="spaced">
            {used === "none"
              ? "Without an adapter, this is the original model. Now switch on the dinosaurs."
              : "With the adapter, countries get worse. But nothing is lost: switch it off, and the old model is back."}
          </p>
        </div>
      </div>
      <p className="hint">
        Real training in your browser. For such a tiny model the adapters are not really small. The
        advantage comes with large tables, as you can see below.
      </p>
    </div>
  );
}
