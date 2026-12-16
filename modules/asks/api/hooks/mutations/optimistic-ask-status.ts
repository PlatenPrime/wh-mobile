import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import type {
  AskDto,
  AskStatus,
  GetAsksByArtikulResponse,
  GetAsksByDateResponse,
} from "@/modules/asks/api/types/dto";
import type { QueryClient, QueryKey } from "@tanstack/react-query";

type AskListCache = GetAsksByDateResponse | GetAsksByArtikulResponse;

export interface OptimisticAskStatusSnapshot {
  previousAsk: AskDto | null | undefined;
  previousLists: [QueryKey, unknown][];
}

function isAskListCache(value: unknown): value is AskListCache {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as Partial<AskListCache>;
  if (!Array.isArray(candidate.data)) {
    return false;
  }
  return "date" in candidate || "artikul" in candidate;
}

function recountStatuses(asks: AskDto[]) {
  return {
    newCount: asks.filter((ask) => ask.status === "new").length,
    processingCount: asks.filter((ask) => ask.status === "processing").length,
    completedCount: asks.filter((ask) => ask.status === "completed").length,
    rejectedCount: asks.filter((ask) => ask.status === "rejected").length,
  };
}

/**
 * Optimistically set ask status on detail + by-date / by-artikul list caches.
 * Returns snapshots for onError rollback.
 */
export async function applyOptimisticAskStatus(
  queryClient: QueryClient,
  id: string,
  status: AskStatus,
): Promise<OptimisticAskStatusSnapshot> {
  await queryClient.cancelQueries({ queryKey: asksKeys.detail(id) });
  await queryClient.cancelQueries({ queryKey: asksKeys.all });

  const previousAsk = queryClient.getQueryData<AskDto | null>(
    asksKeys.detail(id),
  );
  const previousLists = queryClient.getQueriesData({
    queryKey: asksKeys.all,
  });

  if (previousAsk) {
    queryClient.setQueryData<AskDto>(asksKeys.detail(id), {
      ...previousAsk,
      status,
    });
  }

  queryClient.setQueriesData({ queryKey: asksKeys.all }, (old) => {
    if (!isAskListCache(old)) {
      return old;
    }
    if (!old.data.some((ask) => ask._id === id)) {
      return old;
    }
    const data = old.data.map((ask) =>
      ask._id === id ? { ...ask, status } : ask,
    );
    return {
      ...old,
      data,
      count: data.length,
      ...recountStatuses(data),
    };
  });

  return { previousAsk, previousLists };
}

export function restoreOptimisticAskStatus(
  queryClient: QueryClient,
  id: string,
  snapshot: OptimisticAskStatusSnapshot | undefined,
): void {
  if (!snapshot) {
    return;
  }
  if (snapshot.previousAsk !== undefined) {
    queryClient.setQueryData(asksKeys.detail(id), snapshot.previousAsk);
  }
  for (const [key, data] of snapshot.previousLists) {
    queryClient.setQueryData(key, data);
  }
}
