import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import {
  createAsk,
  type CreateAskRequest,
} from "@/modules/asks/api/services/mutations/createAsk";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateAskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAskRequest) => createAsk(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
    },
    onError: () => {},
  });
}
