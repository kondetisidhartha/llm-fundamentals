import type { ReactNode } from "react";
import { Interview, type Question } from "./Interview";
import { Footer, Header } from "./Layout";
import { describePlace, TOPICS } from "./topics";

type Section = { id: string; label: string; title: string; content: ReactNode };

type Props = {
  path: string;
  headline: ReactNode;
  headlineText?: string; // For screen readers, if the headline is not plain text
  lead: ReactNode;
  sections: Section[];
  questions: Question[];
  code: string;
  project?: { name: string; about: string; url: string }; // My own project about this topic
};

/** Every topic has the same order: explanation, things to try, interview questions and Python. */
export function TopicPage(props: Props) {
  const { path, headline, headlineText, lead, questions, code, project } = props;
  const place = TOPICS.findIndex((topic) => topic.path === path);
  const [previous, next] = [TOPICS[place - 1], TOPICS[place + 1]];
  const interview: Section = {
    id: "interview",
    label: "Interview",
    title: "For the interview",
    content: (
      <>
        <Interview questions={questions} />
        {project && (
          <>
            <h3>Where I used this</h3>
            <p>
              <a className="link" href={project.url}>
                {project.name}
              </a>
              : {project.about}
            </p>
          </>
        )}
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
          <p>{describePlace(path)}</p>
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
