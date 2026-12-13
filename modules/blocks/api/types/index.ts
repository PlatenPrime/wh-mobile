// Типы для Block (блок)

export interface BlockDto {
  _id: string;
  title: string;
  order: number;
  segs: string[]; // Array of Segment ObjectIds
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use `BlockDto[] | null`. */
export interface BlocksResponseDto {
  exists: boolean;
  message: string;
  data: BlockDto[];
}

/** @deprecated Use `BlockDto | null`. */
export interface BlockResponse {
  exists: boolean;
  message: string;
  data: BlockDto | null;
}

// Типы для Segment (сегмент)

export interface SegmentDto {
  _id: string;
  block: string; // Block ObjectId
  blockData: {
    _id: string;
    title: string;
  };
  sector: number;
  order: number;
  zones: Array<{
    _id: string; // Zone ObjectId
    title: string; // Zone title (cached)
  }>;
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use `SegmentDto[] | null`. */
export interface SegmentsResponseDto {
  exists: boolean;
  message: string;
  data: SegmentDto[];
}

/** @deprecated Use `SegmentDto | null`. */
export interface SegmentResponse {
  exists: boolean;
  message: string;
  data: SegmentDto | null;
}

// Типы для Zone (зона)

export interface ZoneWithSegmentDto {
  _id: string;
  title: string;
  bar: number;
  sector: number;
  seg?: {
    id: string;
  };
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use `ZoneWithSegmentDto[] | null`. */
export interface ZonesBySegmentResponse {
  exists: boolean;
  message: string;
  data: ZoneWithSegmentDto[];
}
