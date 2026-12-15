import { completeAskById } from "@/modules/asks/api/services/mutations/completeAskById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCompleteAskMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (solverId: string) => completeAskById(id, solverId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["asks", id] });
      queryClient.invalidateQueries({ queryKey: ["asks"] });
      queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
      queryClient.invalidateQueries({ queryKey: ["poses"] });
    },
    onError: () => {},
  });
}
