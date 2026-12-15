import {
  pullAskById,
  type PullAskRequest,
} from "@/modules/asks/api/services/mutations/pullAskById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface UsePullAskMutationParams {
  askId: string;
}

export function usePullAskMutation({ askId }: UsePullAskMutationParams) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PullAskRequest) => pullAskById(askId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["asks", askId] });
      queryClient.invalidateQueries({ queryKey: ["asks", askId, "pull"] });
      queryClient.invalidateQueries({ queryKey: ["asks"] });
      queryClient.invalidateQueries({ queryKey: ["asks", "pulls"] });
      queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
      queryClient.invalidateQueries({ queryKey: ["poses"] });
    },
    onError: () => {},
  });
}
