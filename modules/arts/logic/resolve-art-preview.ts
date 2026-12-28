import type { ArtDto } from "@/modules/arts/api/types/dto";

/**
 * Catalog preview must belong to the artikul currently requested.
 * Placeholder or leftover data from a previous lookup is treated as empty.
 */
export function resolveArtPreview(
  art: ArtDto | null | undefined,
  selectedArtikul: string | undefined,
  isPlaceholderData: boolean,
): ArtDto | undefined {
  if (!selectedArtikul || isPlaceholderData || !art) {
    return undefined;
  }

  if (art.artikul !== selectedArtikul) {
    return undefined;
  }

  return art;
}
