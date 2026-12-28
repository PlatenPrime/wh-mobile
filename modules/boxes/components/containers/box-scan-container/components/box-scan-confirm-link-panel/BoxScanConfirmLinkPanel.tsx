import { ThemedText, ThemedVStack } from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { BoxScanArtSummary } from "../box-scan-art-summary/BoxScanArtSummary";
import { BoxScanSessionActions } from "../box-scan-session-actions/BoxScanSessionActions";

interface BoxScanConfirmLinkPanelProps {
  barcode: string;
  artikul: string;
  artData?: ArtDto;
  isBusy: boolean;
  isMutatingBox: boolean;
  onConfirmLink: () => void;
  onCancelSession: () => void;
}

export function BoxScanConfirmLinkPanel({
  barcode,
  artikul,
  artData,
  isBusy,
  isMutatingBox,
  onConfirmLink,
  onCancelSession,
}: BoxScanConfirmLinkPanelProps) {
  return (
    <ThemedVStack className="gap-3">
      <ThemedText type="bodyStrong">
        Додати штрихкод до коробки артикула
      </ThemedText>
      <ThemedText type="body">
        {barcode} → {artikul}
      </ThemedText>
      {artData ? <BoxScanArtSummary artData={artData} /> : null}
      <BoxScanSessionActions
        isBusy={isBusy}
        confirmDisabled={isBusy}
        confirmLabel="Додати штрихкод"
        confirmVariant="confirm"
        isConfirmLoading={isMutatingBox}
        onCancel={onCancelSession}
        onConfirm={onConfirmLink}
      />
    </ThemedVStack>
  );
}
