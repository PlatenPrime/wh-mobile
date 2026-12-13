import { apiRequest } from "@/lib/api/http-client";
import type { RowDto } from "@/modules/rows/api/types/dto";

export const getRows = async ({
  signal,
}: {
  signal?: AbortSignal;
}): Promise<RowDto[]> => {
  return apiRequest<RowDto[]>("rows", {
    signal,
    errorMessage: "Failed to fetch rows",
  });
};
