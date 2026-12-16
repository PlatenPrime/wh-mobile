import type { GetPosesByPalletIdParams } from "@/modules/poses/api/services/queries/getPosesByPalletId";

export const posesKeys = {
  all: ["poses"] as const,
  byPallet: (palletId: string, params?: GetPosesByPalletIdParams) =>
    [...posesKeys.all, { by: "pallet" as const, palletId, ...params }] as const,
  byArtikul: (artikul: string) =>
    [...posesKeys.all, { by: "artikul" as const, artikul }] as const,
};
