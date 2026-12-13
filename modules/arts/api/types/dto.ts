import type { PaginatedList } from "@/lib/api/paginated-list";

export interface BtradeStockDto {
  value: number;
  date: string;
  _id: string;
}

export interface ArtDto {
  _id: string;
  artikul: string;
  nameukr: string;
  namerus: string;
  zone: string;
  bar?: string;
  limit?: number;
  marker?: string;
  __v: number;
  btradeStock: BtradeStockDto;
}

/** @deprecated Wire envelope; services return `ArtDto | null` via unwrapEntity. */
export interface EntityResponse<T> {
  exists: boolean;
  message: string;
  data: T | null;
}

/** @deprecated Use `ArtDto | null`. */
export type ArtResponse = EntityResponse<ArtDto>;

export type ArtsDto = PaginatedList<ArtDto>;

export interface ArtsByZoneResult {
  data: ArtDto[];
  total: number;
}

export interface BtradeArtInfoDto {
  nameukr: string;
  price: number;
  quantity: number;
}

/** @deprecated Use `BtradeArtInfoDto | null`. */
export type BtradeArtInfoResponse = EntityResponse<BtradeArtInfoDto>;
