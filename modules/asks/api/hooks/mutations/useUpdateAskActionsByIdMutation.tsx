import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import {
  updateAskActionsById,
  type UpdateAskActionsRequest,
} from "@/modules/asks/api/services/mutations/updateAskActionsById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateAskActionsByIdMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAskActionsRequest }) =>
      updateAskActionsById(id, data),
    onSuccess: (_, { id }) => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
    },
    onError: () => {},
  });
}
