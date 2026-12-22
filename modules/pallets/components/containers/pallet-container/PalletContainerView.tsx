import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedText as ThemedTextButton,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import type { IPallet } from "@/modules/pallets/api/types";
import { PalletInfo } from "@/modules/pallets/components/elements/pallet-info";
import type { GetPosesByPalletIdParams } from "@/modules/poses/api/services/queries/getPosesByPalletId";
import { PosesByPalletFetcher } from "@/modules/poses/components/fetchers/poses-by-pallet-fetcher/PosesByPalletFetcher";
import { Pressable } from "react-native";
import { PalletSortControls } from "./components/PalletSortControls";

interface PalletContainerViewProps {
  pallet: IPallet;
  handlePosCreated: () => void;
  sortParams: GetPosesByPalletIdParams;
  onSortParamsChange: (params: GetPosesByPalletIdParams) => void;
  onCreatePosClick: () => void;
  onScanBoxesClick: () => void;
}

export function PalletContainerView({
  pallet,
  handlePosCreated,
  sortParams,
  onSortParamsChange,
  onCreatePosClick,
  onScanBoxesClick,
}: PalletContainerViewProps) {
  const iconColor = useIconColor();

  return (
    <ThemedBox className="flex-1">
      <ThemedBox className="gap-4 p-4">
        <ThemedHStack>
          <ThemedHStack className="w-full items-center justify-between gap-2">
            <ThemedButton
              onPress={onCreatePosClick}
              className="flex-1 rounded-2xl"
              variant="create"
            >
              <ThemedTextButton type="button" lightColor={SemanticColors.white}>
                Додати позицію
              </ThemedTextButton>
            </ThemedButton>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Сканувати коробку"
              onPress={onScanBoxesClick}
              className="h-12 w-12 flex-1 items-center justify-center rounded-2xl border border-outline-100/80 bg-background-0/85"
            >
              <ThemedIcon
                family="MaterialIcons"
                name="photo-camera"
                size={22}
                color={iconColor}
              />
            </Pressable>
          </ThemedHStack>
        </ThemedHStack>
        <ThemedHStack className="items-center justify-between gap-4">
          <PalletSortControls
            sortParams={sortParams}
            onSortParamsChange={onSortParamsChange}
          />
          <PalletInfo pallet={pallet} />
        </ThemedHStack>
      </ThemedBox>

      <PosesByPalletFetcher palletId={pallet._id} sortParams={sortParams} />
    </ThemedBox>
  );
}
