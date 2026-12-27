import { describe, expect, test } from "vitest";
import agents from "./agents/recorded.json";
import { compare, SENTENCES, softmax } from "./attention/weights";
import { CHECKS, getRange, judged, test as runTest } from "./evaluation/checks";
import { fineTune } from "./fine-tuning/experiment";
import { cut, makePrompt, questions, rank } from "./rag/search";
import { preTrain, TRAINING, UNSEEN } from "./training/data";
import { createModel, getLoss, makeExamples, predict, train, write } from "./training/model";
import { createRandom } from "./training/random";
import { COUNTRIES, DINOSAURS, REGIONS } from "./training/words";

const last = (values: number[]) => values[values.length - 1];

describe("attention", () => {
  test("shares add up to 1", () => {
    expect(softmax([1, 1])).toEqual([0.5, 0.5]);
    expect(softmax([3, 0, 0]).reduce((a, b) => a + b)).toBeCloseTo(1);
    expect(compare([1, 0.2], [0, 3])).toBeCloseTo(0.6);
    for (const { weights } of SENTENCES) {
      for (const row of Object.values(weights).flat()) {
        expect(row.reduce((a, b) => a + b)).toBeCloseTo(1, 1);
      }
    }
  });

  test("what the page says about the heads is true", () => {
    const strongest = (place: number, head: "related" | "refers", word: string) => {
      const { words, weights } = SENTENCES[place];
      const row = weights[head][words.indexOf(word)];
      return { word: words[row.indexOf(Math.max(...row))], weight: Math.max(...row) };
    };
    expect(strongest(0, "related", "bank").word).toBe("river");
    expect(strongest(1, "related", "bank").word).toBe("account");
    const [tired, wide] = [strongest(2, "refers", "it"), strongest(3, "refers", "it")];
    expect([tired.word, wide.word]).toEqual(["animal", "animal"]);
    expect(wide.weight).toBeLessThan(tired.weight);
    for (const { words, weights } of SENTENCES) {
      for (let place = 1; place < words.length - 1; place++) {
        expect(weights.previous[place][place - 1]).toBeGreaterThan(0.9);
        expect(weights.next[place][place + 1]).toBeGreaterThan(0.9);
      }
    }
  });
});

describe("training", () => {
  const run = (rate: number, steps: number) => {
    let model = createModel();
    const losses = [getLoss(model, UNSEEN)];
    for (let step = 0; step < steps; step++) {
      model = train(model, TRAINING, rate);
      losses.push(getLoss(model, UNSEEN));
    }
    return { model, losses, training: getLoss(model, TRAINING) };
  };

  test("the words are clean", () => {
    for (const words of [COUNTRIES, REGIONS, DINOSAURS]) {
      expect(words.every((word) => /^[a-z]+$/.test(word))).toBe(true);
      expect(new Set(words).size).toBe(words.length);
    }
  });

  test("starts with equal chances and learns", () => {
    expect(createModel()).toHaveLength(2187);
    expect(predict(createModel(), [0, 0, 0])[5]).toBeCloseTo(1 / 27);
    expect(getLoss(createModel(), TRAINING)).toBeCloseTo(Math.log(27));
    let model = createModel();
    const examples = makeExamples(["anna"]);
    for (let step = 0; step < 300; step++) model = train(model, examples, 5);
    expect(write(model, createRandom(1))).toBe("anna");
  });

  test("the three learning rates do what the page says", () => {
    const [small, good, large] = [run(1, 200), run(20, 200), run(150, 200)];
    expect(good.training).toBeLessThan(small.training);
    expect(large.training).toBeGreaterThan(Math.log(27));
    expect(last(small.losses)).toBeLessThan(small.losses[0]);
    expect(last(good.losses)).toBeGreaterThan(Math.min(...good.losses) + 0.2); // Overfitting
  });
});

