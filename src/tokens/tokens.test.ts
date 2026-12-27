import { describe, expect, test } from "vitest";
import { EXAMPLES, LANGUAGES, QUIZ } from "./content";
import { countPairs, splitNewWord, toWords, train } from "./merging";
import { loadTokenizer } from "./tokenizer";

const { split, count } = await loadTokenizer("o200k_base");

describe("tokenizer", () => {
  // The numbers come from tiktoken, OpenAI's own library: uv run python/tokens.py "..."
  test.each([
    ["strawberry", [302, 1618, 19772]],
    ["Hello world", [13225, 2375]],
  ])("%s has the same tokens as in Python", (text, ids) => {
    expect(split(text).flatMap((piece) => piece.ids)).toEqual(ids);
  });

  test.each([
    ...EXAMPLES.map(({ text }) => text),
    ...LANGUAGES.map(({ text }) => text),
    ...QUIZ.map(({ text }) => text),
    "<|endoftext|>",
    "half a character \uFFFD and 👩‍👩‍👧 together",
    "",
  ])("nothing gets lost: %s", (text) => {
    const pieces = split(text);
    expect(pieces.map((piece) => piece.text).join("")).toBe(text);
    expect(pieces.flatMap((piece) => piece.ids)).toHaveLength(count(text));
  });

  test("what the page says about typos and strawberries is true", () => {
    expect(count(" definately")).toBe(1);
    expect(count(" strawberry")).toBe(1);
  });

  test("an emoji can need several tokens", () => {
    expect(split("🦜")).toHaveLength(1);
    expect(split("🦜")[0].ids.length).toBeGreaterThan(1);
  });
});

describe("merging", () => {
  test("counts neighbours inside words only", () => {
    expect(countPairs(toWords("ab ab ba"))[0]).toEqual({ left: "a", right: "b", count: 2 });
  });

  test("joins the most frequent pair first", () => {
    const { words, joins } = train("the thin thing", 1);
    expect(joins).toEqual([{ left: "t", right: "h", count: 3 }]);
    expect(words).toEqual([
      ["th", "e"],
      ["th", "i", "n"],
      ["th", "i", "n", "g"],
    ]);
  });

  test("stops when no pair appears twice", () => {
    const { words, next } = train("the thin thing", 99);
    expect(words).toEqual([["th", "e"], ["thin"], ["thin", "g"]]);
    expect(next).toBeNull();
    expect(train("", 5)).toEqual({ words: [], joins: [], next: null });
  });

  test("a new word is built from known pieces", () => {
    const { joins } = train("the thin thing", 99);
    expect(splitNewWord("Thinner", joins)).toEqual([["thin", "n", "e", "r"]]);
  });
});
