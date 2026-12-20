import { MetaRow } from "@/components/shared/meta-row";
import { useIconColor } from "@/hooks/use-icon-color";
import type { DeficitItem } from "@/modules/defs/api/types/dto";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { View } from "react-native";

interface DefCardQuantsProps {
  defItem: DeficitItem;
}

export function DefCardQuants({ defItem }: DefCardQuantsProps) {
  const iconColor = useIconColor();
  const isCritical = defItem.status === "critical";
  const isQuantZero = defItem.quant === 0;

  return (
    <View className="gap-1 px-2 pb-2">
      <View
        className="border-b border-outline-50 pb-1"
        accessibilityLabel={`Сайт: ${formatDisplayNumber(defItem.sharikQuant)}`}
      >
        <MetaRow
          label="Сайт"
          value={formatDisplayNumber(defItem.sharikQuant)}
          icon={{
            family: "MaterialIcons",
            name: "language",
            color: iconColor,
          }}
        />
      </View>
      <View
        className="border-b border-outline-50 pb-1"
        accessibilityLabel={`Запаси: ${formatDisplayNumber(defItem.quant)}`}
      >
        <MetaRow
          label="Запаси"
          value={formatDisplayNumber(defItem.quant)}
          valueClassName={isQuantZero ? "text-error-600" : undefined}
          icon={{
            family: "MaterialIcons",
            name: "warehouse",
            color: iconColor,
          }}
        />
      </View>
      <View
        className="border-b border-outline-50 pb-1"
        accessibilityLabel={`Вітрина: ${formatDisplayNumber(defItem.difQuant)}`}
      >
        <MetaRow
          label="Вітрина"
          value={formatDisplayNumber(defItem.difQuant)}
          valueClassName={isCritical ? "text-error-600" : "text-warning-600"}
          icon={{
            family: "MaterialIcons",
            name: "storefront",
            color: iconColor,
          }}
        />
      </View>
    </View>
  );
}
