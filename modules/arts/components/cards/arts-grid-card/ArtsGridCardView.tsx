import { ArtImageModal } from "@/components/shared/art-image-modal/ArtImageModal";
import { SharikImage } from "@/components/shared/sharik-image";
import { ThemedCard, ThemedPressable } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { ArtBar } from "@/modules/arts/components/elements/art-bar/ArtBar";
import { View } from "react-native";

interface ArtsGridCardViewProps {
  artikul: string;
  nameukr: string;
  bar?: string;
  onPress: () => void;
  isModalVisible: boolean;
  onImagePress: () => void;
  onCloseModal: () => void;
}

export function ArtsGridCardView({
  artikul,
  nameukr,
  bar,
  onPress,
  isModalVisible,
  onImagePress,
  onCloseModal,
}: ArtsGridCardViewProps) {
  return (
    <>
      <ThemedCard
        variant="outlined"
        className={`flex-row items-center ${LIST_CARD_PADDING_CLASS}`}
      >
        <ThemedPressable onPress={onImagePress} accessibilityRole="button">
          <SharikImage
            artikul={artikul}
            size="prev"
            style={{ width: 60, height: 60, borderRadius: 8 }}
          />
        </ThemedPressable>
        <ThemedPressable onPress={onPress} className="ml-3 flex-1">
          <View>
            <ThemedText type="defaultSemiBold" className="mb-1 text-base">
              {artikul}
            </ThemedText>
            <ThemedText
              type="default"
              className="mb-1 text-sm text-typography-700"
              numberOfLines={2}
            >
              {nameukr}
            </ThemedText>
            <ArtBar bar={bar} />
          </View>
        </ThemedPressable>
      </ThemedCard>

      <ArtImageModal
        artikul={artikul}
        visible={isModalVisible}
        onClose={onCloseModal}
      />
    </>
  );
}
