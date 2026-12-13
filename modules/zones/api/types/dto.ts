import type { PaginatedList } from "@/lib/api/paginated-list";

export interface ZoneDto {
  _id: string;
  title: string;
  bar: number;
  sector: number;
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use `ZoneDto`. */
export interface ZoneResponse {
  data: ZoneDto;
}

export interface CreateZoneDto {
  title: string;
  bar: number;
  sector?: number;
}

export interface UpdateZoneDto {
  title?: string;
  bar?: number;
  sector?: number;
}

export type ZonesResponseDto = PaginatedList<ZoneDto>;

export interface GetZonesParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: "title" | "bar" | "sector" | "createdAt";
  sortOrder?: "asc" | "desc";
  signal?: AbortSignal;
}

/** @deprecated Delete returns `ZoneDto` via unwrapData. */
export interface DeleteZoneResponse {
  message: string;
  data: ZoneDto;
}
