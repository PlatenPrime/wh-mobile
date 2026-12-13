// Типы для Position (Pos)

export interface PosPalletData {
  _id: string;
  title: string;
  sector?: string;
}

export interface PosRowData {
  _id: string;
  title: string;
}

export interface IPos {
  _id: string;
  pallet: string;
  row: string;
  palletData: PosPalletData;
  rowData: PosRowData;
  palletTitle: string;
  rowTitle: string;
  artikul: string;
  nameukr?: string;
  quant: number;
  boxes: number;
  date?: string;
  sklad: string;
  createdAt?: string;
  updatedAt?: string;
  comment: string;
  limit?: number;
}

export interface CreatePosDto {
  palletId: string;
  rowId: string;
  artikul: string;
  nameukr?: string;
  quant: number;
  boxes: number;
  date?: string;
  sklad?: string;
  comment?: string;
}

export type UpdatePosDto = Partial<CreatePosDto>;

/** @deprecated Use `IPos`. */
export interface PosResponse {
  data: IPos;
}

/** @deprecated Delete returns void. */
export interface DeletePosResponse {
  message: string;
}

// Типы для получения позиций по артикулу
export interface WarehouseData {
  poses: IPos[];
  quant: number;
  boxes: number;
}

export interface GetPosesByArtikulResponse {
  total: number;
  pogrebi: WarehouseData;
  merezhi: WarehouseData;
  totalQuant: number;
  totalBoxes: number;
}
