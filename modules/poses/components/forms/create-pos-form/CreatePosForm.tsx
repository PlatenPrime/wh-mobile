import type { IPallet } from "@/modules/pallets/api/types";

import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import { resolveArtPreview } from "@/modules/arts/logic/resolve-art-preview";
import { useCreatePosMutation } from "@/modules/poses/api/hooks/mutations/useCreatePosMutation";
import { useUpdatePosByIdMutation } from "@/modules/poses/api/hooks/mutations/useUpdatePosByIdMutation";
import { CreatePosFormView } from "@/modules/poses/components/forms/create-pos-form/CreatePosFormView";
import {
  createPosFormDefaultValues,
  createPosFormSchema,
  type CreatePosFormData,
} from "@/modules/poses/components/forms/create-pos-form/schema";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import {
  appendMultiplyOperator,
  isQuantExpressionSubmittable,
  normalizeQuantMultiplyInput,
  parseQuantExpression,
} from "@/utils/quant-multiply";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm, useFormState, useWatch } from "react-hook-form";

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
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const { setValue, reset, control } = form;
  const artikul = useWatch({ control, name: "artikul" }) ?? "";
  const sklad = useWatch({ control, name: "sklad" });
  const { isSubmitting } = useFormState({ control });
  const [quantDraft, setQuantDraft] = useState("");
  const quantDraftRef = useRef("");

  const createPosMutation = useCreatePosMutation(pallet);
  const updatePosMutation = useUpdatePosByIdMutation();
  const submitLockRef = useRef(false);

  const shouldFetchByArtikul = isCompleteArtikul(artikul);
  const searchArtikul = shouldFetchByArtikul
    ? formatArtikulInput(artikul)
    : undefined;
  const artQuery = useOneArtQuery(searchArtikul);
  // Missing catalog card is a valid create path: keep preview empty.
  const artData = resolveArtPreview(
    artQuery.data,
    searchArtikul,
    artQuery.isPlaceholderData,
  );
  const isArtLoading =
    shouldFetchByArtikul && (artQuery.isPending || artQuery.isFetching);

  const existingPos = pallet.poses.find(
    (pos) => pos.artikul === formatArtikulInput(artikul) && pos.sklad === sklad,
  );

  const applyQuantDraft = (value: string) => {
    quantDraftRef.current = value;
    setQuantDraft(value);
    const parsed = parseQuantExpression(value);

    if (parsed.status === "plain") {
      setValue("quant", parsed.quant, { shouldValidate: true });
      return;
    }

    if (parsed.status === "multiply") {
      setValue("quant", parsed.quant, { shouldValidate: true });
      setValue("boxes", parsed.right, { shouldValidate: true });
      return;
    }

    setValue("quant", 0, { shouldValidate: true });
  };

  const handleQuantChange = (value: string) => {
    applyQuantDraft(value);
  };

  const handleQuantBlur = () => {
    applyQuantDraft(normalizeQuantMultiplyInput(quantDraftRef.current));
  };

  const handleInsertMultiply = () => {
    applyQuantDraft(appendMultiplyOperator(quantDraftRef.current));
  };

  const resetForm = () => {
    reset(createPosFormDefaultValues);
    quantDraftRef.current = "";
    setQuantDraft("");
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
    // handleSubmit sets RHF isSubmitting before this callback. Guarding on
    // that flag aborts create on native, where the state update lands first.
    if (
      submitLockRef.current ||
      createPosMutation.isPending ||
      updatePosMutation.isPending
    ) {
      return;
    }

    if (!isQuantExpressionSubmittable(quantDraft)) {
      return;
    }

    submitLockRef.current = true;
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
        resetForm();
        onSuccess?.();
      } else {
        await createPosMutation.mutateAsync({
          palletId: pallet._id,
          rowId: pallet.row,
          artikul: formattedArtikul,
          nameukr:
            artData?.artikul === formattedArtikul ? artData.nameukr : undefined,
          quant: data.quant,
          boxes: data.boxes,
          sklad: data.sklad,
        });
        resetForm();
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
    } finally {
      submitLockRef.current = false;
    }
  };

  const handleArtikulChange = (value: string) => {
    setValue("artikul", value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const isFormSubmitting =
    isSubmitting || createPosMutation.isPending || updatePosMutation.isPending;

  return (
    <CreatePosFormView
      form={form}
      quantDraft={quantDraft}
      isQuantReady={isQuantExpressionSubmittable(quantDraft)}
      onArtikulChange={handleArtikulChange}
      onQuantChange={handleQuantChange}
      onQuantBlur={handleQuantBlur}
      onInsertMultiply={handleInsertMultiply}
      onBoxesChange={handleBoxesChange}
      isSubmitting={isFormSubmitting}
      isArtLoading={isArtLoading}
      artData={artData}
      existingPos={existingPos}
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  );
}
