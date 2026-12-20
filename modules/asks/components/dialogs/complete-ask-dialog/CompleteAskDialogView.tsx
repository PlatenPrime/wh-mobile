import { FormDialog } from "@/components/shared/dialog/form-dialog";
import {
  ThemedButton,
  ThemedText as ThemedTextButton,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { ActivityIndicator, View } from "react-native";

interface CompleteAskDialogViewProps {
  artikul: string;
  isCompleting: boolean;
  onComplete: () => Promise<void>;
  onCancel: () => void;
  visible: boolean;
}

export function CompleteAskDialogView({
  artikul,
  isCompleting,
  onComplete,
  onCancel,
  visible,
}: CompleteAskDialogViewProps) {
  return (
    <FormDialog
      visible={visible}
      onClose={onCancel}
      title={`Виконати запит "${artikul}"?`}
      footer={
        <View className="w-full flex-row gap-2">
          <ThemedButton
            onPress={onCancel}
            disabled={isCompleting}
            variant="outline"
            className="flex-1"
          >
            <ThemedTextButton type="button">Скасувати</ThemedTextButton>
          </ThemedButton>
          <ThemedButton
            onPress={onComplete}
            disabled={isCompleting}
            variant="confirm"
            className="flex-1"
          >
            {isCompleting ? (
              <ActivityIndicator color={SemanticColors.white} />
            ) : (
              <ThemedTextButton type="button" lightColor={SemanticColors.white}>
                Виконати
              </ThemedTextButton>
            )}
          </ThemedButton>
        </View>
      }
    >
      <ThemedText type="caption">
        Ви впевнені, що хочете виконати запит &quot;{artikul}&quot;? Ця дія
        змінить статус запиту на &quot;виконано&quot;.
      </ThemedText>
    </FormDialog>
  );
}
