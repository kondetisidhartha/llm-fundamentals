import { Quiz } from "../shared/Quiz";
import { QUIZ } from "./content";
import { Pieces } from "./Pieces";
import type { Tokenizer } from "./tokenizer";

export function TokensQuiz({ tokenizer }: { tokenizer?: Tokenizer }) {
  if (!tokenizer) return <div className="card">Loading the tokens…</div>;
  const rounds = QUIZ.map(({ text, why }) => ({
    question: text,
    options: ["1", "2", "3", "4", "5"],
    right: String(tokenizer.count(text)),
    why,
    reveal: <Pieces pieces={tokenizer.split(text)} showIds />,
  }));
  return <Quiz rounds={rounds} isBig />;
}
