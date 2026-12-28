import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedInput,
  ThemedInputField,
  ThemedInputSlot,
  ThemedPressable,
  ThemedText,
  ThemedView,
  ThemedVStack,
} from "@/components/themed";
import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import { SharikImage } from "@/components/shared/sharik-image";
import { sklads } from "@/constants/sklad";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import { ArtBar } from "@/modules/arts/components/elements/art-bar/ArtBar";
import { ArtZone } from "@/modules/arts/components/elements/art-zone/ArtZone";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import type { IPos } from "@/modules/poses/api/types";
import { useTheme } from "@/providers/theme-provider";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import {
  filterQuantMultiplyInput,
  parseQuantExpression,
} from "@/utils/quant-multiply";
import type { UseFormReturn } from "react-hook-form";
import { Controller, useFormState, useWatch } from "react-hook-form";
import { ActivityIndicator } from "react-native";
import type { CreatePosFormData } from "./schema";

interface CreatePosFormViewProps {
  form: UseFormReturn<CreatePosFormData>;
  quantDraft: string;
  isQuantReady: boolean;
  onArtikulChange: (value: string) => void;
  onQuantChange: (value: string) => void;
  onQuantBlur: () => void;
  onInsertMultiply: () => void;
  onBoxesChange: (value: string) => void;
  isSubmitting: boolean;
  isArtLoading: boolean;
  artData?: ArtDto;
  existingPos?: IPos;
  onSubmit: (data: CreatePosFormData) => void;
  onCancel?: () => void;
  hideActions?: boolean;
}

function canSubmitCreatePos(
  values: {
    artikul?: string;
    quant?: number;
    boxes?: number;
    sklad?: string;
  },
  isQuantReady: boolean,
): boolean {
  const artikulResolved = isCompleteArtikul(values.artikul ?? "");
  const quantValid = typeof values.quant === "number" && values.quant > 0;
  const boxesValid = typeof values.boxes === "number" && values.boxes > 0;
  const skladValid = Boolean(values.sklad && values.sklad.length > 0);

  return (
    artikulResolved && isQuantReady && quantValid && boxesValid && skladValid
  );
}

function multiplyHint(quantDraft: string): string | null {
  const parsed = parseQuantExpression(quantDraft);
  if (parsed.status !== "multiply") {
    return null;
  }

  return `Буде записано: ${formatDisplayNumber(parsed.quant)} (${formatDisplayNumber(parsed.left)} × ${formatDisplayNumber(parsed.right)})`;
}

