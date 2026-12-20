import { MetaRow } from "@/components/shared/meta-row";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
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
      <ThemedText type="cardTitle" className="mb-1">
        {artikul}
      </ThemedText>
      {nameukr && <ThemedText type="body">{nameukr.slice(10)}</ThemedText>}
      {zone ? (
        <MetaRow
          className="mt-1"
          value={zone}
          valueClassName="flex-1"
          icon={{
            family: "MaterialIcons",
            name: "place",
            color: SemanticColors.iconColors.amber,
          }}
        />
      ) : null}
    </View>
  );
}
