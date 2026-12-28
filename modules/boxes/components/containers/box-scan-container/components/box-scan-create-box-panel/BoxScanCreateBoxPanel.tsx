import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import { ThemedText, ThemedVStack } from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import { BoxScanArtSummary } from "../box-scan-art-summary/BoxScanArtSummary";
import { BoxScanSessionActions } from "../box-scan-session-actions/BoxScanSessionActions";

interface BoxScanCreateBoxPanelProps {
  barcode: string;
  artikul: string;
  artData?: ArtDto;
  createBoxQuantDraft: string;
  isBusy: boolean;
  isMutatingBox: boolean;
  placeholder: string;
  onCreateBoxQuantChange: (value: string) => void;
  onCreateBox: () => void;
  onCancelSession: () => void;
}

export function BoxScanCreateBoxPanel({
  barcode,
  artikul,
  artData,
  createBoxQuantDraft,
  isBusy,
  isMutatingBox,
  placeholder,
  onCreateBoxQuantChange,
  onCreateBox,
  onCancelSession,
}: BoxScanCreateBoxPanelProps) {
  return (
    <ThemedVStack className="gap-3">
      <ThemedText type="bodyStrong">Створити нову коробку</ThemedText>
      <ThemedText type="body">
        Штрихкод {barcode} буде привʼязано до {artikul}.
      </ThemedText>
      {artData ? <BoxScanArtSummary artData={artData} /> : null}
      <ThemedText type="label">Кількість товару в коробці *</ThemedText>
      <NumericDraftField
        value={createBoxQuantDraft}
        onChange={onCreateBoxQuantChange}
        filter={filterDigitsInput}
        normalize={normalizeDigitsInput}
        placeholder="Наприклад, 12"
        placeholderTextColor={placeholder}
        accessibilityLabel="Кількість товару в коробці"
        editable={!isBusy}
      />
      <BoxScanSessionActions
        isBusy={isBusy}
        confirmDisabled={isBusy}
        confirmLabel="Створити коробку"
        confirmVariant="create"
        isConfirmLoading={isMutatingBox}
        onCancel={onCancelSession}
        onConfirm={onCreateBox}
      />
    </ThemedVStack>
  );
}
