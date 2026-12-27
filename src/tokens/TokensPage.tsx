import type { ReactNode } from "react";
import code from "../../python/tokens.py?raw";
import { Interview } from "./Interview";
import { Languages } from "./Languages";
import { MergeMachine } from "./MergeMachine";
import { Pieces } from "./Pieces";
import { Playground } from "./Playground";
import { Quiz } from "./Quiz";
import { Strawberry } from "./Strawberry";
import { useTokenizer } from "./useTokenizer";

const SECTIONS = [
  ["play", "Play"],
  ["guess", "Guess"],
  ["build", "Build"],
  ["compare", "Compare"],
  ["strawberry", "Strawberry"],
  ["interview", "Interview"],
];

export function TokensPage() {
  const { tokenizer, hasFailed } = useTokenizer("o200k_base");
  const title = "LLMs don't read words";
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <strong>LLM Fundamentals</strong>
          <nav aria-label="Sections">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="hero">
        <div className="wrap">
          <p>Topic 1: Tokens</p>
          <h1 aria-label={title}>
            {tokenizer ? <Pieces pieces={tokenizer.split(title)} showIds /> : title}
          </h1>
          <p className="lead">
            They read <strong>tokens</strong>: small pieces of text, each with a number. The numbers
            above are the real ones, and they are all that the model gets.
          </p>
        </div>
      </div>

      <main className="wrap">
        {hasFailed && (
          <p role="alert" className="card">
            The list of tokens could not be loaded. Please check your connection and reload the
            page.
          </p>
        )}
        <Section id="play" title="See your own text as tokens">
          <Playground tokenizer={tokenizer} />
        </Section>
        <Section id="guess" title="How many tokens? Take a guess">
          <Quiz tokenizer={tokenizer} />
        </Section>
        <Section id="build" title="Build your own tokenizer">
          <MergeMachine />
        </Section>
        <Section id="compare" title="The same sentence can cost more">
          <Languages />
        </Section>
        <Section id="strawberry" title="Now you are the model">
          <Strawberry tokenizer={tokenizer} />
        </Section>
        <Section id="interview" title="For the interview">
          <Interview />
          <h3>The same in Python</h3>
          <pre>
            <code>{code}</code>
          </pre>
        </Section>
      </main>

      <footer className="bar">
        <div className="wrap">
          <span>Built by Sidhartha Kondeti</span>
          <a href="https://github.com/kondetisidhartha/llm-fundamentals">Code</a>
        </div>
      </footer>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}
