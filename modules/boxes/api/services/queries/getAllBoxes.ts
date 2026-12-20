import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { BoxDto } from "@/modules/boxes/api/types/dto";

export const getAllBoxes = async ({
  signal,
}: {
  signal?: AbortSignal;
} = {}): Promise<BoxDto[]> => {
  const response = await apiRequest<unknown>("boxes/all", {
    signal,
    errorMessage: "Failed to fetch boxes",
  });
  return unwrapData<BoxDto[]>(response);
};
