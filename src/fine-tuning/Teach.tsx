import { useMemo, useState } from "react";
import { Chart } from "../shared/Chart";
import { Choices } from "../shared/Choices";
import { Slider } from "../shared/Slider";
import { createModel, write } from "../training/model";
import { preTrain } from "../training/data";
import { createRandom } from "../training/random";
import { fineTune, STEPS, TOPICS, type TopicName } from "./experiment";

export function Teach() {
  const [topic, setTopic] = useState<TopicName>("regions");
  const [step, setStep] = useState(0);
  const trained = useMemo(preTrain, []);
  const { fromTrained, fromZero } = useMemo(
    () => ({ fromTrained: fineTune(trained, topic), fromZero: fineTune(createModel(), topic) }),
    [trained, topic],
  );
  const random = createRandom(7);
  const names = Array.from({ length: 7 }, () => write(fromTrained.models[step], random));

  return (
    <div className="card">
      <p>
        This is the small model from the <a href="/training/">Training</a> page. It already knows
        the names of countries. Now it gets a few names of something new.
      </p>
      <h3>What should it learn?</h3>
      <Choices
        label="New topic"
        options={[
          { value: "regions", text: "Regions, such as Bavaria (similar)" },
          { value: "dinosaurs", text: "Dinosaurs (very different)" },
        ]}
        selected={topic}
        onSelect={(value) => {
          setTopic(value);
          setStep(0);
        }}
      />
      <Slider
        id="step"
        label="Steps of fine-tuning"
        value={step}
        min={0}
        max={STEPS}
        onChange={setStep}
      />
      <div className="split">
        <div>
          <h3>How wrong it is with new {topic}</h3>
          <Chart
            lines={[
              { name: "Started with the trained model", values: fromTrained.newTopic },
              { name: "Started from zero", values: fromZero.newTopic },
            ]}
            steps={STEPS}
            highest={4}
            marked={step}
          />
        </div>
        <div>
          <h3>How wrong it is with countries</h3>
          <Chart
            lines={[{ name: "The trained model", values: fromTrained.oldTopic }]}
            steps={STEPS}
            highest={4}
            marked={step}
          />
        </div>
      </div>
      <h3>What the fine-tuned model writes</h3>
      <p className="stage">{names.join(", ")}</p>
      <div className="split notes">
        <p>
          <strong>Learning:</strong>{" "}
          {topic === "regions"
            ? "Regions have similar endings as countries, so the trained model has a clear head start. The one from zero never catches up."
            : "Countries do not help much with dinosaurs. After a few steps, both are almost the same."}
        </p>
        <p>
          <strong>Forgetting:</strong> Move the slider to the right and look at the second chart.
          The model gets worse at countries, because the same numbers are used for both. This is
          called catastrophic forgetting.
        </p>
      </div>
      <p className="hint">
        Real training in your browser with {TOPICS[topic].length} names. Every third one is only
        used for the test.
      </p>
    </div>
  );
}
