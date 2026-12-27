import code from "../../python/lora.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { Adapters } from "./Adapters";
import { QUESTIONS, ROUNDS } from "./content";
import { Savings } from "./Savings";

show(
  <TopicPage
    path="/lora/"
    headline={
      <>
        Leave the model alone, add a <mark>small part</mark>
      </>
    }
    lead="LoRA is the cheap way of fine-tuning. The model does not change at all, you only train a small adapter."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is LoRA?",
        content: (
          <div className="text">
            <p>
              Normal <a href="/fine-tuning/">fine-tuning</a> changes all numbers of a model. For a
              large model you need a lot of memory, and the result is a second model of the same
              size. <strong>LoRA</strong> freezes the model and trains a small addition next to it,
              called an <strong>adapter</strong>.
            </p>
            <p>
              Think of a camera. You do not build a new one for each photo, you put a different{" "}
              <strong>filter</strong> on the lens. It is small and cheap, and you can take it off
              again. In the same way, one model can have an adapter for law, one for medicine and
              one for your company.
            </p>
            <p>
              The trick is in the name: <strong>low-rank adaptation</strong>. The change of a huge
              table is written as two narrow tables. Together they often have less than 2% of the
              numbers, and for many tasks that is enough.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Switch adapters on and off", content: <Adapters /> },
      { id: "savings", label: "Size", title: "How small is it?", content: <Savings /> },
      { id: "guess", label: "Guess", title: "What fits?", content: <Quiz rounds={ROUNDS} /> },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
