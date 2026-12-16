import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { updatePos } from "@/modules/poses/api/services/mutations/updatePos";
import type { IPos, UpdatePosDto } from "@/modules/poses/api/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdatePosByIdMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePosDto }) =>
      updatePos(id, data),

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: posesKeys.all });

      const previousLists = queryClient.getQueriesData({
        queryKey: posesKeys.all,
      });

      const patch: Partial<Pick<IPos, "quant" | "boxes" | "sklad">> = {};
      if (typeof data.quant === "number") {
        patch.quant = data.quant;
      }
      if (typeof data.boxes === "number") {
        patch.boxes = data.boxes;
      }
      if (typeof data.sklad === "string") {
        patch.sklad = data.sklad;
      }

      queryClient.setQueriesData<IPos[]>({ queryKey: posesKeys.all }, (old) => {
        if (!Array.isArray(old)) {
          return old;
        }
        return old.map((item) =>
          item._id === id ? { ...item, ...patch } : item,
        );
      });

      return { previousLists };
    },

    onError: (_error, _vars, context) => {
      if (!context?.previousLists) {
        return;
      }
      for (const [key, data] of context.previousLists) {
        queryClient.setQueryData(key, data);
      }
    },

    onSettled: (response) => {
      void queryClient.invalidateQueries({ queryKey: posesKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["pallets"] });

      if (response) {
        const pos = response;
        void queryClient.invalidateQueries({
          queryKey: ["pallet", { palletId: pos.pallet }],
        });
        void queryClient.invalidateQueries({
          queryKey: ["pallet", { id: pos.pallet }],
        });
        void queryClient.invalidateQueries({
          queryKey: ["row", { rowId: pos.row }],
        });
        if (pos.rowData?.title) {
          void queryClient.invalidateQueries({
            queryKey: ["row", { rowTitle: pos.rowData.title }],
          });
        }
      } else {
        void queryClient.invalidateQueries({ queryKey: ["row"] });
      }
    },
  });
}
