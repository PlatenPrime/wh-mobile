import type { BoxDto } from "@/modules/boxes/api/types/dto";

/**
 * Mobile scan flow keeps one Box per artikul.
 * If the API still returns several documents, pick the lowest `_id`.
 */
export function findBoxByArtikul(
  boxes: BoxDto[],
  artikul: string,
): BoxDto | undefined {
  const matches = boxes.filter((box) => box.artikul === artikul);
  if (matches.length === 0) {
    return undefined;
  }

  return [...matches].sort((left, right) =>
    left._id.localeCompare(right._id),
  )[0];
}
