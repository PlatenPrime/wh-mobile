import { apiRequest } from "@/lib/api/http-client";

export const deleteAskById = async (
  id: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest(`asks/${id}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete ask",
  });
};
