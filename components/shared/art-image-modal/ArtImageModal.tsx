import { SharikImage } from "@/components/shared/sharik-image";
import {
  ThemedIcon,
  ThemedModal,
  ThemedModalBackdrop,
  ThemedPressable,
  ThemedView,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { TouchableWithoutFeedback, View } from "react-native";

interface ArtImageModalProps {
  artikul: string;
  visible: boolean;
  onClose: () => void;
}

/**
 * Модальне вікно з повнорозмірним зображенням артикула.
 * Відкривається при натисканні на прев'ю в картці.
 */
export function ArtImageModal({
  artikul,
  visible,
  onClose,
}: ArtImageModalProps) {
  return (
    <ThemedModal isOpen={visible} onClose={onClose} className="p-4">
      <ThemedModalBackdrop
        onPress={onClose}
        lightColor={SemanticColors.shadow.backdropDark}
        darkColor={SemanticColors.shadow.backdropDark}
      />
      <TouchableWithoutFeedback>
        <ThemedView className="relative w-full max-w-md bg-transparent p-0">
          <ThemedPressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Закрити"
            className="absolute right-2 top-2 z-10 rounded-full p-2"
            style={{ backgroundColor: SemanticColors.shadow.backdrop }}
          >
            <ThemedIcon
              family="MaterialIcons"
              name="close"
              size={24}
              lightColor={SemanticColors.white}
              darkColor={SemanticColors.white}
            />
          </ThemedPressable>

          <View className="w-full overflow-hidden rounded-xl">
            <SharikImage
              artikul={artikul}
              size="big"
              style={{ width: "100%", aspectRatio: 1 }}
              contentFit="contain"
            />
          </View>
        </ThemedView>
      </TouchableWithoutFeedback>
    </ThemedModal>
  );
}
