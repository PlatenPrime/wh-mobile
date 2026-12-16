import type { IPallet } from "@/modules/pallets/api/types";

import { useFormDraft } from "@/hooks/use-form-draft";
import { SEARCH_DEBOUNCE_MS, useDebounce } from "@/hooks/useDebounce";
import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import { getArtsByParams } from "@/modules/arts/api/services/queries/getArtsByParams";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";
import { useCreatePosMutation } from "@/modules/poses/api/hooks/mutations/useCreatePosMutation";
import { useUpdatePosByIdMutation } from "@/modules/poses/api/hooks/mutations/useUpdatePosByIdMutation";
import { CreatePosFormView } from "@/modules/poses/components/forms/create-pos-form/CreatePosFormView";
import {
  createPosFormDefaultValues,
  createPosFormSchema,
  type CreatePosFormData,
} from "@/modules/poses/components/forms/create-pos-form/schema";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

const MIN_SEARCH_LENGTH = 3;
const CREATE_POS_DRAFT_KEY = "form-draft:create-pos";
const DRAFT_PERSIST_MS = 300;

interface CreatePosFormProps {
  pallet: IPallet;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CreatePosForm({
  pallet,
  onSuccess,
  onCancel,
}: CreatePosFormProps) {
  const form = useForm<CreatePosFormData>({
    resolver: zodResolver(createPosFormSchema),
    defaultValues: createPosFormDefaultValues,
    // Draft barcode stays typable; completeness errors only after submit/revalidate.
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    watch,
    setValue,
    reset,
    clearErrors,
    formState: { isSubmitting },
  } = form;
  const artikul = watch("artikul");
  const quant = watch("quant");
  const boxes = watch("boxes");
  const sklad = watch("sklad");
  const comment = watch("comment");
  const date = watch("date");

  const {
    draft,
    isReady: isDraftReady,
    saveDraft,
    clearDraft,
  } = useFormDraft<CreatePosFormData>(CREATE_POS_DRAFT_KEY);
  const hasHydratedDraftRef = useRef(false);

  useEffect(() => {
    if (!isDraftReady || hasHydratedDraftRef.current) {
      return;
    }
    hasHydratedDraftRef.current = true;
    if (!draft) {
      return;
    }
    reset({
      ...createPosFormDefaultValues,
      ...draft,
    });
  }, [isDraftReady, draft, reset]);

  useEffect(() => {
    if (!isDraftReady || !hasHydratedDraftRef.current) {
      return;
    }
    const handler = setTimeout(() => {
      void saveDraft({
        artikul: artikul ?? "",
        quant: typeof quant === "number" ? quant : 0,
        boxes: typeof boxes === "number" ? boxes : 0,
        sklad: sklad ?? "pogrebi",
        date: date ?? "",
        comment: comment ?? "",
      });
    }, DRAFT_PERSIST_MS);
    return () => clearTimeout(handler);
  }, [artikul, quant, boxes, sklad, date, comment, isDraftReady, saveDraft]);

  const createPosMutation = useCreatePosMutation(pallet);
  const updatePosMutation = useUpdatePosByIdMutation();

  const shouldFetchByArtikul = isCompleteArtikul(artikul);
  const searchArtikul = shouldFetchByArtikul
    ? formatArtikulInput(artikul)
    : undefined;
  const artQuery = useOneArtQuery(searchArtikul);
  const artData = artQuery.data ?? undefined;
  const isArtLoading = artQuery.isPending && shouldFetchByArtikul;

  const normalizedDraft = normalizeBar(artikul);
  const debouncedSearch = useDebounce(normalizedDraft, SEARCH_DEBOUNCE_MS);
  const shouldSearchArts =
    !shouldFetchByArtikul && debouncedSearch.length >= MIN_SEARCH_LENGTH;

  const artsSearchQuery = useQuery({
    queryKey: [...artsKeys.all, "pos-resolve", { search: debouncedSearch }],
    queryFn: ({ signal }) =>
      getArtsByParams({
        page: 1,
        limit: 10,
        search: debouncedSearch,
        signal,
      }),
    enabled: shouldSearchArts,
  });

  const searchCandidates: ArtDto[] = shouldSearchArts
    ? (artsSearchQuery.data?.data ?? [])
    : [];
  const isSearchLoading = shouldSearchArts && artsSearchQuery.isFetching;
  const hasSearchSettled =
    shouldSearchArts &&
    !artsSearchQuery.isFetching &&
    artsSearchQuery.isFetched;
  const isSearchEmpty = hasSearchSettled && searchCandidates.length === 0;

  const lastAutoResolvedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!shouldSearchArts || artsSearchQuery.isFetching) {
      return;
    }
    if (searchCandidates.length !== 1) {
      return;
    }
    const only = searchCandidates[0];
    const formatted = formatArtikulInput(only.artikul);
    if (lastAutoResolvedRef.current === formatted) {
      return;
    }
    lastAutoResolvedRef.current = formatted;
    setValue("artikul", formatted, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    clearErrors("artikul");
  }, [
    shouldSearchArts,
    artsSearchQuery.isFetching,
    searchCandidates,
    setValue,
    clearErrors,
  ]);

