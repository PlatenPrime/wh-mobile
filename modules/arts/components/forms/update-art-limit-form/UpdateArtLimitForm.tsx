import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { SemanticColors } from "@/constants/theme";
import { useUpdateArtLimitMutation } from "@/modules/arts/api/hooks/mutations/useUpdateArtLimitMutation";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { useTheme } from "@/providers/theme-provider";
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, TouchableOpacity, View } from "react-native";
import { updateArtLimitSchema, type UpdateArtLimitFormData } from "./schema";

interface UpdateArtLimitFormProps {
  artData: ArtDto;
  onSuccess: () => void;
  onCancel: () => void;
}

export function UpdateArtLimitForm({
  artData,
  onSuccess,
  onCancel,
}: UpdateArtLimitFormProps) {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];

  const form = useForm<UpdateArtLimitFormData>({
    resolver: zodResolver(updateArtLimitSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      limit: artData.limit || 0,
    },
  });

  const updateMutation = useUpdateArtLimitMutation({
    artikul: artData.artikul,
  });
  const isSubmitting = updateMutation.isPending;

  const onSubmit = async (data: UpdateArtLimitFormData) => {
    if (updateMutation.isPending) {
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id: artData._id,
        data: { limit: data.limit },
      });
      onSuccess();
    } catch (error) {
      console.error("Помилка оновлення ліміту:", error);
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Помилка оновлення ліміту",
      });
    }
  };

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const limitValue = watch("limit");

  return (
    <View className="gap-4">
      <View className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Ліміт артикулу *
        </ThemedText>
        <Controller
          control={control}
          name="limit"
          render={({ field: { onChange, onBlur } }) => (
            <NumericDraftField
              value={limitValue === 0 ? "" : limitValue.toString()}
              onChange={(next) => {
                const numValue = next === "" ? 0 : Number.parseInt(next, 10);
                if (next !== "" && Number.isNaN(numValue)) return;
                setValue("limit", numValue, { shouldValidate: true });
                onChange(numValue);
              }}
              onBlur={onBlur}
              filter={filterDigitsInput}
              normalize={normalizeDigitsInput}
              placeholder="Введіть ліміт"
              placeholderTextColor={placeholder}
              accessibilityLabel="Ліміт артикулу"
              autoFocus
              editable={!isSubmitting}
              error={!!errors.limit}
            />
          )}
        />
        {errors.limit && (
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.limit.message}
          </ThemedText>
        )}
      </View>

      {errors.root && (
        <ThemedView className="rounded-lg border border-error-500 bg-error-50 p-3">
          <ThemedText type="default" className="text-xs text-error-700">
            {errors.root.message}
          </ThemedText>
        </ThemedView>
      )}

      <View className="flex-row gap-2">
        <TouchableOpacity
          className="flex-1 items-center justify-center rounded-lg border border-outline-50 bg-background-0 py-3"
          onPress={onCancel}
          disabled={isSubmitting}
        >
          <ThemedText type="defaultSemiBold">Скасувати</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 items-center justify-center rounded-lg py-3"
          style={{
            backgroundColor: isSubmitting
              ? SemanticColors.disabled
              : SemanticColors.primary,
            opacity: isSubmitting ? 0.5 : 1,
          }}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color={SemanticColors.white} />
          ) : (
            <ThemedText
              type="defaultSemiBold"
              style={{ color: SemanticColors.white }}
            >
              Зберегти
            </ThemedText>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
