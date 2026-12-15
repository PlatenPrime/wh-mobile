import { useMutation, useQueryClient } from "@tanstack/react-query";
import { movePalletPoses } from "@/modules/pallets/api/services/mutations/movePalletPoses";
import type { IPallet } from "@/modules/pallets/api/types";

interface UseMovePalletPosesMutationArgs {
  pallet: IPallet;
}

export function useMovePalletPosesMutation({
  pallet,
}: UseMovePalletPosesMutationArgs) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (targetPalletId: string) =>
      movePalletPoses(pallet._id, targetPalletId),
    onSuccess: (data, targetPalletId) => {
      // Инвалидируем source pallet
      queryClient.invalidateQueries({ queryKey: ["poses"] });
      queryClient.invalidateQueries({
        queryKey: ["poses", { by: "pallet", palletId: pallet._id }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { id: pallet._id }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { palletId: pallet._id }],
      });
      queryClient.invalidateQueries({ queryKey: ["pallets"] });
      queryClient.invalidateQueries({
        queryKey: ["pallets", { by: "row", rowId: pallet.row }],
      });
      queryClient.invalidateQueries({
        queryKey: ["row", { rowId: pallet.row }],
      });
      if (pallet.rowData?.title) {
        queryClient.invalidateQueries({
          queryKey: ["row", { rowTitle: pallet.rowData.title }],
        });
      }

      // Target keys: use returned pallet id when present, else mutation arg
      const targetId = data?._id ?? targetPalletId;
      queryClient.invalidateQueries({
        queryKey: ["poses", { by: "pallet", palletId: targetId }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { id: targetId }],
      });
      queryClient.invalidateQueries({
        queryKey: ["pallet", { palletId: targetId }],
      });

      if (data) {
        queryClient.invalidateQueries({
          queryKey: ["pallets", { by: "row", rowId: data.row }],
        });
        if (data.rowData) {
          queryClient.invalidateQueries({
            queryKey: ["row", { rowId: data.rowData._id }],
          });
          if (data.rowData.title) {
            queryClient.invalidateQueries({
              queryKey: ["row", { rowTitle: data.rowData.title }],
            });
          }
        }
      }
    },
    onError: () => {},
  });
}
