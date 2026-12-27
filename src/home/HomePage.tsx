import { Footer, Header } from "../Layout";

const TOPICS = [
  {
    title: "Tokens",
    about:
      "How a model reads your text, and why the same sentence can cost more in another language.",
    path: "/tokens/",
  },
];

const PLANNED = [
  { title: "Next word", about: "How a model chooses the next word, and what temperature changes." },
  { title: "Embeddings", about: "How numbers can hold the meaning of a word." },
  { title: "Attention", about: "How a model finds out which words belong together." },
  { title: "Context window", about: "What a model can keep in mind, and what drops out." },
];

export function HomePage() {
  return (
    <>
      <Header />
      <div className="hero">
        <div className="wrap">
          <h1>How do large language models work?</h1>
          <p className="lead">
            A large language model (LLM) writes text by predicting what comes next, one small piece
            at a time. That sounds simple, but a few ideas make it possible. Here you can play with
            them, one topic at a time: read a short explanation, try it yourself, and test what you
            have learned.
          </p>
        </div>
      </div>
      <main className="wrap">
        <section aria-labelledby="topics-title">
          <h2 id="topics-title">Topics</h2>
          <ul className="topics">
            {TOPICS.map(({ title, about, path }, index) => (
              <li key={title}>
                <a className="topic card" href={path}>
                  <small>Topic {index + 1}</small>
                  <h3>{title}</h3>
                  <p>{about}</p>
                  <span>Start</span>
                </a>
              </li>
            ))}
            {PLANNED.map(({ title, about }) => (
              <li key={title}>
                <div className="topic card planned">
                  <small>Planned</small>
                  <h3>{title}</h3>
                  <p>{about}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
