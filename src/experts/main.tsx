import code from "../../python/experts.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { Compare } from "./Compare";
import { QUESTIONS, ROUNDS } from "./content";
import { Team } from "./Team";

show(
  <TopicPage
    path="/experts/"
    headline={
      <>
        Many experts, only a <mark>few</mark> at work
      </>
    }
    lead="A mixture of experts is one large model that uses just a small part of itself for each token."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is a mixture of experts?",
        content: (
          <div className="text">
            <p>
              A larger model knows more, but it is slower, because every token goes through all its
              numbers. A <strong>mixture of experts</strong> (MoE) avoids that. The feed-forward
              part of a <a href="/transformer/">layer</a> is replaced by several smaller ones, the
              experts.
            </p>
            <p>
              Think of a hospital. It has many doctors, but you do not visit all of them. At the
              entrance somebody sends you to the right one or two. In the model, this is the{" "}
              <strong>router</strong>. It decides again for each token and in each layer.
            </p>
            <p>
              The word “expert” is a bit misleading. Nobody gives them a topic, they find their own
              way to share the work. And all of them have to be in the building:{" "}
              <strong>you save calculations, not memory</strong>.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Train a team of experts", content: <Team /> },
      { id: "compare", label: "Compare", title: "Two real models", content: <Compare /> },
      {
        id: "guess",
        label: "Guess",
        title: "What is true?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
