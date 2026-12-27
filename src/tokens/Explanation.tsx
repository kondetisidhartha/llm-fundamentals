import type { Tokenizer } from "./tokenizer";

const TEXT = "The cat sat on the";
const NEXT = " mat";

export function Explanation({ tokenizer }: { tokenizer?: Tokenizer }) {
  const toNumbers = (text: string) =>
    tokenizer
      ?.split(text)
      .flatMap(({ ids }) => ids)
      .join(" ") ?? "…";

  return (
    <>
      <div className="text">
        <p>
          A language model is a very large calculation, and a calculation needs numbers, not
          letters. So a small program called a <strong>tokenizer</strong> prepares your text first.
          It cuts the text into pieces and replaces each piece with its number from a fixed list.
          These pieces are the <strong>tokens</strong>. A token can be a whole word, a part of a
          word, a punctuation mark or a single character.
        </p>
        <p>
          The model only works with these numbers. It looks at all tokens so far, predicts the next
          one, adds it to the end and starts again, until the answer is complete. Then the tokenizer
          turns the numbers back into text that you can read.
        </p>
        <p>
          This matters in practice, because everything is measured in tokens:{" "}
          <strong>
            what you pay, how much text fits into the model, and how long an answer takes.
          </strong>{" "}
          In English, one token is roughly four characters, so 100 tokens are about 75 words.
        </p>
      </div>
      <ol className="flow" aria-label="From your text to the next word">
        <li>
          <small>1. Your text</small>
          <b>{TEXT}</b>
        </li>
        <li>
          <small>2. The tokenizer makes numbers</small>
          <b>{toNumbers(TEXT)}</b>
        </li>
        <li>
          <small>3. The model predicts, for example</small>
          <b>{toNumbers(NEXT)}</b>
        </li>
        <li>
          <small>4. The tokenizer makes text again</small>
          <b>{NEXT}</b>
        </li>
      </ol>
    </>
  );
}
