import { MetaRow } from "@/components/shared/meta-row";
import type { BtradeArtInfoDto } from "@/modules/arts/api/types/dto";
import { SemanticColors } from "@/constants/theme";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { View } from "react-native";

interface BtradeArtDataContainerViewProps {
  data: BtradeArtInfoDto;
}

export function BtradeArtDataContainerView({
  data,
}: BtradeArtDataContainerViewProps) {
  return (
    <View className="gap-2">
      <MetaRow
        label="Залишок"
        value={formatDisplayNumber(data.quantity)}
        icon={{
          family: "MaterialIcons",
          name: "warehouse",
          color: SemanticColors.icon.warehouse,
        }}
      />
      <MetaRow
        label="Ціна"
        value={`${formatDisplayNumber(data.price, { decimals: true })} грн`}
        icon={{
          family: "MaterialIcons",
          name: "attach-money",
          color: SemanticColors.icon.money,
        }}
      />
    </View>
  );
}
