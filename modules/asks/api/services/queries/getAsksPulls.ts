import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type {
  GetAsksPullsResponse,
  PositionsBySector,
} from "@/modules/asks/api/types/dto";

export const getAsksPulls = async (
  signal?: AbortSignal,
): Promise<GetAsksPullsResponse> => {
  const response = await apiRequest<unknown>("asks/pulls", {
    signal,
    errorMessage: "Failed to fetch asks pulls",
  });
  const data = unwrapData<{ positionsBySector: PositionsBySector[] }>(response);
  const positionsBySector = [...data.positionsBySector].sort(
    (a, b) => a.sector - b.sector,
  );
  return { positionsBySector };
};
