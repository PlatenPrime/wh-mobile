import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import {
  updateAskActionsById,
  type UpdateAskActionsRequest,
} from "@/modules/asks/api/services/mutations/updateAskActionsById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateAskActionsMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateAskActionsRequest) =>
      updateAskActionsById(id, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
    },
    onError: () => {},
  });
}
