import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import {
  applyOptimisticAskStatus,
  restoreOptimisticAskStatus,
} from "@/modules/asks/api/hooks/mutations/optimistic-ask-status";
import { rejectAskById } from "@/modules/asks/api/services/mutations/rejectAskById";
import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useRejectAskMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (solverId: string) => rejectAskById(id, solverId),

    onMutate: async () => applyOptimisticAskStatus(queryClient, id, "rejected"),

    onError: (_error, _vars, context) => {
      restoreOptimisticAskStatus(queryClient, id, context);
    },

    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
    },
  });
}
