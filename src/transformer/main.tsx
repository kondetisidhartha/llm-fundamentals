import code from "../../python/transformer.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Layers } from "./Layers";
import { Parts } from "./Parts";

show(
  <TopicPage
    path="/transformer/"
    headline={
      <>
        The same <mark>layer</mark>, again and again
      </>
    }
    lead="A transformer is the design behind today’s language models. It has only a few different parts, and it repeats them many times."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is a transformer?",
        content: (
          <div className="text">
            <p>
              You already know most of it. A text becomes tokens, and each token becomes a list of
              numbers. Then the list goes through many <strong>layers</strong>. Every layer has the
              same two parts, and at the end there is a probability for each possible next token.
            </p>
            <p>
              Imagine a meeting that is repeated many times. First everybody talks to each other:
              this is <strong>attention</strong>. Then everybody goes back to the desk and thinks
              alone: this is the <strong>feed-forward</strong> part. After each round, everybody
              adds something to their notes.
            </p>
            <p>
              Before 2017, most models read a text word by word. A transformer looks at all words{" "}
              <strong>at the same time</strong>. That fits graphics cards very well, so people could
              train much larger models with much more text.
            </p>
          </div>
        ),
      },
      { id: "parts", label: "Parts", title: "Look inside", content: <Parts /> },
      { id: "play", label: "Play", title: "One word, layer by layer", content: <Layers /> },
      {
        id: "guess",
        label: "Guess",
        title: "Which part is it?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
