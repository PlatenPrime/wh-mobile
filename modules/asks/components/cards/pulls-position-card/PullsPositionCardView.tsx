import { ArtImageLink } from "@/components/shared/art-image-link";
import {
  ThemedButton,
  ThemedCard,
  ThemedHStack,
  ThemedIcon,
  ThemedText as ThemedTextButton,
  ThemedVStack,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
import { SemanticColors } from "@/constants/theme";
import type { IPositionForPullsPage } from "@/modules/asks/api/types/dto";
import { AskPosEditDialog } from "@/modules/asks/components/dialogs/ask-pos-edit-dialog/AskPosEditDialog";
import { CompleteAskDialog } from "@/modules/asks/components/dialogs/complete-ask-dialog/CompleteAskDialog";
import type { IPos } from "@/modules/poses/api/types";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { memo } from "react";

interface PullsPositionCardViewProps {
  position: IPositionForPullsPage;
  pos: IPos;
  open: boolean;
  setOpen: (open: boolean) => void;
  completeOpen: boolean;
  setCompleteOpen: (open: boolean) => void;
  onOpen: () => void;
  onOpenComplete: () => void;
  onSuccess: () => void;
  onCompleteSuccess: () => void;
}

export const PullsPositionCardView = memo(function PullsPositionCardView({
  position,
  pos,
  open,
  setOpen,
  completeOpen,
  setCompleteOpen,
  onOpen,
  onOpenComplete,
  onSuccess,
  onCompleteSuccess,
}: PullsPositionCardViewProps) {
  const zoneLabel = position.artZone ?? "—";

  return (
    <>
      <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
        <ThemedVStack className="gap-2">
          <ThemedText
            type="defaultSemiBold"
            className="text-lg"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {position.palletTitle}
          </ThemedText>

          <ArtImageLink
            artikul={position.artikul}
            nameukr={position.nameukr}
            zone={zoneLabel}
            link={`/(tabs)/arts/${position.artikul}`}
          />

          <ThemedHStack className="flex-wrap items-center gap-3">
            <ThemedHStack className="items-center gap-1">
              <ThemedIcon
                family="MaterialIcons"
                name="inventory-2"
                size={16}
                color={SemanticColors.iconColors.blue}
              />
              <ThemedText type="default" className="text-sm">
                {formatDisplayNumber(position.quant)}
              </ThemedText>
            </ThemedHStack>

            {position.plannedQuant !== null ? (
              <ThemedHStack className="items-center gap-1">
                <ThemedIcon
                  family="MaterialIcons"
                  name="arrow-downward"
                  size={16}
                  color={SemanticColors.iconColors.green}
                />
                <ThemedText type="default" className="text-sm">
                  {formatDisplayNumber(position.plannedQuant)}
                </ThemedText>
              </ThemedHStack>
            ) : null}

            {position.askRemainingQuantity !== null ? (
              <ThemedHStack className="items-center gap-1">
                <ThemedIcon
                  family="MaterialIcons"
                  name="radio-button-unchecked"
                  size={14}
                  color={SemanticColors.iconColors.amber}
                />
                <ThemedText type="default" className="text-sm">
                  {formatDisplayNumber(position.askRemainingQuantity)}
                </ThemedText>
              </ThemedHStack>
            ) : null}
          </ThemedHStack>

          <ThemedHStack className="gap-2">
            <ThemedButton
              onPress={onOpenComplete}
              variant="ghost"
              size="sm"
              className="flex-1 border border-success-500/50 bg-success-500/20"
            >
              <ThemedTextButton className="text-sm font-semibold text-success-700 dark:text-success-300">
                Виконати
              </ThemedTextButton>
            </ThemedButton>
            <ThemedButton
              onPress={onOpen}
              variant="ghost"
              size="sm"
              className="flex-1 border border-info-500/50 bg-info-500/20"
            >
              <ThemedTextButton className="text-sm font-semibold text-info-700 dark:text-info-300">
                Зняти
              </ThemedTextButton>
            </ThemedButton>
          </ThemedHStack>
        </ThemedVStack>
      </ThemedCard>

      <AskPosEditDialog
        pos={pos}
        askId={position.askId}
        open={open}
        setOpen={setOpen}
        onSuccess={onSuccess}
        initialRemovedQuant={position.plannedQuant ?? undefined}
      />

      <CompleteAskDialog
        askId={position.askId}
        artikul={position.askArtikul || position.artikul}
        open={completeOpen}
        onOpenChange={setCompleteOpen}
        onSuccess={onCompleteSuccess}
      />
    </>
  );
});
