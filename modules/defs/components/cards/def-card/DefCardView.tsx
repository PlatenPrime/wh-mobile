import { ArtImageLink } from "@/components/shared/art-image-link";
import { ThemedCard } from "@/components/themed";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import type { DeficitItem } from "@/modules/defs/api/types/dto";
import { DefAskButton } from "@/modules/defs/components/elements/def-ask-button/DefAskButton";
import { DefCardAskBid } from "./components/DefCardAskBid";
import { DefCardIndicator } from "./components/DefCardIndicator";
import { DefCardQuants } from "./components/DefCardQuants";
import { memo } from "react";
import { View } from "react-native";

interface DefCardViewProps {
  artikul: string;
  defItem: DeficitItem;
}

function areDefCardViewPropsEqual(
  prev: DefCardViewProps,
  next: DefCardViewProps,
): boolean {
  if (prev.artikul !== next.artikul) {
    return false;
  }

  const a = prev.defItem;
  const b = next.defItem;

  return (
    a.nameukr === b.nameukr &&
    a.quant === b.quant &&
    a.sharikQuant === b.sharikQuant &&
    a.difQuant === b.difQuant &&
    a.defLimit === b.defLimit &&
    a.status === b.status &&
    a.existingAsk?._id === b.existingAsk?._id &&
    a.existingAsk?.status === b.existingAsk?.status
  );
}

export const DefCardView = memo(function DefCardView({
  artikul,
  defItem,
}: DefCardViewProps) {
  return (
    <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
      <View className="gap-2">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <ArtImageLink
              artikul={artikul}
              nameukr={defItem.nameukr}
              link={`/(tabs)/arts/${artikul}`}
            />
          </View>
          <View style={{ alignSelf: "flex-start" }}>
            <DefCardIndicator defItem={defItem} />
          </View>
        </View>

        <View className="flex-row items-start gap-3">
          <View className="min-w-0 flex-1">
            <DefCardQuants defItem={defItem} />
          </View>
          <View className="min-w-0 flex-1">
            {defItem.existingAsk ? (
              <DefCardAskBid ask={defItem.existingAsk} />
            ) : (
              <DefAskButton artikul={artikul} />
            )}
          </View>
        </View>
      </View>
    </ThemedCard>
  );
}, areDefCardViewPropsEqual);
