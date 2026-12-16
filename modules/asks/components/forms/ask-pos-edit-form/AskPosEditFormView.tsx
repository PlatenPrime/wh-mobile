import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedPressable,
  ThemedText,
  ThemedVStack,
  ThemedView,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import type { IPos } from "@/modules/poses/api/types";
import { useTheme } from "@/providers/theme-provider";
import { filterQuantInput, normalizeQuantInput } from "@/utils/quant-input";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import { ActivityIndicator, Platform } from "react-native";
import type { AskPosEditFormData } from "./schema";

interface AskPosEditFormViewProps {
  form: UseFormReturn<AskPosEditFormData>;
  pos: IPos;
  remainingQuant: number;
  remainingBoxes: number;
  onRemovedQuantChange: (value: string) => void;
  onRemovedBoxesChange: (value: string) => void;
  isSubmitting: boolean;
  onSubmit: (data: AskPosEditFormData) => void;
  onCancel?: () => void;
}

function parseStepValue(value: string): number {
  if (value === "" || value === "-") {
    return 0;
  }
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

async function hapticStep() {
  if (Platform.OS === "web") {
    return;
  }
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // Ignore haptic failures on unsupported devices.
  }
}

interface QuantStepperProps {
  value: string;
  onChange: (next: string) => void;
  allowNegative: boolean;
  disabled: boolean;
  error?: boolean;
  placeholder: string;
  placeholderTextColor: string;
  accessibilityLabel: string;
}

