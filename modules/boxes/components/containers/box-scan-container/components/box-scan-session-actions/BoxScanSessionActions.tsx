import { ThemedButton, ThemedHStack, ThemedText } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { ActivityIndicator } from "react-native";

interface BoxScanSessionActionsProps {
  isBusy: boolean;
  cancelDisabled?: boolean;
  confirmDisabled: boolean;
  confirmLabel: string;
  confirmVariant: "confirm" | "create";
  isConfirmLoading?: boolean;
  confirmKey?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function BoxScanSessionActions({
  isBusy,
  cancelDisabled,
  confirmDisabled,
  confirmLabel,
  confirmVariant,
  isConfirmLoading = false,
  confirmKey,
  onCancel,
  onConfirm,
}: BoxScanSessionActionsProps) {
  return (
    <ThemedHStack className="gap-2">
      <ThemedButton
        onPress={onCancel}
        variant="outline"
        className="flex-1"
        disabled={cancelDisabled ?? isBusy}
      >
        <ThemedText type="button">Скасувати</ThemedText>
      </ThemedButton>
      <ThemedButton
        key={confirmKey}
        onPress={onConfirm}
        variant={confirmVariant}
        className="flex-1"
        disabled={confirmDisabled}
      >
        {isConfirmLoading ? (
          <ActivityIndicator color={SemanticColors.white} />
        ) : (
          <ThemedText type="button" lightColor={SemanticColors.white}>
            {confirmLabel}
          </ThemedText>
        )}
      </ThemedButton>
    </ThemedHStack>
  );
}
