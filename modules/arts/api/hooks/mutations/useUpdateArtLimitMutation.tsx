import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import {
  updateArtLimitById,
  type UpdateArtLimitRequest,
} from "@/modules/arts/api/services/mutations/updateArtLimitById";
import type { ArtDto, ArtsDto } from "@/modules/arts/api/types/dto";
import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";

interface UseUpdateArtLimitMutationProps {
  artikul: string;
}

type ArtsInfiniteCache = InfiniteData<ArtsDto>;

export function useUpdateArtLimitMutation({
  artikul,
}: UseUpdateArtLimitMutationProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateArtLimitRequest }) =>
      updateArtLimitById(id, data),

    onMutate: async ({ data }) => {
      await queryClient.cancelQueries({ queryKey: artsKeys.detail(artikul) });
      await queryClient.cancelQueries({ queryKey: artsKeys.all });

      const previousDetail = queryClient.getQueryData<ArtDto | null>(
        artsKeys.detail(artikul),
      );

      if (previousDetail) {
        queryClient.setQueryData<ArtDto>(artsKeys.detail(artikul), {
          ...previousDetail,
          limit: data.limit,
        });
      }

      const previousInfinite = queryClient.getQueriesData<ArtsInfiniteCache>({
        queryKey: [...artsKeys.all, "infinite"],
      });

      queryClient.setQueriesData<ArtsInfiniteCache>(
        { queryKey: [...artsKeys.all, "infinite"] },
        (old) => {
          if (!old?.pages) {
            return old;
          }
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: page.data.map((art) =>
                art.artikul === artikul ? { ...art, limit: data.limit } : art,
              ),
            })),
          };
        },
      );

      return { previousDetail, previousInfinite };
    },

    onError: (_error, _vars, context) => {
      if (context?.previousDetail !== undefined) {
        queryClient.setQueryData(
          artsKeys.detail(artikul),
          context.previousDetail,
        );
      }
      if (context?.previousInfinite) {
        for (const [key, data] of context.previousInfinite) {
          queryClient.setQueryData(key, data);
        }
      }
    },

    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: artsKeys.detail(artikul),
      });
      void queryClient.invalidateQueries({ queryKey: artsKeys.all });
    },
  });
}
