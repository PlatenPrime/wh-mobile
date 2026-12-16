import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import {
  pullAskById,
  type PullAskRequest,
} from "@/modules/asks/api/services/mutations/pullAskById";
import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface UsePullAskMutationParams {
  askId: string;
}

export function usePullAskMutation({ askId }: UsePullAskMutationParams) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PullAskRequest) => pullAskById(askId, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.detail(askId) });
      void queryClient.invalidateQueries({ queryKey: asksKeys.pull(askId) });
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
      void queryClient.invalidateQueries({ queryKey: asksKeys.pulls() });
      void queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
    },
    onError: () => {},
  });
}
