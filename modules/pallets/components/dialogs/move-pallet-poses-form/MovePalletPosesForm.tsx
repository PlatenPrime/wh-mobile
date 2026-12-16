import {
  ThemedBox,
  ThemedButton,
  ThemedFlatList,
  ThemedHStack,
  ThemedIcon,
  ThemedInput,
  ThemedInputField,
  ThemedPressable,
  ThemedSpinner,
  ThemedText,
  ThemedVStack,
  ThemedView,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { SEARCH_DEBOUNCE_MS, useFlushableDebounce } from "@/hooks/useDebounce";
import { useIconColor } from "@/hooks/use-icon-color";
import { useEmptyPalletsQuery } from "@/modules/pallets/api/hooks/queries/useEmptyPalletsQuery";
import type { IPallet } from "@/modules/pallets/api/types";
import { useRecentMovePalletTargets } from "@/modules/pallets/hooks/use-recent-move-pallet-targets";
import { useTheme } from "@/providers/theme-provider";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Keyboard } from "react-native";

interface MovePalletPosesFormProps {
  fromPallet: IPallet;
  onSuccess: (toPalletId: string) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  hideActions?: boolean;
  onSubmitReady?: (submitFn: () => void, isDisabled: boolean) => void;
}

export function MovePalletPosesForm({
  fromPallet,
  onSuccess,
  onCancel,
  isSubmitting = false,
  hideActions = false,
  onSubmitReady,
}: MovePalletPosesFormProps) {
  const [search, setSearch] = useState("");
  const { debounced: debouncedSearch, flush: flushSearch } =
    useFlushableDebounce(search, SEARCH_DEBOUNCE_MS);
  const [selectedPalletId, setSelectedPalletId] = useState<string>("");
  const iconColor = useIconColor();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const { recents, pushRecent } = useRecentMovePalletTargets();

  const palletsQuery = useEmptyPalletsQuery();
  const pallets = palletsQuery.data;
  const isLoading = palletsQuery.isLoading;

  const recentTargets = useMemo(
    () => recents.filter((item) => item.id !== fromPallet._id).slice(0, 5),
    [recents, fromPallet._id],
  );

  const filteredPallets = useMemo(() => {
    if (!pallets) return [] as IPallet[];
    const normalized = debouncedSearch.trim().toLowerCase();
    return pallets
      .filter((p) => p._id !== fromPallet._id)
      .filter((p) =>
        normalized ? p.title.toLowerCase().includes(normalized) : true,
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [pallets, fromPallet._id, debouncedSearch]);

  const handleSubmit = useCallback(() => {
    if (!selectedPalletId) {
      return;
    }
    const selected = pallets?.find((p) => p._id === selectedPalletId);
    if (!selected) {
      return;
    }
    const isEmpty = Array.isArray(selected.poses)
      ? selected.poses.length === 0
      : true;
    if (!isEmpty) {
      return;
    }
    void pushRecent({ id: selected._id, title: selected.title });
    onSuccess(selected._id);
  }, [selectedPalletId, pallets, onSuccess, pushRecent]);

  const isSubmitDisabled = !selectedPalletId || isSubmitting;

  useEffect(() => {
    if (onSubmitReady) {
      onSubmitReady(handleSubmit, isSubmitDisabled);
    }
  }, [onSubmitReady, handleSubmit, isSubmitDisabled, selectedPalletId]);

  return (
    <ThemedVStack className="gap-4">
      <ThemedVStack className="gap-2">
        <ThemedText type="default" className="text-sm">
          Цільова паллета
        </ThemedText>

        {recentTargets.length > 0 ? (
          <ThemedVStack className="gap-1.5">
            <ThemedText type="default" className="text-xs opacity-70">
              Останні цілі
            </ThemedText>
            <ThemedHStack className="flex-wrap gap-2">
              {recentTargets.map((target) => {
                const isSelected = selectedPalletId === target.id;
                return (
                  <ThemedPressable
                    key={target.id}
                    onPress={() => setSelectedPalletId(target.id)}
                    disabled={isSubmitting}
                    className={`rounded-md border px-3 py-1.5 ${
                      isSelected
                        ? "border-info-500 bg-info-50/25"
                        : "border-outline-50 bg-background-50"
                    }`}
                  >
                    <ThemedText
                      type="default"
                      className={`text-sm ${
                        isSelected ? "text-info-700" : "text-typography-900"
                      }`}
                    >
                      {target.title}
                    </ThemedText>
                  </ThemedPressable>
                );
              })}
            </ThemedHStack>
          </ThemedVStack>
        ) : null}

        <ThemedInput className="rounded-lg border border-outline-50 bg-background-50">
          <ThemedInputField
            value={search}
            onChangeText={setSearch}
            placeholder="Пошук паллети за назвою"
            placeholderTextColor={placeholder}
            className="text-typography-900"
            returnKeyType="search"
            onSubmitEditing={() => {
              flushSearch();
              Keyboard.dismiss();
            }}
          />
        </ThemedInput>
      </ThemedVStack>

      <ThemedBox className="max-h-64 overflow-hidden rounded-lg border border-outline-50">
        {isLoading ? (
          <ThemedBox className="items-center p-4">
            <ThemedSpinner size="small" color={iconColor} />
          </ThemedBox>
        ) : filteredPallets.length === 0 ? (
          <ThemedBox className="p-4">
            <ThemedText type="default" className="text-center text-sm">
              Нічого не знайдено
            </ThemedText>
          </ThemedBox>
        ) : (
          <ThemedFlatList
            data={filteredPallets}
            keyExtractor={(item) => item._id}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            nestedScrollEnabled={true}
            renderItem={({ item }) => {
              const isEmpty = Array.isArray(item.poses)
                ? item.poses.length === 0
                : true;
              const disabled = !isEmpty;
              const isSelected = selectedPalletId === item._id;

              return (
                <ThemedPressable
                  onPress={() => {
                    if (!disabled) {
                      setSelectedPalletId(item._id);
                    }
                  }}
                  className={`flex-row items-center justify-between border-b border-outline-50 p-3 ${
                    isSelected ? "bg-background-200" : "bg-background-50"
                  }`}
                  disabled={disabled || isSubmitting}
                  style={{ opacity: disabled ? 0.5 : 1 }}
                >
                  <ThemedHStack className="flex-1 items-center gap-3">
                    <ThemedIcon
                      family="MaterialIcons"
                      name={
                        isSelected
                          ? "radio-button-checked"
                          : "radio-button-unchecked"
                      }
                      size={20}
                      color={disabled ? SemanticColors.disabled : iconColor}
                    />
                    <ThemedBox className="flex-1">
                      <ThemedText type="default" className="text-sm">
                        {item.title}
                      </ThemedText>
                      <ThemedText type="default" className="text-xs opacity-70">
                        Ряд: {item.rowData?.title}
                      </ThemedText>
                    </ThemedBox>
                  </ThemedHStack>
                  <ThemedBox>
                    {isEmpty ? (
                      <ThemedView className="rounded bg-success-500 px-2 py-1">
                        <ThemedText
                          type="default"
                          className="text-xs text-white"
                        >
                          Порожня
                        </ThemedText>
                      </ThemedView>
                    ) : (
                      <ThemedView className="rounded bg-error-500 px-2 py-1">
                        <ThemedText
                          type="default"
                          className="text-xs text-white"
                        >
                          Зайнята
                        </ThemedText>
                      </ThemedView>
                    )}
                  </ThemedBox>
                </ThemedPressable>
              );
            }}
          />
        )}
      </ThemedBox>

      {!hideActions && (
        <ThemedHStack className="gap-3">
          {onCancel && (
            <ThemedButton
              variant="outline"
              onPress={onCancel}
              className="flex-1"
              disabled={isSubmitting}
            >
              <ThemedText className="font-semibold">Скасувати</ThemedText>
            </ThemedButton>
          )}

          <ThemedButton
            onPress={handleSubmit}
            variant="confirm"
            className="flex-1"
            disabled={isSubmitDisabled}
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
      )}
    </ThemedVStack>
  );
}
