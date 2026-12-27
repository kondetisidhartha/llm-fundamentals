export const ANIMALS: Record<string, [size: number, tameness: number]> = {
  mouse: [1, 3],
  cat: [2, 8],
  dog: [4, 9],
  lion: [7, 1],
  horse: [8, 7],
  elephant: [10, 4],
};

export const findClosest = ([size, tameness]: [number, number]) =>
  Object.entries(ANIMALS)
    .map(([name, [otherSize, otherTameness]]) => ({
      name,
      distance: Math.hypot(size - otherSize, tameness - otherTameness),
    }))
    .sort((a, b) => a.distance - b.distance);
