import code from "../../python/training.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Loss } from "./Loss";
import { Stages } from "./Stages";
import { Trainer } from "./Trainer";

show(
  <TopicPage
    path="/training/"
    headline={
      <>
        Guess, compare, <mark>correct</mark>, repeat
      </>
    }
    lead="Nobody writes rules for a language model. It learns from its own mistakes, one small step at a time."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "How does a model learn?",
        content: (
          <div className="text">
            <p>
              A model is a huge set of numbers, called <strong>parameters</strong> or weights. At
              the beginning they mean nothing, and the model writes nonsense. Then it reads text and
              guesses each next token. The text already contains the right answer, so the model can
              check itself.
            </p>
            <p>
              The <strong>loss</strong> says how wrong the guess was. Now every number is changed a
              tiny bit, in the direction that makes the loss smaller. This is called{" "}
              <strong>gradient descent</strong>. It is like walking down a hill in the fog: you only
              feel which way is down, and take a small step.
            </p>
            <p>
              After billions of steps, the numbers hold grammar, facts and patterns. But a model can
              also learn its examples by heart. So you always test it with{" "}
              <strong>text that it has never seen</strong>.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Train a model right here", content: <Trainer /> },
      { id: "loss", label: "Loss", title: "How wrong was the guess?", content: <Loss /> },
      {
        id: "guess",
        label: "Guess",
        title: "What is going on?",
        content: <Quiz rounds={ROUNDS} />,
      },
      { id: "stages", label: "Stages", title: "From text to assistant", content: <Stages /> },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
