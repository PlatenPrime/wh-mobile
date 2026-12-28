import {
  ThemedInput,
  ThemedInputField,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { isCompleteArtikul } from "@/utils/artikul-input";
import { BoxScanArtSummary } from "../box-scan-art-summary/BoxScanArtSummary";
import { BoxScanSessionActions } from "../box-scan-session-actions/BoxScanSessionActions";

interface BoxScanUnknownPanelProps {
  barcode: string;
  artSearch: string;
  artData?: ArtDto;
  isArtLoading: boolean;
  isSearchEmpty: boolean;
  isBusy: boolean;
  placeholder: string;
  onArtSearchChange: (value: string) => void;
  onConfirmArtSearch: () => void;
  onCancelSession: () => void;
}

export function BoxScanUnknownPanel({
  barcode,
  artSearch,
  artData,
  isArtLoading,
  isSearchEmpty,
  isBusy,
  placeholder,
  onArtSearchChange,
  onConfirmArtSearch,
  onCancelSession,
}: BoxScanUnknownPanelProps) {
  const isConfirmDisabled = isBusy || !isCompleteArtikul(artSearch);

  return (
    <ThemedVStack className="gap-3">
      <ThemedText type="bodyStrong">Невідомий штрихкод: {barcode}</ThemedText>
      <ThemedText type="caption">
        Введіть повний артикул, щоб привʼязати цей код до коробки.
      </ThemedText>
      <ThemedInput className="rounded-2xl border border-outline-50 bg-background-0">
        <ThemedInputField
          value={artSearch}
          onChangeText={onArtSearchChange}
          placeholder="1111-1111"
          placeholderTextColor={placeholder}
          autoCapitalize="none"
          autoCorrect={false}
          editable={!isBusy}
        />
      </ThemedInput>
      {isArtLoading ? (
        <ThemedText type="caption">Пошук артикула...</ThemedText>
      ) : null}
      {artData ? <BoxScanArtSummary artData={artData} /> : null}
      {isSearchEmpty ? (
        <ThemedText type="caption" className="text-error-600">
          Артикул не знайдено
        </ThemedText>
      ) : null}
      <BoxScanSessionActions
        isBusy={isBusy}
        confirmDisabled={isConfirmDisabled}
        confirmLabel="Обрати артикул"
        confirmVariant="confirm"
        confirmKey={`confirm-art-${isConfirmDisabled}`}
        onCancel={onCancelSession}
        onConfirm={onConfirmArtSearch}
      />
    </ThemedVStack>
  );
}
