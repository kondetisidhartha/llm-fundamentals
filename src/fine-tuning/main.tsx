import code from "../../python/fine_tuning.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { CheckData } from "./CheckData";
import { QUESTIONS, ROUNDS } from "./content";
import { Teach } from "./Teach";

show(
  <TopicPage
    path="/fine-tuning/"
    headline={
      <>
        Don’t start from zero, <mark>continue</mark>
      </>
    }
    lead="Fine-tuning takes a finished model and trains it a little more, with your own examples."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is fine-tuning?",
        content: (
          <div className="text">
            <p>
              Training a large model from zero costs millions. But a trained model already knows
              language. With <strong>fine-tuning</strong>, you continue its training with a small
              set of examples. It is like an experienced cook who learns the recipes of a new
              restaurant: nobody has to explain what a pan is.
            </p>
            <p>
              Fine-tuning is good at teaching <strong>behaviour</strong>: a style, a format or one
              narrow task. It is not good at teaching <strong>facts</strong>. The model does not
              store them reliably, cannot name a source, and you have to train again when something
              changes.
            </p>
            <p>
              It also has a price. You need clean examples and a test, and the model can{" "}
              <strong>forget</strong> what it knew before. So try a better prompt first, then RAG,
              and only then fine-tuning.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Teach a model something new", content: <Teach /> },
      { id: "data", label: "Data", title: "Find the bad examples", content: <CheckData /> },
      {
        id: "guess",
        label: "Guess",
        title: "Prompt, RAG or fine-tuning?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
