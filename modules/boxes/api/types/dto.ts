export interface BoxDto {
  _id: string;
  artikul: string;
  barcodes: string[];
  quants: number[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateBoxDto {
  artikul: string;
  barcodes: string[];
  quants: number[];
}

export interface UpdateBoxDto {
  artikul?: string;
  barcodes?: string[];
  quants?: number[];
}
