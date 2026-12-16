import { deletePalletEmptyPoses } from "@/modules/pallets/api/services/mutations/deletePalletEmptyPoses";
import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeletePalletEmptyPosesMutation({
  palletId,
  palletTitle,
  rowId,
  rowTitle,
}: {
  palletId: string;
  palletTitle: string;
  rowId?: string;
  rowTitle?: string;
}) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deletePalletEmptyPoses(palletId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
      void queryClient.invalidateQueries({
        queryKey: posesKeys.byPallet(palletId),
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { id: palletId }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { palletId }],
      });
      queryClient.invalidateQueries({ queryKey: ["pallets"] });
      if (rowId) {
        queryClient.invalidateQueries({
          queryKey: ["pallets", { by: "row", rowId }],
        });
        queryClient.invalidateQueries({
          queryKey: ["row", { rowId }],
        });
      }
      if (rowTitle) {
        queryClient.invalidateQueries({
          queryKey: ["row", { rowTitle }],
        });
      }
    },
    onError: () => {},
  });
}
