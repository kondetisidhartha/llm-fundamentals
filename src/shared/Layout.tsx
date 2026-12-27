type Section = { id: string; label: string };

export function Header({ sections = [] }: { sections?: Section[] }) {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="home" href="/">
          LLM Fundamentals
        </a>
        <nav aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bar">
      <div className="wrap">
        <span>Built by Sidhartha Kondeti</span>
        <a href="https://github.com/kondetisidhartha/llm-fundamentals">Code</a>
      </div>
    </footer>
  );
}
