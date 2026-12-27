import type { Piece } from "./tokenizer";

const COLORS = 5;

/** Spaces and line breaks belong to tokens too, so they need to be visible. */
const makeVisible = (text: string) =>
  text.replace(/ /g, "·").replace(/\n/g, "↵\n").replace(/\t/g, "→");

export function Pieces({ pieces, showIds = false }: { pieces: Piece[]; showIds?: boolean }) {
  return (
    <span className={`pieces ${showIds ? "with-ids" : ""}`}>
      {pieces.map(({ text, ids }, index) => (
        <span
          key={index}
          className={`piece color-${index % COLORS}`}
          title={`${ids.length > 1 ? `${ids.length} tokens` : "Token"}: ${ids.join(", ")}`}
        >
          {makeVisible(text)}
          {showIds && <small>{ids.join(" ")}</small>}
        </span>
      ))}
    </span>
  );
}
