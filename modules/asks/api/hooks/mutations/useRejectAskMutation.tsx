import { rejectAskById } from "@/modules/asks/api/services/mutations/rejectAskById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useRejectAskMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (solverId: string) => rejectAskById(id, solverId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["asks", id] });
      queryClient.invalidateQueries({ queryKey: ["asks"] });
      queryClient.invalidateQueries({ queryKey: ["defs", "latest"] });
      queryClient.invalidateQueries({ queryKey: ["poses"] });
    },
    onError: () => {},
  });
}
