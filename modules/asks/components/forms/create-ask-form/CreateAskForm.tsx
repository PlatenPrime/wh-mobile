import { useFormDraft } from "@/hooks/use-form-draft";
import { SEARCH_DEBOUNCE_MS, useDebounce } from "@/hooks/useDebounce";
import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import { getArtsByParams } from "@/modules/arts/api/services/queries/getArtsByParams";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";
import { resolveArtPreview } from "@/modules/arts/logic/resolve-art-preview";
import { useCreateAskMutation } from "@/modules/asks/api/hooks/mutations/useCreateAskMutation";
import type { CreateAskRequest } from "@/modules/asks/api/services/mutations/createAsk";
import {
  createAskFormDefaultValues,
  createAskFormSchema,
  type CreateAskFormData,
} from "@/modules/asks/components/forms/create-ask-form/schema";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { CreateAskFormView } from "./CreateAskFormView";

const MIN_SEARCH_LENGTH = 3;
const CREATE_ASK_DRAFT_KEY = "form-draft:create-ask";
const DRAFT_PERSIST_MS = 300;

interface CreateAskFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  preFilledArtikul?: string;
}

export function CreateAskForm({
  onSuccess,
  onCancel,
  preFilledArtikul,
}: CreateAskFormProps) {
  const { user } = useAuth();

  const form = useForm<CreateAskFormData>({
    resolver: zodResolver(createAskFormSchema),
    defaultValues: {
      ...createAskFormDefaultValues,
      artikul: preFilledArtikul || createAskFormDefaultValues.artikul,
    },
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
  const com = watch("com");
  const sklad = watch("sklad");

  const {
    draft,
    isReady: isDraftReady,
    saveDraft,
    clearDraft,
  } = useFormDraft<CreateAskFormData>(CREATE_ASK_DRAFT_KEY);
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
      ...createAskFormDefaultValues,
      ...draft,
      artikul: preFilledArtikul || draft.artikul || "",
    });
  }, [isDraftReady, draft, reset, preFilledArtikul]);

  useEffect(() => {
    if (preFilledArtikul && preFilledArtikul !== artikul) {
      setValue("artikul", preFilledArtikul, { shouldValidate: true });
    }
  }, [preFilledArtikul, setValue, artikul]);

  useEffect(() => {
    if (!isDraftReady || !hasHydratedDraftRef.current) {
      return;
    }
    const handler = setTimeout(() => {
      void saveDraft({
        artikul: artikul ?? "",
        quant: quant ?? "",
        com: com ?? "",
        sklad,
      });
    }, DRAFT_PERSIST_MS);
    return () => clearTimeout(handler);
  }, [artikul, quant, com, sklad, isDraftReady, saveDraft]);

  const createMutation = useCreateAskMutation();

  const shouldFetchByArtikul = isCompleteArtikul(artikul);
  const searchArtikul = shouldFetchByArtikul
    ? formatArtikulInput(artikul)
    : undefined;
  const artQuery = useOneArtQuery(searchArtikul);
  const artData = resolveArtPreview(
    artQuery.data,
    searchArtikul,
    artQuery.isPlaceholderData,
  );
  const isArtLoading =
    shouldFetchByArtikul && (artQuery.isPending || artQuery.isFetching);

  const normalizedDraft = normalizeBar(artikul);
  const debouncedSearch = useDebounce(normalizedDraft, SEARCH_DEBOUNCE_MS);
  const shouldSearchArts =
    !shouldFetchByArtikul && debouncedSearch.length >= MIN_SEARCH_LENGTH;

  const artsSearchQuery = useQuery({
    queryKey: [...artsKeys.all, "ask-resolve", { search: debouncedSearch }],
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

  const onSubmit = async (data: CreateAskFormData) => {
    if (createMutation.isPending || isSubmitting) {
      return;
    }

    if (!user?._id) {
      form.setError("root", {
        message: "Користувач не знайдений. Будь ласка, увійдіть в систему.",
      });
      return;
    }

    try {
      const createData: CreateAskRequest = {
        artikul: formatArtikulInput(data.artikul.trim()),
        nameukr: artData?.nameukr,
        quant: data.quant && data.quant.trim() ? Number(data.quant) : undefined,
        com: data.com && data.com.trim() ? data.com.trim() : undefined,
        sklad: data.sklad,
        zone: artData?.zone,
        askerId: user._id,
      };

      await createMutation.mutateAsync(createData);
      await clearDraft();
      onSuccess?.();
      reset({
        ...createAskFormDefaultValues,
        artikul: preFilledArtikul || createAskFormDefaultValues.artikul,
      });
    } catch (error) {
      console.error("Помилка створення запиту:", error);
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Помилка створення запиту",
      });
    }
  };

  const isFormSubmitting = isSubmitting || createMutation.isPending;

  return (
    <CreateAskFormView
      form={form}
      artikul={artikul}
      onArtikulChange={handleArtikulChange}
      isSubmitting={isFormSubmitting}
      isArtLoading={isArtLoading || isSearchLoading}
      artData={artData}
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
