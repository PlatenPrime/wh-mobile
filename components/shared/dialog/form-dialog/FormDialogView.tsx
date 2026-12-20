import {
  ThemedIcon,
  ThemedModal,
  ThemedModalBackdrop,
  ThemedModalBody,
  ThemedModalContent,
  ThemedModalFooter,
  ThemedModalHeader,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { Dimensions, Platform, TouchableOpacity, View } from "react-native";

interface FormDialogViewProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

export function FormDialogView({
  visible,
  onClose,
  title,
  children,
  footer,
  bgColor,
  textColor,
  borderColor,
}: FormDialogViewProps) {
  return (
    <ThemedModal
      isOpen={visible}
      onClose={onClose}
      className="items-center justify-center"
    >
      <ThemedModalBackdrop
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: SemanticColors.shadow.backdrop }}
      />
      <ThemedModalContent
        className="mx-4 w-full max-w-md gap-4 rounded-2xl border p-6 shadow-glow"
        style={{
          backgroundColor: bgColor,
          borderColor: borderColor,
          maxHeight: "90%",
          minWidth: 280,
          ...Platform.select({
            ios: {
              shadowColor: SemanticColors.shadow.color,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            },
            android: {
              elevation: 8,
            },
          }),
        }}
      >
        <ThemedModalHeader className="shrink-0 flex-col gap-2">
          <View className="w-full flex-row items-center">
            <View className="h-10 w-10" />
            <ThemedText
              type="sectionTitle"
              className="min-w-0 flex-1 px-1 text-center"
              numberOfLines={2}
            >
              {title}
            </ThemedText>
            <TouchableOpacity
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Закрити"
              className="h-10 w-10 items-center justify-center"
              activeOpacity={0.7}
            >
              <ThemedIcon
                family="MaterialIcons"
                name="close"
                size={24}
                lightColor={textColor}
                darkColor={textColor}
              />
            </TouchableOpacity>
          </View>
        </ThemedModalHeader>
        <ThemedModalBody
          className="min-h-0 flex-none"
          scrollable
          style={{
            maxHeight: Dimensions.get("window").height * 0.7,
          }}
        >
          {children}
        </ThemedModalBody>
        {footer && <ThemedModalFooter>{footer}</ThemedModalFooter>}
      </ThemedModalContent>
    </ThemedModal>
  );
}
