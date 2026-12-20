import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedText as ThemedTextButton,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import type { IPallet } from "@/modules/pallets/api/types";
import { PalletInfo } from "@/modules/pallets/components/elements/pallet-info";
import type { GetPosesByPalletIdParams } from "@/modules/poses/api/services/queries/getPosesByPalletId";
import { PosesByPalletFetcher } from "@/modules/poses/components/fetchers/poses-by-pallet-fetcher/PosesByPalletFetcher";
import { PalletSortControls } from "./components/PalletSortControls";

interface PalletContainerViewProps {
  pallet: IPallet;
  handlePosCreated: () => void;
  sortParams: GetPosesByPalletIdParams;
  onSortParamsChange: (params: GetPosesByPalletIdParams) => void;
  onCreatePosClick: () => void;
}

export function PalletContainerView({
  pallet,
  handlePosCreated,
  sortParams,
  onSortParamsChange,
  onCreatePosClick,
}: PalletContainerViewProps) {
  return (
    <ThemedBox className="flex-1">
      <ThemedBox className="gap-4 p-4">
        <ThemedHStack className="flex-wrap items-center justify-between gap-4">
          <PalletSortControls
            sortParams={sortParams}
            onSortParamsChange={onSortParamsChange}
          />
          <ThemedButton
            onPress={onCreatePosClick}
            className="rounded-2xl"
            variant="create"
          >
            <ThemedTextButton type="button" lightColor={SemanticColors.white}>
              Додати позицію
            </ThemedTextButton>
          </ThemedButton>
          <PalletInfo pallet={pallet} />
        </ThemedHStack>
      </ThemedBox>

      <PosesByPalletFetcher palletId={pallet._id} sortParams={sortParams} />
    </ThemedBox>
  );
}
