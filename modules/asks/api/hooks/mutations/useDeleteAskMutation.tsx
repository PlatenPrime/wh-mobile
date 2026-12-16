import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { deleteAskById } from "@/modules/asks/api/services/mutations/deleteAskById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteAskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAskById(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: asksKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
    },
    onError: () => {},
  });
}
