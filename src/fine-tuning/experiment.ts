import { UNSEEN } from "../training/data";
import { getLoss, makeExamples, train, type Model } from "../training/model";
import { DINOSAURS, REGIONS } from "../training/words";

export const STEPS = 60;

const isKeptBack = (_: string, index: number) => index % 3 === 2;

export const TOPICS = { regions: REGIONS, dinosaurs: DINOSAURS };
export type TopicName = keyof typeof TOPICS;

/** Every third name is only used for the test. */
export function getExamples(topic: TopicName) {
  const names = TOPICS[topic];
  return {
    examples: makeExamples(names.filter((name, index) => !isKeptBack(name, index))),
    unseen: makeExamples(names.filter(isKeptBack)),
  };
}

/** Trains with a few new names, and remembers every step. */
export function fineTune(start: Model, topic: TopicName) {
  const { examples, unseen } = getExamples(topic);
  const models = [start];
  for (let step = 0; step < STEPS; step++) models.push(train(models[step], examples, 5));
  return {
    models,
    newTopic: models.map((model) => getLoss(model, unseen)),
    oldTopic: models.map((model) => getLoss(model, UNSEEN)),
  };
}
