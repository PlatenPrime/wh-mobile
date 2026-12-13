import type { User } from "@/modules/auth/api/types";
import type { IPos } from "@/modules/poses/api/types";

export type AskUserData = Pick<User, "_id" | "fullname" | "telegram" | "photo">;
export type AskStatus =
  "new" | "processing" | "completed" | "rejected" | "fail" | "solved";
export const validAskStatuses: AskStatus[] = [
  "new",
  "processing",
  "completed",
  "rejected",
  "fail",
  "solved",
];

export type AskEventName = "create" | "pull" | "complete" | "reject";

export interface AskEventPullDetails {
  palletData: {
    _id: string;
    title: string;
  };
  quant: number;
  boxes: number;
}

export interface AskEvent {
  _id?: string;
  eventName: AskEventName;
  date: string;
  userData: AskUserData;
  pullDetails?: AskEventPullDetails;
}

export interface AskDto {
  _id: string;
  artikul: string;
  nameukr?: string;
  quant?: number;
  com?: string;
  sklad?: "pogrebi" | "merezhi";
  zone?: string;
  asker: string;
  askerData: AskUserData;
  solver?: string;
  solverData?: AskUserData;
  status: AskStatus;
  pullQuant?: number;
  pullBox?: number;
  pullBoxes?: number;
  events: AskEvent[];
  actions?: string[];
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

/** Client-normalized asks-by-date result (no wire `message`). */
export interface GetAsksByDateResponse {
  data: AskDto[];
  date: string;
  count: number;
  newCount: number;
  processingCount: number;
  completedCount: number;
  rejectedCount: number;
}

/** @deprecated Use `AskDto | null`. */
export interface AskResponse {
  exists?: boolean;
  data: AskDto;
}

/** @deprecated Use `AskDto | null`. */
export type GetAskByIdResponse = AskResponse;

export interface PalletDataForPull {
  _id: string;
  title: string;
  sector?: string;
  isDef: boolean;
}

export interface IPositionForPull extends Omit<IPos, "palletData"> {
  palletData: PalletDataForPull;
  plannedQuant: number | null;
  artZone: string | null;
}

export interface GetAskPullResponse {
  isPullRequired: boolean;
  positions: IPositionForPull[];
  remainingQuantity: number | null;
  status: "process" | "satisfied" | "no_poses" | "finished";
  message: string;
}

/** @deprecated Use `GetAskPullResponse`. */
export interface GetAskPullByIdResponse {
  data: GetAskPullResponse;
}

export interface IPositionForPullsPage extends IPositionForPull {
  askId: string;
  askArtikul: string;
  askQuant: number | null;
  askRemainingQuantity: number | null;
}

export interface PositionsBySector {
  sector: number;
  positions: IPositionForPullsPage[];
}

/** Client-normalized pulls list (inner payload only). */
export interface GetAsksPullsResponse {
  positionsBySector: PositionsBySector[];
}

/** Client-normalized asks-by-artikul result (no wire `message`). */
export interface GetAsksByArtikulResponse {
  data: AskDto[];
  artikul: string;
  count: number;
  newCount: number;
  processingCount: number;
  completedCount: number;
  rejectedCount: number;
}
