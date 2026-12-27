import { Footer, Header } from "../shared/Layout";
import { LEVELS } from "../shared/topics";

export function HomePage() {
  return (
    <>
      <Header sections={LEVELS.map(({ name }) => ({ id: name.toLowerCase(), label: name }))} />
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
        {LEVELS.map(({ name, about, topics }) => (
          <section
            key={name}
            id={name.toLowerCase()}
            aria-labelledby={`${name.toLowerCase()}-title`}
          >
            <h2 id={`${name.toLowerCase()}-title`}>{name}</h2>
            <p className="intro">{about}</p>
            <ul className="topics">
              {topics.map(({ title, about, path }, index) => (
                <li key={title}>
                  {path ? (
                    <a className="topic card" href={path}>
                      <small>{index + 1}</small>
                      <h3>{title}</h3>
                      <p>{about}</p>
                      <span>Start</span>
                    </a>
                  ) : (
                    <div className="topic card planned">
                      <small>Planned</small>
                      <h3>{title}</h3>
                      <p>{about}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
