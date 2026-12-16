import { getSmallImageUrl } from "@/modules/arts/constants/art-image-url";
import type { ArtDto } from "@/modules/arts/api/types/dto";

/** Узкий срез артикула для строки грида — без stock / __v / _id. */
export interface ArtGridListItem {
  artikul: string;
  nameukr: string;
  bar?: string;
  zone: string;
  previewUrl: string;
}

export function toArtGridListItem(art: ArtDto): ArtGridListItem {
  return {
    artikul: art.artikul,
    nameukr: art.nameukr,
    bar: art.bar,
    zone: art.zone,
    previewUrl: getSmallImageUrl(art.artikul),
  };
}
