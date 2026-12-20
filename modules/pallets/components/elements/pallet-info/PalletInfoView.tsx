import { MetaRow } from "@/components/shared/meta-row";
import { ThemedHStack } from "@/components/themed";
import { useIconColor } from "@/hooks/use-icon-color";

interface PalletInfoViewProps {
  totalPositions: number;
  totalBoxes: number;
}

export function PalletInfoView({
  totalPositions,
  totalBoxes,
}: PalletInfoViewProps) {
  const iconColor = useIconColor();

  return (
    <ThemedHStack className="items-center justify-center gap-4">
      <MetaRow
        label="Позиції"
        value={totalPositions}
        icon={{
          family: "MaterialIcons",
          name: "description",
          color: iconColor,
        }}
      />
      <MetaRow
        label="Коробки"
        value={totalBoxes}
        icon={{
          family: "Feather",
          name: "box",
          color: iconColor,
        }}
      />
    </ThemedHStack>
  );
}
