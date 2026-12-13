import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import {
  updateArtLimitById,
  type UpdateArtLimitRequest,
} from "@/modules/arts/api/services/mutations/updateArtLimitById";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface UseUpdateArtLimitMutationProps {
  artikul: string;
}

export function useUpdateArtLimitMutation({
  artikul,
}: UseUpdateArtLimitMutationProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateArtLimitRequest }) =>
      updateArtLimitById(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: artsKeys.detail(artikul),
      });
      queryClient.invalidateQueries({ queryKey: artsKeys.all });
    },
    onError: () => {},
  });
}
