import { describe, expect, test } from "vitest";
import context from "./context/recorded.json";
import { countDropped, countSentTokens } from "./context/window";
import { findClosest } from "./embeddings/animals";
import { ROUNDS } from "./embeddings/content";
import embeddings from "./embeddings/recorded.json";
import { findNeighbours, findSharedWords, getSimilarity } from "./embeddings/similarity";
import nextWord from "./next-word/recorded.json";
import { applyTemperature, applyTopP, countFollowers, draw } from "./next-word/sampling";
import { checkAnswer, getAnswer, makePrompt, PART_NAMES, type PartName } from "./prompts/checks";
import { TOPICS } from "./shared/topics";
import { loadTokenizer } from "./tokens/tokenizer";

const CHOICES = [
  { word: "a", share: 0.6 },
  { word: "b", share: 0.3 },
  { word: "c", share: 0.1 },
];
const shares = (choices: { share: number }[]) => choices.map(({ share }) => +share.toFixed(3));

describe("next word", () => {
  test("temperature", () => {
    expect(shares(applyTemperature(CHOICES, 0))).toEqual([1, 0, 0]);
    expect(shares(applyTemperature(CHOICES, 1))).toEqual([0.6, 0.3, 0.1]);
    expect(applyTemperature(CHOICES, 0.5)[0].share).toBeGreaterThan(0.75);
    expect(applyTemperature(CHOICES, 2)[0].share).toBeLessThan(0.5);
  });

  test("top-p keeps words until the limit is reached", () => {
    expect(shares(applyTopP(CHOICES, 0.5))).toEqual([1, 0, 0]);
    expect(shares(applyTopP(CHOICES, 0.6))).toEqual([1, 0, 0]);
    expect(shares(applyTopP(CHOICES, 0.7))).toEqual([0.667, 0.333, 0]);
    expect(shares(applyTopP(CHOICES, 1))).toEqual([0.6, 0.3, 0.1]);
  });

  test("draws according to the probability", () => {
    expect([0, 0.59, 0.61, 0.89, 0.95].map((random) => draw(CHOICES, random)).join("")).toBe(
      "aabbc",
    );
  });

  test("the smallest model counts what follows", () => {
    const model = countFollowers("The cat sat. The cat ran. The dog sat.");
    expect(model.get("the")).toEqual([
      { word: "cat", share: 2 / 3 },
      { word: "dog", share: 1 / 3 },
    ]);
    expect(countFollowers("").size).toBe(0);
  });

  test("every way through the story was recorded", () => {
    const story = nextWord.story as unknown as Record<string, [string, number][]>;
    let texts = [nextWord.start];
    for (let step = 0; step < 5; step++) {
      texts = texts.flatMap((text) => story[text].map(([word]) => text + word));
    }
    expect(texts).toHaveLength(4 ** 5);
  });
});

describe("embeddings", () => {
  test.each(ROUNDS)(
    "the right answer is the closest word: $question",
    ({ question, options, right }) => {
      const word = String(question).match(/“(.+)”/)![1];
      const best = [...options].sort((a, b) => getSimilarity(word, b) - getSimilarity(word, a))[0];
      expect(best).toBe(right);
    },
  );

  test("what the page says about the recorded data is true", () => {
    expect(findNeighbours("kitten", 1)[0].text).toBe("cat");
    expect(findNeighbours("sad", 5).map(({ text }) => text)).toContain("happy");
    const [leave, stolen] = embeddings.questions;
    const order = (scores: number[]) => [...scores.keys()].sort((a, b) => scores[b] - scores[a]);
    expect(embeddings.sentences[order(stolen.scores)[0]]).toContain("stolen laptop");
    expect(findSharedWords(stolen.text, "Report a stolen laptop to the IT team.")).toEqual([]);
    expect(embeddings.sentences[order(leave.scores)[1]]).toContain("paid holiday");
  });

  test("finds the closest animal", () => {
    expect(findClosest([6, 2])[0].name).toBe("lion");
  });
});

describe("context window", () => {
  test("drops the oldest messages first, but never the question", () => {
    expect(countDropped([10, 10, 10], 30)).toBe(0);
    expect(countDropped([10, 10, 10], 29)).toBe(1);
    expect(countDropped([10, 10, 10], 1)).toBe(2);
  });

  test("the slider reaches every state that the page explains", async () => {
    const { count } = await loadTokenizer("o200k_base");
    const sizes = context.messages.map(({ content }) => count(content));
    expect(countDropped(sizes, 130)).toBe(0);
    expect(countDropped(sizes, 20)).toBe(sizes.length - 1);
    expect(context.answers).toHaveLength(sizes.length);
    expect(context.answers.map((answer) => answer.includes("Priya,"))).toEqual([
      ...[true, true],
      ...Array(7).fill(false),
    ]);
    expect(context.answers.join()).not.toMatch(/nut|allerg/i);
    expect(context.answers[8]).not.toContain("Italian");
  });

  test("a long chat sends the same messages again and again", () => {
    expect(countSentTokens(1, 50)).toBe(50);
    expect(countSentTokens(20, 50)).toBe(10_500);
  });
});

describe("prompts", () => {
  const versions = PART_NAMES.reduce<PartName[][]>(
    (all, name) => [...all, ...all.map((chosen) => [...chosen, name])],
    [[]],
  );

  test("every version has an answer, in any order", () => {
    expect(versions).toHaveLength(16);
    for (const chosen of versions) expect(getAnswer([...chosen].reverse())).toBeTruthy();
    expect(makePrompt(["format", "task"])).toBe(makePrompt(["task", "format"]));
  });

  test("what the page says about the 16 answers is true", () => {
    const results = versions.map((chosen) => checkAnswer(getAnswer(chosen)));
    expect(results[0].hasTwoLines).toBe(false);
    expect(checkAnswer(getAnswer(["format"]))).toMatchObject({ hasTwoLines: true, isShort: true });
    const understood = results.filter(({ offersNoReplacement }) => offersNoReplacement);
    expect(understood).toEqual([{ hasTwoLines: false, isShort: false, offersNoReplacement: true }]);
  });
});

test("every topic has its own page", async () => {
  const { existsSync } = await import("node:fs");
  for (const { path } of TOPICS) expect(existsSync(`.${path}index.html`), path).toBe(true);
});
