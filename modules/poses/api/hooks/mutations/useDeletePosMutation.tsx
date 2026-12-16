import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { deletePos } from "@/modules/poses/api/services/mutations/deletePos";
import type { IPos } from "@/modules/poses/api/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeletePosMutation(pos: IPos) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePos(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
      void queryClient.invalidateQueries({
        queryKey: posesKeys.byPallet(pos.pallet),
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { palletId: pos.pallet }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { id: pos.pallet }],
      });
      queryClient.invalidateQueries({ queryKey: ["pallets"] });
      queryClient.invalidateQueries({
        queryKey: ["pallets", { by: "row", rowId: pos.row }],
      });
      queryClient.invalidateQueries({
        queryKey: ["row", { rowId: pos.row }],
      });
      if (pos.rowTitle) {
        queryClient.invalidateQueries({
          queryKey: ["row", { rowTitle: pos.rowTitle }],
        });
      }
    },
    onError: () => {},
  });
}
