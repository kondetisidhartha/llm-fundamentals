import { getExamples, type TopicName } from "../fine-tuning/experiment";
import { UNSEEN } from "../training/data";
import { getChange, getLoss, LOOK_BACK, SIZE, type Model } from "../training/model";
import { createRandom } from "../training/random";

export const STEPS = 40;
const LEARNING_RATE = 2;

/** Two narrow tables. Multiplied, they are as large as the table that they change. */
export type Adapter = { rank: number; down: Float64Array; up: Float64Array };

/** One side starts with small random numbers, the other with zeros. So it changes nothing yet. */
export function createAdapter(rank: number): Adapter {
  const random = createRandom(3);
  const count = LOOK_BACK * SIZE * rank;
  return {
    rank,
    down: new Float64Array(count).map(() => random() - 0.5),
    up: new Float64Array(count),
  };
}

export const countNumbers = (rank: number) => 2 * LOOK_BACK * SIZE * rank;

/** Calls the function for every number of the model and the adapter numbers that belong to it. */
function forEachPart(
  rank: number,
  use: (inModel: number, inDown: number, inUp: number) => void,
): void {
  for (let place = 0; place < LOOK_BACK; place++) {
    for (let row = 0; row < SIZE; row++) {
      for (let part = 0; part < rank; part++) {
        for (let column = 0; column < SIZE; column++) {
          use(
            (place * SIZE + row) * SIZE + column,
            (place * SIZE + row) * rank + part,
            (place * rank + part) * SIZE + column,
          );
        }
      }
    }
  }
}

/** The model together with the adapter. The model itself stays as it is. */
export function combine(model: Model, { rank, down, up }: Adapter): Model {
  const combined = model.slice();
  forEachPart(rank, (inModel, inDown, inUp) => {
    combined[inModel] += down[inDown] * up[inUp];
  });
  return combined;
}

/** Trains only the adapter. */
export function trainAdapter(model: Model, rank: number, topic: TopicName) {
  const { examples, unseen } = getExamples(topic);
  const models: Model[] = [];
  let adapter = createAdapter(rank);
  for (let step = 0; step <= STEPS; step++) {
    const combined = combine(model, adapter);
    models.push(combined);
    const change = getChange(combined, examples);
    const { down, up } = adapter;
    const next = { rank, down: down.slice(), up: up.slice() };
    forEachPart(rank, (inModel, inDown, inUp) => {
      next.down[inDown] -= LEARNING_RATE * change[inModel] * up[inUp];
      next.up[inUp] -= LEARNING_RATE * change[inModel] * down[inDown];
    });
    adapter = next;
  }
  return {
    models,
    newTopic: models.map((combined) => getLoss(combined, unseen)),
    oldTopic: models.map((combined) => getLoss(combined, UNSEEN)),
  };
}
