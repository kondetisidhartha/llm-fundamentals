import code from "../../python/next_word.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Predictions } from "./Predictions";
import { Story } from "./Story";
import { TinyModel } from "./TinyModel";

show(
  <TopicPage
    path="/next-word/"
    headline={
      <>
        An LLM has one job: the next <mark>word</mark>
      </>
    }
    lead="It does not look up an answer. It gives every possible next token a probability, and then one of them is chosen."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "How does a model write?",
        content: (
          <div className="text">
            <p>
              During training, a model reads a huge amount of text and learns one thing: which token
              usually comes next. When you ask it something, it calculates a{" "}
              <strong>probability</strong> for every token it knows. After “The cat sat on the”, the
              token “mat” gets a high one, and “purple” gets almost nothing.
            </p>
            <p>
              Then one token has to be chosen. This step is called <strong>sampling</strong>. With{" "}
              <strong>temperature</strong>, you decide how much chance is allowed: at 0, the most
              likely token always wins, and higher values make rare tokens more likely.{" "}
              <strong>Top-p</strong> removes the unlikely ones completely.
            </p>
            <p>
              The chosen token is added to the text, and everything starts again. This explains two
              things: the same question can get different answers, and a model can write something
              wrong that sounds right.{" "}
              <strong>It looks for a likely text, not for a true one.</strong>
            </p>
          </div>
        ),
      },
      {
        id: "play",
        label: "Play",
        title: "Change the temperature",
        content: <Predictions />,
      },
      { id: "write", label: "Write", title: "Write a sentence with the model", content: <Story /> },
      {
        id: "guess",
        label: "Guess",
        title: "What would you set?",
        content: <Quiz rounds={ROUNDS} />,
      },
      {
        id: "build",
        label: "Build",
        title: "Build the smallest language model",
        content: <TinyModel />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
