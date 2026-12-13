import { ThemedBox } from "@/components/themed";
import { SkladListPos } from "@/modules/poses/components/shared/sklad-list-pos/SkladListPos";
import type { IPos } from "@/modules/poses/api/types";

interface PalletLinkViewProps {
  pos: IPos;
  onPress: () => void;
}

export function PalletLinkView({ pos, onPress }: PalletLinkViewProps) {
  return (
    <ThemedBox>
      <SkladListPos pos={pos} onClick={onPress} />
    </ThemedBox>
  );
}
