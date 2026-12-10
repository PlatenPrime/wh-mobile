export type PullQuantitiesInput = {
  removedQuant: number;
  removedBoxes: number;
};

export type PullQuantitiesResult = {
  pullQuant: number;
  pullBoxes: number;
  shouldCreatePull: boolean;
};

/** Clamp removed amounts to non-negative pull quantities. */
export function pullQuantities({
  removedQuant,
  removedBoxes,
}: PullQuantitiesInput): PullQuantitiesResult {
  const pullQuant = Math.max(removedQuant, 0);
  const pullBoxes = Math.max(removedBoxes, 0);
  const shouldCreatePull = pullQuant > 0 || pullBoxes > 0;

  return { pullQuant, pullBoxes, shouldCreatePull };
}
