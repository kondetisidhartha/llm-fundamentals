import code from "../../python/evaluation.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { HowMany } from "./HowMany";
import { Judge } from "./Judge";
import { Tester } from "./Tester";

show(
  <TopicPage
    path="/evaluation/"
    headline={
      <>
        “Looks good” is not a <mark>result</mark>
      </>
    }
    lead="A model is never right all the time. Evaluation tells you how often it is, and if your last change made it better or worse."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is evaluation?",
        content: (
          <div className="text">
            <p>
              You change a prompt, try three questions, and it looks better. But maybe ten other
              answers just became worse. <strong>Evaluation</strong> means: test the app with many
              examples, count the right answers, and compare the number before and after a change.
            </p>
            <p>
              You need three things: <strong>examples</strong> from real life,{" "}
              <strong>the right answers</strong>, and <strong>a check</strong>. Code is the best
              check if the answer is clear. For free text, another model can judge. And for the
              difficult cases, you still need people.
            </p>
            <p>
              The check can be wrong too. A strict one fails good answers, and a kind one accepts
              bad ones. So read the answers yourself, at least some of them.{" "}
              <strong>The number tells you how good it is, the mistakes tell you why.</strong>
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Which prompt is better?", content: <Tester /> },
      { id: "judge", label: "Judge", title: "Can a model judge a model?", content: <Judge /> },
      { id: "many", label: "How many", title: "Is that enough tests?", content: <HowMany /> },
      {
        id: "guess",
        label: "Guess",
        title: "Who should check this?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    project={{
      name: "Smart Data Import",
      about:
        "it matches the columns of messy files. I tested it with 90 columns, and 88 were right.",
      url: "https://smart-data-import.vercel.app",
    }}
    questions={QUESTIONS}
    code={code}
  />,
);
