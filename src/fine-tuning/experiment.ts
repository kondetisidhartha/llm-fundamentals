import { TRAINING, UNSEEN } from "../training/data";
import { createModel, getLoss, makeExamples, train, type Model } from "../training/model";
import { DINOSAURS, REGIONS } from "../training/words";

export const STEPS = 60;

const isKeptBack = (_: string, index: number) => index % 3 === 2;

export const TOPICS = { regions: REGIONS, dinosaurs: DINOSAURS };
export type TopicName = keyof typeof TOPICS;

/** The model that already knows the names of countries. */
export function preTrain(): Model {
  let model = createModel();
  for (let step = 0; step < 60; step++) model = train(model, TRAINING, 20);
  return model;
}

/** Trains with a few new names, and remembers every step. */
export function fineTune(start: Model, topic: TopicName) {
  const names = TOPICS[topic];
  const examples = makeExamples(names.filter((name, index) => !isKeptBack(name, index)));
  const unseen = makeExamples(names.filter(isKeptBack));
  const models = [start];
  for (let step = 0; step < STEPS; step++) models.push(train(models[step], examples, 5));
  return {
    models,
    newTopic: models.map((model) => getLoss(model, unseen)),
    oldTopic: models.map((model) => getLoss(model, UNSEEN)),
  };
}
