import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { useZonesQuery } from "@/modules/zones/api/hooks/queries/useZonesQuery";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, View } from "react-native";

interface ArtZoneProps {
  artData: ArtDto;
}

export function ArtZone({ artData }: ArtZoneProps) {
  const router = useRouter();
  const iconColor = SemanticColors.icon.orange;
  const zoneTitle = artData.zone?.trim() ?? "";

  const { data: zonesPage } = useZonesQuery({
    page: 1,
    limit: 20,
    search: zoneTitle,
    enabled: zoneTitle.length > 0,
  });

  const matchedZone = useMemo(() => {
    if (!zoneTitle || !zonesPage?.data) {
      return undefined;
    }
    return zonesPage.data.find((zone) => zone.title === zoneTitle);
  }, [zoneTitle, zonesPage?.data]);

  const content = (
    <View className="flex-row items-center gap-2">
      <ThemedIcon
        family="MaterialIcons"
        name="place"
        size={16}
        color={iconColor}
      />
      <ThemedText
        type="default"
        className={`text-sm ${matchedZone ? "underline" : ""}`}
      >
        {artData.zone}
      </ThemedText>
    </View>
  );

  if (!matchedZone) {
    return content;
  }

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`Відкрити зону ${matchedZone.title}`}
      onPress={() => {
        router.push({
          pathname: "/(tabs)/warehouse/zones/[id]",
          params: { id: matchedZone._id },
        });
      }}
    >
      {content}
    </Pressable>
  );
}
