import code from "../../python/feedback.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Methods } from "./Methods";
import { Vote } from "./Vote";

show(
  <TopicPage
    path="/feedback/"
    headline={
      <>
        You get what you <mark>reward</mark>
      </>
    }
    lead="After the training, people tell the model which answers they prefer. It learns quickly, but not always what they meant."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "How does a model learn from feedback?",
        content: (
          <div className="text">
            <p>
              A model that has only read the internet can write anything: helpful, rude or wrong. It
              is hard to write a rule for a “good answer”. But it is easy to look at two answers and
              say <strong>which one is better</strong>. Thousands of these votes show the model what
              people like.
            </p>
            <p>
              The training makes the better answer more likely and the worse one less likely. It is
              like training a dog: you do not explain the rules, you <strong>reward</strong> what
              you want to see again.
            </p>
            <p>
              But a dog also learns that barking brings attention. A model finds shortcuts as well.
              It does not know what you meant, it only knows <strong>what got the reward</strong>.
              So the hard part is not the training, it is choosing the right reward.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Teach a model your taste", content: <Vote /> },
      { id: "methods", label: "Methods", title: "Who gives the feedback?", content: <Methods /> },
      {
        id: "guess",
        label: "Guess",
        title: "What will it learn?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
