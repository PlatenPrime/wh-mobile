import { ThemedText } from "@/components/themed/themed-text";
import { BtradeArtDataContainerView } from "./BtradeArtDataContainerView";
import type { BtradeArtDataContainerProps } from "../../fetchers/btrade-art-data-fetcher/BtradeArtDataFetcher";

export function BtradeArtDataContainer({ data }: BtradeArtDataContainerProps) {
  if (!data) {
    return (
      <ThemedText type="default" className="text-sm opacity-70">
        Дані тимчасово недоступні
      </ThemedText>
    );
  }

  return <BtradeArtDataContainerView data={data} />;
}
