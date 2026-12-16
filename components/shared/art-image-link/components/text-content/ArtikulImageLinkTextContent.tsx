import { ThemedHStack, ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import React from "react";
import { View } from "react-native";

interface ArtikulImageLinkTextContentProps {
  artikul: string;
  nameukr: string | undefined;
  zone?: string;
}

export function ArtikulImageLinkTextContent({
  artikul,
  nameukr,
  zone,
}: ArtikulImageLinkTextContentProps) {
  return (
    <View style={{ flex: 1, minWidth: 0 }}>
      <ThemedText type="defaultSemiBold" className="mb-1 text-base">
        {artikul}
      </ThemedText>
      {nameukr && (
        <ThemedText type="default" className="text-sm text-typography-700">
          {nameukr.slice(10)}
        </ThemedText>
      )}
      {zone ? (
        <ThemedHStack className="mt-1 items-center gap-1.5">
          <ThemedIcon
            family="MaterialIcons"
            name="place"
            size={16}
            color={SemanticColors.iconColors.amber}
          />
          <ThemedText
            type="default"
            className="flex-1 text-sm"
            numberOfLines={1}
          >
            {zone}
          </ThemedText>
        </ThemedHStack>
      ) : null}
    </View>
  );
}
