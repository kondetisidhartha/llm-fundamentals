import { createModel, makeExamples, train, type Model } from "./model";
import { COUNTRIES } from "./words";

/** Every fifth country is kept back. The model never learns from it, so it is a fair test. */
const isKeptBack = (_: string, index: number) => index % 5 === 4;

export const TRAINING = makeExamples(COUNTRIES.filter((name, index) => !isKeptBack(name, index)));
export const UNSEEN = makeExamples(COUNTRIES.filter(isKeptBack));

/** The model that already knows the names of countries. Other pages continue with it. */
export function preTrain(): Model {
  let model = createModel();
  for (let step = 0; step < 60; step++) model = train(model, TRAINING, 20);
  return model;
}
