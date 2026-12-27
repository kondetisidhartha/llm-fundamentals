import code from "../../python/attention.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { ByHand } from "./ByHand";
import { QUESTIONS, ROUNDS } from "./content";
import { Explorer } from "./Explorer";
import { LookBack } from "./LookBack";

show(
  <TopicPage
    path="/attention/"
    headline={
      <>
        Every word <mark>looks</mark> at the others
      </>
    }
    lead="A word alone has no clear meaning. Attention is how a model finds out which other words matter for it."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is attention?",
        content: (
          <div className="text">
            <p>
              Is a “bank” a place for money or the side of a river? You look at the words around it,
              and you know. A model does the same. With <strong>attention</strong>, every token
              looks at the other tokens and takes something from the ones that matter. After that,
              the numbers for “bank” also contain a bit of “river”.
            </p>
            <p>
              Each token has a question (<strong>query</strong>), a label (<strong>key</strong>) and
              something to give (<strong>value</strong>). The question is compared with all labels.
              The better they fit, the more is taken from that token. It is like a search in a
              library, but you get a mix of all books instead of one.
            </p>
            <p>
              This happens many times: several <strong>heads</strong> look for different things at
              the same time, and many layers follow each other. The idea became famous in 2017 with
              the paper “Attention Is All You Need”, and today’s language models are built on it.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "See where a model looks", content: <Explorer /> },
      {
        id: "guess",
        label: "Guess",
        title: "Think like attention",
        content: <Quiz rounds={ROUNDS} />,
      },
      { id: "build", label: "Build", title: "Calculate it yourself", content: <ByHand /> },
      { id: "back", label: "Look back", title: "Who may see what?", content: <LookBack /> },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
