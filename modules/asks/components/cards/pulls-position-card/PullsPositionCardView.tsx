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
import type { IPos } from "@/modules/poses/api/types";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { memo } from "react";

interface PullsPositionCardViewProps {
  position: IPositionForPullsPage;
  pos: IPos;
  open: boolean;
  setOpen: (open: boolean) => void;
  onOpen: () => void;
  onSuccess: () => void;
}

export const PullsPositionCardView = memo(function PullsPositionCardView({
  position,
  pos,
  open,
  setOpen,
  onOpen,
  onSuccess,
}: PullsPositionCardViewProps) {
  const zoneLabel = position.artZone ?? "—";

  return (
    <>
      <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
        <ThemedVStack className="gap-2">
          <ThemedHStack className="items-center justify-between gap-2">
            <ThemedText
              type="defaultSemiBold"
              className="flex-1 text-lg"
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {position.palletTitle}
            </ThemedText>
            <ThemedButton onPress={onOpen} variant="outline" size="sm">
              <ThemedTextButton className="text-sm font-semibold">
                Зняти товар
              </ThemedTextButton>
            </ThemedButton>
          </ThemedHStack>

          <ArtImageLink
            artikul={position.artikul}
            nameukr={position.nameukr}
            link={`/(tabs)/arts/${position.artikul}`}
          />

          <ThemedHStack className="items-center gap-1.5">
            <ThemedIcon
              family="MaterialIcons"
              name="place"
              size={14}
              color={SemanticColors.iconColors.amber}
            />
            <ThemedText
              type="default"
              className="flex-1 text-xs"
              numberOfLines={1}
            >
              {zoneLabel}
            </ThemedText>
          </ThemedHStack>

          <ThemedHStack className="flex-wrap items-center gap-3">
            <ThemedHStack className="items-center gap-1">
              <ThemedIcon
                family="MaterialIcons"
                name="inventory-2"
                size={14}
                color={SemanticColors.iconColors.blue}
              />
              <ThemedText type="default" className="text-xs">
                {formatDisplayNumber(position.quant)}
              </ThemedText>
            </ThemedHStack>

            {position.plannedQuant !== null ? (
              <ThemedHStack className="items-center gap-1">
                <ThemedIcon
                  family="MaterialIcons"
                  name="arrow-downward"
                  size={14}
                  color={SemanticColors.iconColors.green}
                />
                <ThemedText type="default" className="text-xs">
                  {formatDisplayNumber(position.plannedQuant)}
                </ThemedText>
              </ThemedHStack>
            ) : null}

            {position.askRemainingQuantity !== null ? (
              <ThemedHStack className="items-center gap-1">
                <ThemedIcon
                  family="MaterialIcons"
                  name="radio-button-unchecked"
                  size={12}
                  color={SemanticColors.iconColors.amber}
                />
                <ThemedText type="default" className="text-xs">
                  {formatDisplayNumber(position.askRemainingQuantity)}
                </ThemedText>
              </ThemedHStack>
            ) : null}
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
    </>
  );
});
