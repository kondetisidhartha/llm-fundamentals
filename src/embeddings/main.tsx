import code from "../../python/embeddings.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { OwnNumbers } from "./OwnNumbers";
import recorded from "./recorded.json";
import { Search } from "./Search";
import { WordMap } from "./WordMap";

show(
  <TopicPage
    path="/embeddings/"
    headline={
      <>
        Meaning, written as <mark>numbers</mark>
      </>
    }
    lead="An embedding is a list of numbers for the meaning of a text. Texts that mean something similar get similar numbers."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is an embedding?",
        content: (
          <>
            <div className="text">
              <p>
                The number of a token says nothing about its meaning: “cat” and “kitten” could be
                9059 and 120. So a model needs a second kind of number. An{" "}
                <strong>embedding</strong> describes a text with a long list of them, like
                coordinates on a map. Words with a similar meaning end up{" "}
                <strong>close to each other</strong>.
              </p>
              <p>
                Nobody writes these numbers by hand. The model learns them from text: “cat” and
                “kitten” appear in similar sentences, so their numbers become similar. The same
                works for whole sentences. Small models use a few hundred numbers for each text, and
                large ones use thousands.
              </p>
              <p>
                To compare two texts, you check if their lists point in the same direction. This is
                called <strong>cosine similarity</strong>. It is the basis of search by meaning and
                of RAG: “annual leave” can find “paid holiday”, although they share no word.
              </p>
            </div>
            <p className="stage numbers-list">
              “cat” = [{recorded.example.slice(0, 14).join(", ")}, … and{" "}
              {recorded.example.length - 14} more]
            </p>
          </>
        ),
      },
      { id: "play", label: "Play", title: "A map of words", content: <WordMap /> },
      {
        id: "guess",
        label: "Guess",
        title: "Which words are close?",
        content: <Quiz rounds={ROUNDS} />,
      },
      {
        id: "search",
        label: "Search",
        title: "Find it without the right word",
        content: <Search />,
      },
      { id: "build", label: "Build", title: "Make your own embedding", content: <OwnNumbers /> },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
