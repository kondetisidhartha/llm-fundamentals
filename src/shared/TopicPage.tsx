import type { ReactNode } from "react";
import { Interview, type Question } from "./Interview";
import { Footer, Header } from "./Layout";
import { READY } from "./topics";

type Section = { id: string; label: string; title: string; content: ReactNode };

type Props = {
  path: string;
  headline: ReactNode;
  headlineText?: string; // For screen readers, if the headline is not plain text
  lead: ReactNode;
  sections: Section[];
  questions: Question[];
  code: string;
};

/** Every topic has the same order: explanation, things to try, interview questions and Python. */
export function TopicPage(props: Props) {
  const { path, headline, headlineText, lead, questions, code } = props;
  const place = READY.findIndex((topic) => topic.path === path);
  const [previous, next] = [READY[place - 1], READY[place + 1]];
  const interview: Section = {
    id: "interview",
    label: "Interview",
    title: "For the interview",
    content: (
      <>
        <Interview questions={questions} />
        <h3>The same in Python</h3>
        <pre>
          <code>{code}</code>
        </pre>
      </>
    ),
  };
  const sections = [...props.sections, interview];

  return (
    <>
      <Header sections={sections} />
      <div className="hero">
        <div className="wrap">
          <p>
            Basic {place + 1}: {READY[place].title}
          </p>
          <h1 aria-label={headlineText}>{headline}</h1>
          <p className="lead">{lead}</p>
        </div>
      </div>
      <main className="wrap">
        {sections.map(({ id, title, content }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            {content}
          </section>
        ))}
        <nav className="more" aria-label="Other topics">
          {previous ? <a href={previous.path}>← {previous.title}</a> : <a href="/">← All topics</a>}
          {next ? <a href={next.path}>{next.title} →</a> : <a href="/">All topics →</a>}
        </nav>
      </main>
      <Footer />
    </>
  );
}