export function CreatePosFormView({
  form,
  quantDraft,
  isQuantReady,
  onArtikulChange,
  onQuantChange,
  onQuantBlur,
  onInsertMultiply,
  onBoxesChange,
  isSubmitting,
  isArtLoading,
  artData,
  existingPos,
  onSubmit,
  onCancel,
  hideActions = false,
}: CreatePosFormViewProps) {
  const { control, handleSubmit } = form;
  const { errors } = useFormState({ control });
  const watchedValues = useWatch({ control });

  const iconColor = useIconColor();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const canSubmit = canSubmitCreatePos(watchedValues, isQuantReady);
  const quantMultiplyHint = multiplyHint(quantDraft);

  const renderArtInfo = () => {
    return (
      <ThemedBox
        className="rounded-2xl border border-outline-50 bg-background-50 p-3"
        style={{ minHeight: 120 }}
      >
        {artData ? (
          <ThemedVStack className="gap-2">
            <ThemedHStack className="items-center gap-3">
              <SharikImage
                artikul={artData.artikul}
                size="prev"
                style={{ width: 60, height: 60, borderRadius: 8 }}
              />
              <ThemedBox className="flex-1">
                <ThemedText type="bodyStrong">{artData.artikul}</ThemedText>
                <ThemedText type="body" numberOfLines={2}>
                  {artData.nameukr ?? artData.artikul}
                </ThemedText>
              </ThemedBox>
            </ThemedHStack>
            <ArtZone artData={artData} />
            <ArtBar bar={artData.bar} />
          </ThemedVStack>
        ) : (
          <ThemedBox className="flex-1 items-center justify-center">
            <ThemedText type="caption" className="text-center">
              Введіть артикул для перегляду
            </ThemedText>
          </ThemedBox>
        )}
      </ThemedBox>
    );
  };

  return (
    <ThemedBox className="gap-4">
      {renderArtInfo()}

      <ThemedBox className="gap-2">
        <ThemedText type="label">Артикул *</ThemedText>
        <Controller
          control={control}
          name="artikul"
          render={({ field: { onChange, onBlur, value } }) => (
            <ThemedInput
              className={`rounded-2xl border bg-background-0 ${
                errors.artikul ? "border-error-500" : "border-outline-50"
              }`}
            >
              <ThemedInputField
                value={value || ""}
                onChangeText={(next) => {
                  onChange(next);
                  onArtikulChange(next);
                }}
                onBlur={() => {
                  if (isCompleteArtikul(value || "")) {
                    const formatted = formatArtikulInput(value || "");
                    onChange(formatted);
                    onArtikulChange(formatted);
                  }
                  onBlur();
                }}
                placeholder="1111-1111"
                placeholderTextColor={placeholder}
                editable={!isSubmitting}
                autoCapitalize="none"
                autoCorrect={false}
                className="text-typography-900"
              />
            </ThemedInput>
          )}
        />
        {errors.artikul && (
          <ThemedText type="caption" className="text-error-600">
            {errors.artikul.message}
          </ThemedText>
        )}
        {isArtLoading && (
          <ThemedText type="caption">Пошук артикула...</ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="label">Кількість товару *</ThemedText>
        <ThemedInput
          className={`rounded-2xl border bg-background-0 ${
            errors.quant ? "border-error-500" : "border-outline-50"
          }`}
        >
          <ThemedInputField
            value={quantDraft}
            onChangeText={(text) => {
              onQuantChange(filterQuantMultiplyInput(text));
            }}
            onBlur={onQuantBlur}
            placeholder="Введіть кількість"
            placeholderTextColor={placeholder}
            accessibilityLabel="Кількість товару"
            editable={!isSubmitting}
            keyboardType="numeric"
            className="text-typography-900"
          />
          <ThemedInputSlot
            onPress={onInsertMultiply}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel="Помножити кількість"
            hitSlop={8}
          >
            <ThemedText type="bodyStrong">*</ThemedText>
          </ThemedInputSlot>
        </ThemedInput>
        {quantMultiplyHint ? (
          <ThemedText type="caption" className="text-info-700">
            {quantMultiplyHint}
          </ThemedText>
        ) : null}
        {errors.quant && (
          <ThemedText type="caption" className="text-error-600">
            {errors.quant.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="label">Кількість коробок *</ThemedText>
        <Controller
          control={control}
          name="boxes"
          render={({ field: { onChange, onBlur, value } }) => (
            <NumericDraftField
              value={value === 0 ? "" : value.toString()}
              onChange={(next) => {
                onBoxesChange(next);
                if (next === "" || next === "-") {
                  onChange(0);
                  return;
                }
                const numValue = Number.parseInt(next, 10);
                if (!Number.isNaN(numValue)) {
                  onChange(numValue);
                }
              }}
              onBlur={onBlur}
              filter={filterDigitsInput}
              normalize={normalizeDigitsInput}
              placeholder="Введіть кількість коробок"
              placeholderTextColor={placeholder}
              accessibilityLabel="Кількість коробок"
              editable={!isSubmitting}
              error={!!errors.boxes}
            />
          )}
        />
        {errors.boxes && (
          <ThemedText type="caption" className="text-error-600">
            {errors.boxes.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="label">Склад *</ThemedText>
        <Controller
          control={control}
          name="sklad"
          render={({ field: { onChange, value } }) => (
            <ThemedBox className="gap-2">
              {Object.entries(sklads).map(([key, label]) => {
                const isSelected = value === key;
                return (
                  <ThemedPressable
                    key={key}
                    onPress={() => !isSubmitting && onChange(key)}
                    className={`flex-row items-center justify-between rounded-2xl border p-3 ${
                      isSelected
                        ? "border-info-500 bg-info-50/25"
                        : "border-outline-50 bg-background-0"
                    }`}
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.5 : 1 }}
                  >
                    <ThemedText
                      type="body"
                      className={
                        isSelected ? "text-info-700" : "text-typography-900"
                      }
                    >
                      {label}
                    </ThemedText>
                    <ThemedIcon
                      family="MaterialIcons"
                      name={
                        isSelected
                          ? "radio-button-checked"
                          : "radio-button-unchecked"
                      }
                      size={20}
                      color={
                        isSelected ? SemanticColors.info[theme] : iconColor
                      }
                    />
                  </ThemedPressable>
                );
              })}
            </ThemedBox>
          )}
        />
        {errors.sklad && (
          <ThemedText type="caption" className="text-error-600">
            {errors.sklad.message}
          </ThemedText>
        )}
      </ThemedBox>

      {existingPos && (
        <ThemedView className="rounded-2xl border border-info-500 bg-info-50 p-3">
          <ThemedText type="caption" className="text-info-700">
            Такий артикул вже є на палеті. При повній відповідності кількість
            буде об&apos;єднана
          </ThemedText>
        </ThemedView>
      )}

      {errors.root && (
        <ThemedView className="rounded-2xl border border-error-500 bg-error-50 p-3">
          <ThemedText type="caption" className="text-error-700">
            {errors.root.message}
          </ThemedText>
        </ThemedView>
      )}

      {!hideActions && (
        <ThemedHStack className="w-full gap-2">
          {onCancel && (
            <ThemedButton
              onPress={onCancel}
              disabled={isSubmitting}
              variant="outline"
              className="flex-1"
            >
              <ThemedText type="button">Скасувати</ThemedText>
            </ThemedButton>
          )}
          <ThemedButton
            key={`submit-${isSubmitting || !canSubmit}`}
            onPress={() => {
              void handleSubmit(onSubmit)();
            }}
            disabled={isSubmitting || !canSubmit}
            variant="create"
            className="flex-1"
          >
            {isSubmitting ? (
              <ActivityIndicator color={SemanticColors.white} />
            ) : (
              <ThemedText type="button" lightColor={SemanticColors.white}>
                Створити
              </ThemedText>
            )}
          </ThemedButton>
        </ThemedHStack>
      )}
    </ThemedBox>
  );
}
