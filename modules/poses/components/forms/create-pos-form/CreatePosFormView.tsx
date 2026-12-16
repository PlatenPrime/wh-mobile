import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedInput,
  ThemedInputField,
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
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import type { UseFormReturn } from "react-hook-form";
import { Controller } from "react-hook-form";
import { ActivityIndicator } from "react-native";
import type { CreatePosFormData } from "./schema";

interface CreatePosFormViewProps {
  form: UseFormReturn<CreatePosFormData>;
  artikul: string;
  onArtikulChange: (value: string) => void;
  onQuantChange: (value: string) => void;
  onBoxesChange: (value: string) => void;
  isSubmitting: boolean;
  isArtLoading: boolean;
  artData?: ArtDto;
  existingPos?: IPos;
  searchCandidates?: ArtDto[];
  isSearchEmpty?: boolean;
  onSelectCandidate?: (art: ArtDto) => void;
  onSubmit: (data: CreatePosFormData) => void;
  onCancel?: () => void;
  hideActions?: boolean;
}

export function CreatePosFormView({
  form,
  artikul,
  onArtikulChange,
  onQuantChange,
  onBoxesChange,
  isSubmitting,
  isArtLoading,
  artData,
  existingPos,
  searchCandidates,
  isSearchEmpty = false,
  onSelectCandidate,
  onSubmit,
  onCancel,
  hideActions = false,
}: CreatePosFormViewProps) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;

  const iconColor = useIconColor();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const watchedValues = watch();

  // Same rule as createPosFormSchema.artikul refine — keep button in sync with submit.
  const artikulResolved = isCompleteArtikul(artikul);
  const quantValid =
    typeof watchedValues.quant === "number" && watchedValues.quant > 0;
  const boxesValid =
    typeof watchedValues.boxes === "number" && watchedValues.boxes > 0;
  const skladValid = watchedValues.sklad && watchedValues.sklad.length > 0;

  const canSubmit =
    artikulResolved && quantValid && boxesValid && Boolean(skladValid);

  const renderArtInfo = () => {
    return (
      <ThemedBox
        className="rounded-lg border border-outline-50 bg-background-50 p-3"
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
                <ThemedText type="defaultSemiBold" className="text-sm">
                  {artData.artikul}
                </ThemedText>
                <ThemedText
                  type="default"
                  className="text-xs opacity-70"
                  numberOfLines={2}
                >
                  {artData.nameukr ?? artData.artikul}
                </ThemedText>
              </ThemedBox>
            </ThemedHStack>
            <ArtZone artData={artData} />
            <ArtBar bar={artData.bar} />
          </ThemedVStack>
        ) : (
          <ThemedBox className="flex-1 items-center justify-center">
            <ThemedText
              type="default"
              className="text-center text-sm opacity-70"
            >
              Введіть артикул або штрихкод для перегляду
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
        <ThemedText type="defaultSemiBold" className="text-sm">
          Артикул / штрихкод *
        </ThemedText>
        <Controller
          control={control}
          name="artikul"
          render={({ field: { onChange, onBlur, value } }) => (
            <ThemedInput
              className={`rounded-lg border bg-background-0 ${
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
                placeholder="1111-1111 або штрихкод"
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
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.artikul.message}
          </ThemedText>
        )}
        {isArtLoading && (
          <ThemedText type="default" className="text-xs opacity-70">
            Пошук артикула...
          </ThemedText>
        )}
        {isSearchEmpty && (
          <ThemedText type="default" className="text-xs text-error-600">
            Нічого не знайдено за цим кодом
          </ThemedText>
        )}
        {searchCandidates &&
        searchCandidates.length > 0 &&
        onSelectCandidate ? (
          <ThemedVStack className="gap-1 rounded-lg border border-outline-50 p-2">
            <ThemedText type="default" className="mb-1 text-xs opacity-70">
              Оберіть артикул
            </ThemedText>
            {searchCandidates.map((art) => (
              <ThemedPressable
                key={art._id ?? art.artikul}
                onPress={() => onSelectCandidate(art)}
                className="rounded-md bg-background-50 px-3 py-2"
              >
                <ThemedText type="defaultSemiBold" className="text-sm">
                  {art.artikul}
                </ThemedText>
                <ThemedText
                  type="default"
                  className="text-xs opacity-70"
                  numberOfLines={1}
                >
                  {art.nameukr ?? art.bar ?? ""}
                </ThemedText>
              </ThemedPressable>
            ))}
          </ThemedVStack>
        ) : null}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Кількість товару *
        </ThemedText>
        <Controller
          control={control}
          name="quant"
          render={({ field: { onChange, onBlur, value } }) => (
            <NumericDraftField
              value={value === 0 ? "" : value.toString()}
              onChange={(next) => {
                onQuantChange(next);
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
              placeholder="Введіть кількість"
              placeholderTextColor={placeholder}
              accessibilityLabel="Кількість товару"
              editable={!isSubmitting}
              error={!!errors.quant}
            />
          )}
        />
        {errors.quant && (
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.quant.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Кількість коробок *
        </ThemedText>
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
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.boxes.message}
          </ThemedText>
        )}
      </ThemedBox>

      <ThemedBox className="gap-2">
        <ThemedText type="defaultSemiBold" className="text-sm">
          Склад *
        </ThemedText>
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
                    className={`flex-row items-center justify-between rounded-lg border p-3 ${
                      isSelected
                        ? "border-info-500 bg-info-50/25"
                        : "border-outline-50 bg-background-0"
                    }`}
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.5 : 1 }}
                  >
                    <ThemedText
                      type="default"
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
                      color={isSelected ? SemanticColors.info : iconColor}
                    />
                  </ThemedPressable>
                );
              })}
            </ThemedBox>
          )}
        />
        {errors.sklad && (
          <ThemedText type="default" className="text-xs text-error-600">
            {errors.sklad.message}
          </ThemedText>
        )}
      </ThemedBox>

      {existingPos && (
        <ThemedView className="rounded-lg border border-info-500 bg-info-50 p-3">
          <ThemedText type="default" className="text-xs text-info-700">
            Такий артикул вже є на палеті. При повній відповідності кількість
            буде об&apos;єднана
          </ThemedText>
        </ThemedView>
      )}

      {errors.root && (
        <ThemedView className="rounded-lg border border-error-500 bg-error-50 p-3">
          <ThemedText type="default" className="text-xs text-error-700">
            {errors.root.message}
          </ThemedText>
        </ThemedView>
      )}

      {!hideActions && (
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
            disabled={isSubmitting || !canSubmit}
            variant="create"
            className="flex-1"
          >
            {isSubmitting ? (
              <ActivityIndicator color={SemanticColors.white} />
            ) : (
              <ThemedText className="font-semibold text-white">
                Створити
              </ThemedText>
            )}
          </ThemedButton>
        </ThemedHStack>
      )}
    </ThemedBox>
  );
}
