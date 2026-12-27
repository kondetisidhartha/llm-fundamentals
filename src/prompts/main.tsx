import code from "../../python/prompts.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { Builder } from "./Builder";
import { QUESTIONS, ROUNDS } from "./content";
import { Roles } from "./Roles";

show(
  <TopicPage
    path="/prompts/"
    headline={
      <>
        A good prompt leaves nothing to <mark>guess</mark>
      </>
    }
    lead="The model cannot ask you what you meant. It continues with the most likely idea, and that is often not yours."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is a prompt?",
        content: (
          <div className="text">
            <p>
              A <strong>prompt</strong> is everything you send to a model: your question, the rules,
              the text it should work on, and examples. The model continues this text in a likely
              way. So a vague prompt gets an average answer, and a clear one gets an answer that
              fits.
            </p>
            <p>
              Imagine a new colleague who is smart but knows nothing about your company. You would
              say <strong>what to do, who it is for, and how the result should look</strong>, and
              you would show an example. The same four things help a model: task, context, format
              and example.
            </p>
            <p>
              But a prompt is not magic. It cannot add knowledge that the model does not have, and
              it cannot guarantee anything. In a real app, the prompt is one half.{" "}
              <strong>The other half is code that checks the answer.</strong>
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Build a prompt, part by part", content: <Builder /> },
      { id: "roles", label: "Roles", title: "Who says what?", content: <Roles /> },
      {
        id: "guess",
        label: "Guess",
        title: "Choose the better one",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
