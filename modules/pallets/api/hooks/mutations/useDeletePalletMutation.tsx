import { deletePallet } from "@/modules/pallets/api/services/mutations/deletePallet";
import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeletePalletMutation(
  rowId: string,
  rowTitle?: string,
  palletId?: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePallet(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
      if (palletId) {
        void queryClient.invalidateQueries({
          queryKey: posesKeys.byPallet(palletId),
        });
        queryClient.invalidateQueries({
          queryKey: ["pallet", { palletId }],
        });
        queryClient.invalidateQueries({
          queryKey: ["pallet", { id: palletId }],
        });
      }
      queryClient.invalidateQueries({ queryKey: ["pallets"] });
      queryClient.invalidateQueries({
        queryKey: ["pallets", { by: "row", rowId }],
      });
      queryClient.invalidateQueries({ queryKey: ["row", { rowId }] });
      if (rowTitle) {
        queryClient.invalidateQueries({ queryKey: ["row", { rowTitle }] });
      }
    },
    onError: () => {},
  });
}
