import { boxesKeys } from "@/modules/boxes/api/hooks/queryKeys";
import { createBox } from "@/modules/boxes/api/services/mutations/createBox";
import type { BoxDto, CreateBoxDto } from "@/modules/boxes/api/types/dto";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateBoxMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBoxDto) => createBox(data),
    onSuccess: (created) => {
      queryClient.setQueryData<BoxDto[]>(boxesKeys.collection, (current) => {
        if (!current) {
          return [created];
        }
        if (current.some((box) => box._id === created._id)) {
          return current.map((box) =>
            box._id === created._id ? created : box,
          );
        }
        return [...current, created];
      });
      void queryClient.invalidateQueries({ queryKey: boxesKeys.all });
    },
    onError: () => {},
  });
}
