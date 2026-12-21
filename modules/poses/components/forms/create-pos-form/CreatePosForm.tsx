import type { IPallet } from "@/modules/pallets/api/types";

import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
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
import { useRef } from "react";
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

  const createPosMutation = useCreatePosMutation(pallet);
  const updatePosMutation = useUpdatePosByIdMutation();
  const submitLockRef = useRef(false);

  const shouldFetchByArtikul = isCompleteArtikul(artikul);
  const searchArtikul = shouldFetchByArtikul
    ? formatArtikulInput(artikul)
    : undefined;
  const artQuery = useOneArtQuery(searchArtikul);
  // Missing catalog card is a valid create path: keep preview empty.
  const artData = artQuery.data ?? undefined;
  const isArtLoading = artQuery.isPending && shouldFetchByArtikul;

  const existingPos = pallet.poses.find(
    (pos) => pos.artikul === formatArtikulInput(artikul) && pos.sklad === sklad,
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
    // handleSubmit sets RHF isSubmitting before this callback. Guarding on
    // that flag aborts create on native, where the state update lands first.
    if (
      submitLockRef.current ||
      createPosMutation.isPending ||
      updatePosMutation.isPending
    ) {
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
      onArtikulChange={handleArtikulChange}
      onQuantChange={handleQuantChange}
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
