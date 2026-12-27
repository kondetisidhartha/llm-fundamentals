import code from "../../python/rag.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Cutter } from "./Cutter";
import { Pipeline } from "./Pipeline";

show(
  <TopicPage
    path="/rag/"
    headline={
      <>
        First <mark>look it up</mark>, then answer
      </>
    }
    lead="A model does not know your documents. RAG finds the right passages and gives them to the model together with the question."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is RAG?",
        content: (
          <div className="text">
            <p>
              An exam without books: you answer from memory, and sometimes you guess. An exam with
              books: you look up the page and answer from it. <strong>RAG</strong> is the second
              one. The letters mean <strong>retrieval-augmented generation</strong>, in simple
              words: search first, then write.
            </p>
            <p>
              The documents are cut into pieces, and every piece gets an{" "}
              <a href="/embeddings/">embedding</a>. When somebody asks a question, the app finds the
              pieces with the closest meaning and puts them into the prompt. The model only has to
              read a few lines and answer.
            </p>
            <p>
              The model itself does not change. So you can update a document, and the next answer is
              up to date. And you can <strong>show the source</strong>. But if the search finds the
              wrong pieces, even the best model gives a wrong answer.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "With and without the handbook", content: <Pipeline /> },
      { id: "cut", label: "Cut", title: "Cut a document into pieces", content: <Cutter /> },
      {
        id: "guess",
        label: "Guess",
        title: "Which part is the problem?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    project={{
      name: "Ask Your Documents",
      about: "upload a PDF and get answers with the page where they come from.",
      url: "https://ask-your-documents-virid.vercel.app",
    }}
    questions={QUESTIONS}
    code={code}
  />,
);
