import { useState } from "react";
import { LANGUAGES } from "./content";
import type { TokenizerName } from "./tokenizer";
import { useTokenizer } from "./useTokenizer";

const VERSIONS: { name: TokenizerName; label: string }[] = [
  { name: "cl100k_base", label: "GPT-4 (2023)" },
  { name: "o200k_base", label: "GPT-4o (2024)" },
];

export function Languages() {
  const [version, setVersion] = useState<TokenizerName>("cl100k_base");
  const [sentences, setSentences] = useState(LANGUAGES);
  const [price, setPrice] = useState("1");
  const { tokenizer } = useTokenizer(version);
  const rows = sentences.map((row) => ({ ...row, tokens: tokenizer?.count(row.text) ?? 0 }));
  const most = Math.max(1, ...rows.map(({ tokens }) => tokens));
  const english = rows[0].tokens;

  return (
    <div className="card">
      <div className="row" role="group" aria-label="Tokenizer">
        {VERSIONS.map(({ name, label }) => (
          <button
            key={name}
            className="chip"
            aria-pressed={name === version}
            onClick={() => setVersion(name)}
          >
            {label}
          </button>
        ))}
        <label className="price">
          Price for 1 million tokens: $
          <input
            type="number"
            min="0"
            step="0.5"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
      </div>

      <ul className="languages">
        {rows.map(({ name, text, tokens }, index) => (
          <li key={name}>
            <label htmlFor={`language-${index}`}>{name}</label>
            <input
              id={`language-${index}`}
              type="text"
              maxLength={200}
              value={text}
              onChange={(event) =>
                setSentences(
                  sentences.map((row, other) =>
                    other === index ? { ...row, text: event.target.value } : row,
                  ),
                )
              }
            />
            <span className="track">
              <span style={{ width: `${(tokens / most) * 100}%` }} />
            </span>
            <p>
              <strong>{tokenizer ? tokens : "…"} tokens</strong>
              {index > 0 &&
                english > 0 &&
                tokens > 0 &&
                `, ${(tokens / english).toFixed(1)}× English`}
              {" · "}${(tokens * (Number(price) || 0)).toFixed(2)} to send it a million times
            </p>
          </li>
        ))}
      </ul>
      <p className="hint">
        Switch between the two tokenizers and watch the Telugu bar. The older one knew few Telugu
        pieces and had to spell almost everything. The newer one learned from more languages, so the
        same sentence became much cheaper. The price is only an example, so enter the one of your
        model.
      </p>
    </div>
  );
}