function QuantStepper({
  value,
  onChange,
  allowNegative,
  disabled,
  error,
  placeholder,
  placeholderTextColor,
  accessibilityLabel,
}: QuantStepperProps) {
  const step = async (delta: number) => {
    if (disabled) {
      return;
    }
    const current = parseStepValue(value);
    let next = current + delta;
    if (!allowNegative && next < 0) {
      next = 0;
    }
    onChange(String(next));
    await hapticStep();
  };

  return (
    <ThemedHStack className="items-center gap-2">
      <ThemedPressable
        onPress={() => void step(-1)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Зменшити"
        className="h-14 w-14 items-center justify-center rounded-lg border border-outline-50 bg-background-50"
        style={{ opacity: disabled ? 0.5 : 1 }}
      >
        <ThemedIcon family="MaterialIcons" name="remove" size={28} />
      </ThemedPressable>

      <ThemedBox className="min-w-0 flex-1">
        <NumericDraftField
          value={value === "0" ? "" : value || ""}
          onChange={onChange}
          filter={filterQuantInput}
          normalize={normalizeQuantInput}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          accessibilityLabel={accessibilityLabel}
          editable={!disabled}
          error={error}
        />
      </ThemedBox>

      <ThemedPressable
        onPress={() => void step(1)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Збільшити"
        className="h-14 w-14 items-center justify-center rounded-lg border border-outline-50 bg-background-50"
        style={{ opacity: disabled ? 0.5 : 1 }}
      >
        <ThemedIcon family="MaterialIcons" name="add" size={28} />
      </ThemedPressable>
    </ThemedHStack>
  );
}

export function AskPosEditFormView({
  form,
  pos,
  remainingQuant,
  remainingBoxes,
  onRemovedQuantChange,
  onRemovedBoxesChange,
  isSubmitting,
  onSubmit,
  onCancel,
}: AskPosEditFormViewProps) {
  const {
    handleSubmit,
    formState: { errors },
  } = form;

  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const [allowNegative, setAllowNegative] = useState(false);

  const toggleAllowNegative = () => {
    setAllowNegative((prev) => {
      const next = !prev;
      if (!next) {
        const quant = parseStepValue(form.getValues("removedQuant"));
        const boxes = parseStepValue(form.getValues("removedBoxes"));
        if (quant < 0) {
          onRemovedQuantChange("0");
          form.setValue("removedQuant", "0", { shouldValidate: true });
        }
        if (boxes < 0) {
          onRemovedBoxesChange("0");
          form.setValue("removedBoxes", "0", { shouldValidate: true });
        }
      }
      return next;
    });
  };

  return (
    <ThemedVStack className="gap-4">
      <ThemedView className="rounded-lg border border-outline-100 bg-background-0 p-3">
        <ThemedVStack className="gap-2">
          <ThemedText type="defaultSemiBold" className="text-sm">
            Поточні залишки:
          </ThemedText>
          <ThemedText type="default" className="text-sm">
            Товар: {pos.quant} шт.
          </ThemedText>
          <ThemedText type="default" className="text-sm">
            Коробки: {pos.boxes} шт.
          </ThemedText>
        </ThemedVStack>
      </ThemedView>

      <ThemedPressable
        onPress={toggleAllowNegative}
        disabled={isSubmitting}
        className={`rounded-lg border px-3 py-2 ${
          allowNegative
            ? "border-warning-500 bg-warning-50/30"
            : "border-outline-50 bg-background-50"
        }`}
      >
        <ThemedText type="defaultSemiBold" className="text-sm">
          {allowNegative
            ? "Режим повернення: увімкнено (від’ємні значення)"
            : "Режим повернення товару (від’ємні значення)"}
        </ThemedText>
        <ThemedText type="default" className="text-xs opacity-70">
          {allowNegative
            ? "Мінус може піти нижче нуля — додавання на палету"
            : "Звичайний мінус не опускає кількість нижче 0"}
        </ThemedText>
      </ThemedPressable>

      <ThemedBox className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Знято товару *
        </ThemedText>
        <Controller
          control={form.control}
          name="removedQuant"
          render={({ field: { onChange, value } }) => (
            <QuantStepper
              value={value || ""}
              onChange={(next) => {
                if (!allowNegative) {
                  const parsed = parseStepValue(next);
                  if (parsed < 0) {
                    onChange("0");
                    onRemovedQuantChange("0");
                    return;
                  }
                }
                onChange(next);
                onRemovedQuantChange(next);
              }}
              allowNegative={allowNegative}
              disabled={isSubmitting}
              error={!!errors.removedQuant}
              placeholder="Введіть кількість"
              placeholderTextColor={placeholder}
              accessibilityLabel="Знято товару"
            />
          )}
        />
        {errors.removedQuant && (
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.removedQuant.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Знято коробок
        </ThemedText>
        <Controller
          control={form.control}
          name="removedBoxes"
          render={({ field: { onChange, value } }) => (
            <QuantStepper
              value={value || ""}
              onChange={(next) => {
                if (!allowNegative) {
                  const parsed = parseStepValue(next);
                  if (parsed < 0) {
                    onChange("0");
                    onRemovedBoxesChange("0");
                    return;
                  }
                }
                onChange(next);
                onRemovedBoxesChange(next);
              }}
              allowNegative={allowNegative}
              disabled={isSubmitting}
              error={!!errors.removedBoxes}
              accessibilityLabel="Знято коробок"
              placeholder="Введіть кількість коробок"
              placeholderTextColor={placeholder}
            />
          )}
        />
        {errors.removedBoxes && (
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.removedBoxes.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedView
        className={`rounded-lg border p-3 ${
          remainingQuant < 0 || remainingBoxes < 0
            ? "border-error-500 bg-error-50/25"
            : "border-success-500 bg-success-50/25"
        }`}
      >
        <ThemedVStack className="gap-2">
          <ThemedText
            type="defaultSemiBold"
            className={`text-sm ${
              remainingQuant < 0 || remainingBoxes < 0
                ? "text-error-700"
                : "text-success-700"
            }`}
          >
            {remainingQuant < 0 || remainingBoxes < 0
              ? "Попередження: Недостатньо товару!"
              : "Залишиться після операції:"}
          </ThemedText>
          <ThemedText
            type="default"
            className={`text-sm ${
              remainingQuant < 0 ? "text-error-600" : "text-success-700"
            }`}
          >
            Товар: {remainingQuant} шт.
          </ThemedText>
          <ThemedText
            type="default"
            className={`text-sm ${
              remainingBoxes < 0 ? "text-error-600" : "text-success-700"
            }`}
          >
            Коробки: {remainingBoxes} шт.
          </ThemedText>
          {(remainingQuant < 0 || remainingBoxes < 0) && (
            <ThemedText type="default" className="text-xs text-error-600">
              Увага: Не можна зняти більше, ніж є в наявності!
            </ThemedText>
          )}
        </ThemedVStack>
      </ThemedView>

      {errors.root && (
        <ThemedView className="rounded-lg border border-error-500 bg-error-50 p-3">
          <ThemedText type="default" className="text-xs text-error-700">
            {errors.root.message}
          </ThemedText>
        </ThemedView>
      )}

      <ThemedHStack className="gap-2">
        {onCancel && (
          <ThemedButton
            onPress={onCancel}
            disabled={isSubmitting}
            variant="outline"
            className="flex-1"
          >
            <ThemedText className="font-semibold">Скасувати</ThemedText>
          </ThemedButton>
        )}
        <ThemedButton
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className="flex-1"
        >
          {isSubmitting ? (
            <ActivityIndicator color={SemanticColors.white} />
          ) : (
            <ThemedText className="font-semibold text-white">
              Підтвердити
            </ThemedText>
          )}
        </ThemedButton>
      </ThemedHStack>
    </ThemedVStack>
  );
}
