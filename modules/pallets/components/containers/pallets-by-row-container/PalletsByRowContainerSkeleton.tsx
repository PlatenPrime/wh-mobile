import { ThemedBox, ThemedHStack } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import { cn } from "@/lib/utils";
import { PalletCardSkeleton } from "@/modules/pallets/components/cards/pallet-card/PalletCardSkeleton";

const SKELETON_ROWS = 8;

export function PalletsByRowContainerSkeleton() {
  return (
    <ThemedBox className={cn("flex-1", LIST_CONTENT_CLASS)}>
      {Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <ThemedHStack key={index} className="gap-2">
          <ThemedBox className={cn(LIST_ITEM_WRAPPER_CLASS, "min-w-0 flex-1")}>
            <PalletCardSkeleton />
          </ThemedBox>
          <ThemedBox className={cn(LIST_ITEM_WRAPPER_CLASS, "min-w-0 flex-1")}>
            <PalletCardSkeleton />
          </ThemedBox>
        </ThemedHStack>
      ))}
    </ThemedBox>
  );
}
