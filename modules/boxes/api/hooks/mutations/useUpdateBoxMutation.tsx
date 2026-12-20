import { boxesKeys } from "@/modules/boxes/api/hooks/queryKeys";
import { updateBox } from "@/modules/boxes/api/services/mutations/updateBox";
import type { BoxDto, UpdateBoxDto } from "@/modules/boxes/api/types/dto";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateBoxMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBoxDto }) =>
      updateBox(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData<BoxDto[]>(boxesKeys.collection, (current) => {
        if (!current) {
          return [updated];
        }
        return current.map((box) => (box._id === updated._id ? updated : box));
      });
      void queryClient.invalidateQueries({ queryKey: boxesKeys.all });
    },
    onError: () => {},
  });
}
