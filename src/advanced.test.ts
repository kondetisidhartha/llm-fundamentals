import { describe, expect, test } from "vitest";
import {
  assign,
  countUse,
  createMixture,
  findBest,
  getLossOfBest,
  LEARNED,
  NEW,
  route,
  STEPS,
  trainMixture,
  trainSingle,
} from "./experts/mixture";
import { JUDGES, learnFrom, prefer } from "./feedback/learn";
import { bytesPerToken, countWork, model as llama, runs } from "./kv-cache/cache";
import { combine, countNumbers, createAdapter, trainAdapter } from "./lora/lora";
import { quantize, toGigabytes } from "./quantization/quantize";
import { preTrain, UNSEEN } from "./training/data";
import { getLoss, writeNames } from "./training/model";
import { createRandom } from "./training/random";
import { countParameters } from "./transformer/count";
import transformer from "./transformer/recorded.json";

const country = preTrain();

describe("transformer", () => {
  test("the calculated size fits the real model", () => {
    const parts = countParameters();
    const total = Object.values(parts).reduce((sum, count) => sum + count, 0);
    // The file has 64 numbers more. They belong to the positions and are not learned.
    expect(llama.parameters - total).toBe(64);
    expect(parts.forward).toBeGreaterThan(parts.attention + parts.embedding);
  });

  test("the four banks move apart", () => {
    const [start, end] = [transformer.layers[0], transformer.layers[12]];
    expect(transformer.layers).toHaveLength(13);
    expect(Math.min(...start.flat())).toBeGreaterThan(0.9);
    const closest = (row: number[], self: number) =>
      row.indexOf(Math.max(...row.filter((_, index) => index !== self)));
    expect(closest(end[0], 0)).toBe(1);
    expect(closest(end[2], 2)).toBe(3);
    expect(closest(end[3], 3)).toBe(2);
    expect(end[1][0]).toBeCloseTo(end[1][3], 2); // This one stays unclear
  });
});

describe("KV cache", () => {
  test("counts the work", () => {
    expect(countWork(5, 5, false)).toBe(5 + 6 + 7 + 8 + 9);
    expect(countWork(5, 5, true)).toBe(5 + 4);
    expect(countWork(5, 0, true)).toBe(0);
  });

  test("the measured second question is always faster", () => {
    for (const { first, again } of runs) expect(first.read / again.read).toBeGreaterThan(4);
    expect(bytesPerToken).toBe(28 * 8 * 128 * 2 * 2);
  });
});

describe("quantization", () => {
  test("rounds to a few values", () => {
    expect([...quantize(new Float64Array([1, 0.4, -1, 0]), 2)].map((x) => x + 0)).toEqual([
      1, 0, -1, 0,
    ]);
    expect(new Set(quantize(country, 4)).size).toBeLessThanOrEqual(15);
    expect([...quantize(new Float64Array(2), 4)]).toEqual([0, 0]);
    expect(toGigabytes(8e9, 4)).toBe(4);
  });

  test("what the page says about the bits is true", () => {
    const full = getLoss(country, UNSEEN);
    const lossWith = (bits: number) => getLoss(quantize(country, bits), UNSEEN) - full;
    expect(Math.abs(lossWith(4))).toBeLessThan(0.02);
    expect(lossWith(3)).toBeGreaterThan(0.02);
    expect(lossWith(3)).toBeLessThan(0.1);
    expect(lossWith(2)).toBeGreaterThan(0.4);
    expect(new Set(quantize(country, 2)).size).toBe(3);
    expect(toGigabytes(llama.parameters, 16).toFixed(1)).toBe("6.4");
    expect((llama.bytes / 1e9).toFixed(1)).toBe("2.0");
    expect(Math.round((llama.bytes * 8) / llama.parameters)).toBe(5);
  });
});

describe("LoRA", () => {
  test("a new adapter changes nothing", () => {
    expect(combine(country, createAdapter(4))).toEqual(country);
    expect(countNumbers(4)).toBe(648);
  });

  test("learns the new topic, and the model itself stays the same", () => {
    const copy = country.slice();
    for (const topic of ["regions", "dinosaurs"] as const) {
      const { newTopic, oldTopic } = trainAdapter(country, 4, topic);
      expect(newTopic[20]).toBeLessThan(newTopic[0] - 0.05);
      expect(oldTopic[20]).toBeGreaterThan(oldTopic[0]);
    }
    expect(country).toEqual(copy);
  });
});

describe("feedback", () => {
  const learn = (name: string, rounds: number) =>
    learnFrom(JUDGES[name].judge, country, country, rounds, createRandom(5));
  const write = (model: typeof country) => writeNames(model, 200, createRandom(9));
  const getLength = (names: string[]) => names.join("").length / names.length;

  test("a vote makes the better name more likely", () => {
    const next = prefer(country, country, "india", "xqz");
    expect(next).not.toEqual(country);
    const share = (names: string[]) => names.filter((name) => name.endsWith("ia")).length;
    expect(share(write(learn("ending", 100)))).toBeGreaterThan(2 * share(write(country)));
  });

  test("a judge who likes short names gets nothing in the end", () => {
    expect(getLength(write(learn("long", 100)))).toBeGreaterThan(getLength(write(country)) + 1);
    const names = write(learn("short", 600));
    expect(names.filter((name) => !name).length).toBeGreaterThan(190);
  });
});

describe("mixture of experts", () => {
  const run = (count: number, seed: number) => {
    let mixture = createMixture(count, seed);
    for (let step = 0; step < STEPS; step++) mixture = trainMixture(mixture, LEARNED);
    return mixture;
  };
  const three = run(3, 1);
  const four = run(4, 2);

  test("the router gives shares", () => {
    expect(route(three, [0, 0, 0]).reduce((a, b) => a + b)).toBeCloseTo(1);
    expect(assign(three, "ab")).toHaveLength(3);
  });

  test("three experts share the work by letters, one of four does nothing", () => {
    const shares = countUse(three, LEARNED).map((letters) => letters / LEARNED.length);
    expect(Math.min(...shares)).toBeGreaterThan(0.2);
    const after = (letter: string) => {
      const use = [0, 0, 0];
      const number = letter.charCodeAt(0) - 96;
      for (const { before } of LEARNED) {
        if (before[2] === number) use[findBest(route(three, before))]++;
      }
      return { expert: findBest(use), share: Math.max(...use) / use.reduce((a, b) => a + b) };
    };
    const [a, i, e, o] = ["a", "i", "e", "o"].map(after);
    for (const { share } of [a, i, e, o]) expect(share).toBeGreaterThan(0.6);
    expect(new Set([i.expert, e.expert, o.expert]).size).toBe(1);
    expect(a.expert).not.toBe(i.expert);
    expect(Math.min(...countUse(four, LEARNED))).toBe(0);
  });

  test("the comparison on the page", () => {
    expect(getLossOfBest(three, NEW)).toBeLessThan(trainSingle());
  });
});