test("fine-tuning: a head start, little help for dinosaurs, and forgetting", () => {
  const trained = preTrain();
  const [regions, dinosaurs] = (["regions", "dinosaurs"] as const).map((topic) => ({
    trained: fineTune(trained, topic),
    zero: fineTune(createModel(), topic),
  }));
  expect(regions.trained.newTopic[0]).toBeLessThan(regions.zero.newTopic[0] - 0.8);
  expect(Math.min(...regions.trained.newTopic)).toBeLessThan(
    Math.min(...regions.zero.newTopic) - 0.1,
  );
  for (let step = 10; step <= 60; step++) {
    expect(regions.trained.newTopic[step]).toBeLessThan(regions.zero.newTopic[step]);
    expect(Math.abs(dinosaurs.trained.newTopic[step] - dinosaurs.zero.newTopic[step])).toBeLessThan(
      0.1,
    );
  }
  for (const { oldTopic } of [regions.trained, dinosaurs.trained]) {
    expect(last(oldTopic)).toBeGreaterThan(oldTopic[0] + 0.4);
  }
});

describe("RAG", () => {
  test("the search finds the right passage first", () => {
    const titles = questions.map((_, index) => rank(index)[0].text.split(":")[0]);
    expect(titles).toEqual(["Holidays", "Equipment", "Travel", "Illness", "Office"]);
  });

  test("what the page says about the answers is true", () => {
    const [days, lost, , ill, gym] = questions.map(({ answers }) => answers);
    expect(days[0]).not.toContain("29");
    expect(days[1]).toContain("29");
    expect(lost[2]).toContain("not a device");
    expect(ill[0]).toMatch(/^No/);
    expect(gym[0]).toContain("floor");
    expect(gym.slice(1).every((answer) => answer.includes("cannot find"))).toBe(true);
    expect(makePrompt(0, 2)).toContain("[2] ");
    expect(makePrompt(0, 0)).toBe(questions[0].text);
  });

  test("cuts a text into pieces", () => {
    expect(cut("a b c d e", 2, 0)).toEqual(["a b", "c d", "e"]);
    expect(cut("a b c d e", 3, 1)).toEqual(["a b c", "c d e"]);
    expect(cut("a b", 5, 0)).toEqual(["a b"]);
    expect(cut("", 5, 0)).toEqual([]);
  });
});

test("agents: the notes fit the recorded steps", () => {
  const price = agents.tasks[1].steps;
  const thanks = agents.tasks[4].steps;
  for (const steps of Object.values(price)) {
    expect(steps.some((step) => "name" in step && step.name === "find_order")).toBe(false);
  }
  expect(price.first[0].text).toContain("24.5");
  expect(price.better[0].text).toContain("1200");
  expect(last(price.checked.map(({ kind }) => Number(kind === "answer")))).toBe(1);
  expect(price.checked[1].kind).toBe("refused");
  expect(thanks.first[0].text).toContain("1042");
  expect(thanks.better[0].text).toContain("12345");
  expect(thanks.checked[1].kind).toBe("refused");
  for (const steps of Object.values(agents.tasks[3].steps)) {
    expect(last(steps.map(({ kind }) => Number(kind === "approval")))).toBe(1);
  }
});

describe("evaluation", () => {
  const count = (...input: Parameters<typeof runTest>) =>
    runTest(...input).filter(({ isRight }) => isRight).length;

  test("the results on the page are true", () => {
    expect([count("A", "exact"), count("A", "forgiving"), count("A", "contains")]).toEqual([
      0, 0, 16,
    ]);
    expect([count("B", "exact"), count("B", "forgiving"), count("B", "contains")]).toEqual([
      13, 15, 15,
    ]);
    expect(CHECKS.forgiving("Technical.", "technical")).toBe(true);
  });

  test("the judge finds the mistake, but is wrong three times", () => {
    expect(judged.filter(({ isRight, saysRight }) => !isRight && !saysRight)).toHaveLength(1);
    expect(judged.filter(({ isRight, saysRight }) => isRight && !saysRight)).toHaveLength(3);
    expect(judged.filter(({ isRight, saysRight }) => !isRight && saysRight)).toHaveLength(0);
  });

  test("more test cases give a smaller range", () => {
    const width = (cases: number) => getRange(0.9, cases)[1] - getRange(0.9, cases)[0];
    expect(width(1000)).toBeLessThan(width(50));
    const [low, high] = getRange(0.5, 100);
    expect([low, high].map((share) => share.toFixed(3))).toEqual(["0.404", "0.596"]);
    expect(getRange(1, 10)[1]).toBeCloseTo(1);
  });
});
