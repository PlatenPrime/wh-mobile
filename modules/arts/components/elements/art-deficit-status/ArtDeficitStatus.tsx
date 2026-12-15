import { ThemedText } from "@/components/themed/themed-text";
import { useBtradeArtDataQuery } from "@/modules/arts/api/hooks/queries/useBtradeArtDataQuery";
import type { DeficitStatus } from "@/modules/defs/logic/get-deficit-status";
import { usePosesByArtikulQuery } from "@/modules/poses/api/hooks/queries/usePosesByArtikulQuery";
import { View } from "react-native";

interface ArtDeficitStatusProps {
  artikul: string;
  limit: number | undefined;
}

const STATUS_LABEL: Record<DeficitStatus, string> = {
  critical: "Критичний",
  limited: "В ліміті",
};

const STATUS_COLOR: Record<DeficitStatus, string> = {
  critical: "#ef4444",
  limited: "#eab308",
};

/**
 * Same limited/critical thresholds as defs:
 * critical — showcase ≤ warehouse; limited — above warehouse but within art.limit.
 * Healthy stock (above both) shows no badge.
 */
export function ArtDeficitStatus({ artikul, limit }: ArtDeficitStatusProps) {
  const btradeQuery = useBtradeArtDataQuery(artikul);
  const posesQuery = usePosesByArtikulQuery(artikul);

  if (!limit) {
    return null;
  }

  const sharikQuant = btradeQuery.data?.quantity;
  const quant = posesQuery.data?.totalQuant;

  if (sharikQuant == null || quant == null) {
    return null;
  }

  let status: DeficitStatus | null = null;
  if (sharikQuant <= quant) {
    status = "critical";
  } else if (sharikQuant <= limit) {
    status = "limited";
  }

  if (!status) {
    return null;
  }

  return (
    <View className="flex-row items-center gap-2">
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: STATUS_COLOR[status],
        }}
      />
      <ThemedText type="default" className="text-sm">
        {STATUS_LABEL[status]}
      </ThemedText>
    </View>
  );
}
