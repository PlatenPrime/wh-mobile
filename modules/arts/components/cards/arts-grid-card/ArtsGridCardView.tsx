import { ArtImageModal } from "@/components/shared/art-image-modal/ArtImageModal";
import { SharikImage } from "@/components/shared/sharik-image";
import { ThemedCard, ThemedPressable } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { ArtBar } from "@/modules/arts/components/elements/art-bar/ArtBar";
import { memo } from "react";
import { View } from "react-native";

interface ArtsGridCardViewProps {
  artikul: string;
  nameukr: string;
  bar?: string;
  onPress: () => void;
  onPressIn?: () => void;
  isModalVisible: boolean;
  onImagePress: () => void;
  onCloseModal: () => void;
}

export const ArtsGridCardView = memo(function ArtsGridCardView({
  artikul,
  nameukr,
  bar,
  onPress,
  onPressIn,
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
        <ThemedPressable
          onPress={onPress}
          onPressIn={onPressIn}
          className="ml-3 flex-1"
        >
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
});
