import { useState } from "react";
import { Bars } from "../shared/Bars";
import { Choices } from "../shared/Choices";
import { SENTENCES, type HeadName } from "./weights";

const HEADS: { value: HeadName; text: string; about: string }[] = [
  {
    value: "related",
    text: "Related words",
    about: "This head connects neighbours in meaning, such as bank and river, or bank and account.",
  },
  {
    value: "refers",
    text: "Who is meant?",
    about: "This head often looks at the noun that a word like “it” refers to.",
  },
  { value: "previous", text: "The word before", about: "This head always looks one word back." },
  { value: "next", text: "The word after", about: "This head always looks one word ahead." },
  {
    value: "all",
    text: "All 144 together",
    about: "The average of all heads. The patterns disappear, so you have to look at single heads.",
  },
];

export function Explorer() {
  const [place, setPlace] = useState(0);
  const [head, setHead] = useState<HeadName>("related");
  const [selected, setSelected] = useState(2);
  const { words, weights } = SENTENCES[place];
  const row = weights[head][selected];
  const strongest = words
    .map((word, index) => ({ word, index, weight: row[index] }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 5);

  return (
    <div className="card">
      <Choices
        label="Sentence"
        options={SENTENCES.map(({ title }, value) => ({ value, text: title }))}
        selected={place}
        onSelect={(value) => {
          setPlace(value);
          setSelected(SENTENCES[value].words.findIndex((word) => ["it", "bank"].includes(word)));
        }}
      />
      <h3>Which head?</h3>
      <Choices label="Head" options={HEADS} selected={head} onSelect={setHead} />
      <p className="hint spaced">{HEADS.find(({ value }) => value === head)!.about}</p>
      <div className="stage looks" role="group" aria-label="Choose a word">
        {words.map((word, index) => (
          <button
            key={index}
            aria-pressed={index === selected}
            className={index === 0 || index === words.length - 1 ? "extra" : ""}
            style={{ "--share": `${Math.round(row[index] * 100)}%` } as React.CSSProperties}
            onClick={() => setSelected(index)}
          >
            {word}
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <h3>“{words[selected]}” looks at</h3>
          <Bars
            max={1}
            bars={strongest.map(({ word, index, weight }) => ({
              label: `${word} (${index})`,
              value: weight,
              text: `${Math.round(weight * 100)}%`,
            }))}
          />
        </div>
        <div className="notes">
          <p>
            Click <strong>bank</strong> in the first two sentences. The word is the same, but it
            looks at “river” in one and at “account” in the other. That is how it gets a different
            meaning.
          </p>
          <p>
            Now click <strong>it</strong> in the last two, with “Who is meant?”. A tired animal, a
            wide street: you know the difference. This head looks at the animal both times, only
            with less weight in the second one. It is a small model, and one head is not the whole
            story.
          </p>
        </div>
      </div>
      <p className="hint">
        Real numbers from bge-small-en-v1.5, which has 12 layers with 12 heads each. I picked four
        heads with a clear pattern; most are harder to explain. “start” and “end” are extra tokens.
        Heads often look there when nothing else fits.
      </p>
    </div>
  );
}