  const existingPos = pallet.poses.find(
    (pos) =>
      pos.artikul === formatArtikulInput(artikul) &&
      pos.sklad === watch("sklad"),
  );

  const handleQuantChange = (value: string) => {
    if (value === "" || value === "-") {
      setValue("quant", 0, { shouldValidate: true });
      return;
    }
    const numValue = Number.parseInt(value, 10);
    if (!Number.isNaN(numValue)) {
      setValue("quant", numValue, { shouldValidate: true });
    }
  };

  const handleBoxesChange = (value: string) => {
    if (value === "" || value === "-") {
      setValue("boxes", 0, { shouldValidate: true });
      return;
    }
    const numValue = Number.parseInt(value, 10);
    if (!Number.isNaN(numValue)) {
      setValue("boxes", numValue, { shouldValidate: true });
    }
  };

  const onSubmit = async (data: CreatePosFormData) => {
    if (
      createPosMutation.isPending ||
      updatePosMutation.isPending ||
      isSubmitting
    ) {
      return;
    }

    // Completeness is enforced by createPosFormSchema via handleSubmit.
    const formattedArtikul = formatArtikulInput(data.artikul);

    try {
      if (existingPos) {
        await updatePosMutation.mutateAsync({
          id: existingPos._id,
          data: {
            quant: existingPos.quant + data.quant,
            boxes: existingPos.boxes + data.boxes,
          },
        });
        await clearDraft();
        reset(createPosFormDefaultValues);
        onSuccess?.();
      } else {
        await createPosMutation.mutateAsync({
          palletId: pallet._id,
          rowId: pallet.row,
          artikul: formattedArtikul,
          nameukr: artData?.nameukr,
          quant: data.quant,
          boxes: data.boxes,
          sklad: data.sklad,
        });
        await clearDraft();
        reset(createPosFormDefaultValues);
        onSuccess?.();
      }
    } catch (error) {
      console.error("Error creating/updating pos:", error);
      form.setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "Помилка створення/оновлення позиції",
      });
    }
  };

  const handleArtikulChange = (value: string) => {
    lastAutoResolvedRef.current = null;
    setValue("artikul", value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleSelectCandidate = (art: ArtDto) => {
    const formatted = formatArtikulInput(art.artikul);
    lastAutoResolvedRef.current = formatted;
    setValue("artikul", formatted, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    clearErrors("artikul");
  };

  const isFormSubmitting =
    isSubmitting || createPosMutation.isPending || updatePosMutation.isPending;

  return (
    <CreatePosFormView
      form={form}
      artikul={artikul}
      onArtikulChange={handleArtikulChange}
      onQuantChange={handleQuantChange}
      onBoxesChange={handleBoxesChange}
      isSubmitting={isFormSubmitting}
      isArtLoading={isArtLoading || isSearchLoading}
      artData={artData ?? undefined}
      existingPos={existingPos}
      searchCandidates={
        searchCandidates.length > 1 ? searchCandidates : undefined
      }
      isSearchEmpty={isSearchEmpty}
      onSelectCandidate={handleSelectCandidate}
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  );
}
