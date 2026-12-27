import { useState } from "react";
import { Bars } from "../shared/Bars";
import { countParameters, LLAMA } from "./count";

const PARTS = [
  {
    name: "Tokens",
    about: "The text is cut into tokens, and each token gets its number.",
    link: { path: "/tokens/", text: "Tokens" },
  },
  {
    name: "Embedding",
    about:
      "Each number becomes a long list of numbers. In Llama 3.2 (3B), the list has 3,072 entries. From now on, the model only works with these lists.",
    link: { path: "/embeddings/", text: "Embeddings" },
  },
  {
    name: "Attention",
    about:
      "Every token looks at the tokens before it and takes information from the important ones. This is the only place where tokens exchange something. The position of each token is also used here.",
    link: { path: "/attention/", text: "Attention" },
    isRepeated: true,
  },
  {
    name: "Feed-forward",
    about:
      "Now every token works alone. A small network changes its list. Most of the numbers of the model are here, and probably much of what it knows about the world.",
    isRepeated: true,
  },
  {
    name: "Probabilities",
    about:
      "The list of the last token is compared with all 128,256 possible tokens. The best matches get the highest probability, and one of them is chosen.",
    link: { path: "/next-word/", text: "Next word" },
  },
];

const parameters = countParameters();
const total = Object.values(parameters).reduce((sum, count) => sum + count, 0);
const toBar = (label: string, value: number) => ({
  label,
  value,
  text: `${Math.round((value / total) * 100)}%`,
});

export function Parts() {
  const [selected, setSelected] = useState(2);
  const { name, about, link, isRepeated } = PARTS[selected];

  return (
    <div className="card">
      <div className="split">
        <div>
          <ol className="tower" aria-label="Parts of the model">
            {PARTS.map((part, index) => (
              <li key={part.name} className={part.isRepeated ? "repeated" : ""}>
                <button aria-pressed={index === selected} onClick={() => setSelected(index)}>
                  {part.name}
                </button>
              </li>
            ))}
          </ol>
          <p className="hint spaced">
            The two parts with the colored line are one layer. Llama 3.2 (3B) has {LLAMA.layers} of
            them, one after the other.
          </p>
        </div>
        <div aria-live="polite">
          <h3>{name}</h3>
          <p>{about}</p>
          {isRepeated && (
            <p className="spaced">
              The result is <strong>added</strong> to the list, it does not replace it. So nothing
              gets lost, even after many layers. This is called a residual connection.
            </p>
          )}
          {link && (
            <p className="spaced">
              More about it:{" "}
              <a className="link" href={link.path}>
                {link.text}
              </a>
            </p>
          )}
        </div>
      </div>
      <h3>Where are the {(total / 1e9).toFixed(1)} billion numbers?</h3>
      <Bars
        max={total}
        bars={[
          toBar("Feed-forward", parameters.forward),
          toBar("Attention", parameters.attention),
          toBar("Embedding", parameters.embedding),
        ]}
      />
      <p className="hint">
        Calculated for Llama 3.2 (3B). The same embedding is used at the beginning and at the end.
      </p>
    </div>
  );
}
