import { useRouter } from "expo-router";
import type { IPos } from "@/modules/poses/api/types";
import { PalletLinkView } from "./PalletLinkView";

interface PalletLinkProps {
  pos: IPos;
}

export function PalletLink({ pos }: PalletLinkProps) {
  const router = useRouter();

  const handlePress = () => {
    if (pos.pallet) {
      router.push({
        pathname: "/(tabs)/warehouse/pallets/[palletId]",
        params: { palletId: pos.pallet },
      });
    }
  };

  return <PalletLinkView pos={pos} onPress={handlePress} />;
}
