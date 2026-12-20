import { MetaRow } from "@/components/shared/meta-row";
import { SemanticColors } from "@/constants/theme";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { useZonesQuery } from "@/modules/zones/api/hooks/queries/useZonesQuery";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable } from "react-native";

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
  const zones = zonesPage?.data;

  const matchedZone = useMemo(() => {
    if (!zoneTitle || !zones) {
      return undefined;
    }
    return zones.find((zone) => zone.title === zoneTitle);
  }, [zoneTitle, zones]);

  const content = (
    <MetaRow
      label="Зона"
      value={artData.zone ?? ""}
      valueClassName={matchedZone ? "underline" : undefined}
      icon={{
        family: "MaterialIcons",
        name: "place",
        color: iconColor,
      }}
    />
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
