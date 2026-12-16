import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedBox,
  ThemedHStack,
  ThemedIcon,
  ThemedVStack,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { useIconColor } from "@/hooks/use-icon-color";
import type { IPos, WarehouseData } from "@/modules/poses/api/types";
import { groupPosesByRow } from "@/modules/poses/logic/group-poses-by-row";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { useMemo, type ReactNode } from "react";

interface SkladPosesListViewProps {
  skladData: WarehouseData;
  title: string;
  renderPos: (
    pos: IPos,
    additionalProps?: Record<string, unknown>,
  ) => ReactNode;
  additionalProps?: Record<string, unknown>;
}

export function SkladPosesListView({
  skladData,
  title,
  renderPos,
  additionalProps,
}: SkladPosesListViewProps) {
  const iconColor = useIconColor();
  const rowGroups = useMemo(
    () => groupPosesByRow(skladData.poses ?? []),
    [skladData.poses],
  );

  if (!skladData.poses?.length) {
    return (
      <GlassCard className="p-5">
        <ThemedText type="default" className="text-center">
          На складі {title} немає позицій з цим артикулом
        </ThemedText>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-5">
      <ThemedVStack className="gap-2">
        <ThemedHStack className="items-center">
          <ThemedBox className="flex-1">
            <ThemedText type="defaultSemiBold">{title}</ThemedText>
          </ThemedBox>
          <ThemedBox className="flex-1 items-center">
            <ThemedHStack className="items-center gap-1">
              <ThemedIcon
                family="Feather"
                name="box"
                size={14}
                color={iconColor}
              />
              <ThemedText type="default" className="font-semibold">
                {formatDisplayNumber(skladData.boxes || 0)}
              </ThemedText>
            </ThemedHStack>
          </ThemedBox>
          <ThemedBox className="flex-1 items-end">
            <ThemedHStack className="items-center gap-1">
              <ThemedIcon
                family="MaterialIcons"
                name="radio-button-unchecked"
                size={14}
                color={iconColor}
              />
              <ThemedText type="default" className="font-semibold">
                {formatDisplayNumber(skladData.quant || 0)}
              </ThemedText>
            </ThemedHStack>
          </ThemedBox>
        </ThemedHStack>

        <ThemedVStack className="gap-4">
          {rowGroups.map((group) => (
            <ThemedVStack key={group.rowTitle} className="gap-2">
              <ThemedText type="defaultSemiBold" className="text-sm opacity-80">
                {group.rowTitle}
              </ThemedText>
              <ThemedVStack className="gap-4">
                {group.poses.map((pos) => (
                  <ThemedBox key={pos._id}>
                    {renderPos(pos, additionalProps)}
                  </ThemedBox>
                ))}
              </ThemedVStack>
            </ThemedVStack>
          ))}
        </ThemedVStack>
      </ThemedVStack>
    </GlassCard>
  );
}
