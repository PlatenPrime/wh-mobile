import { ThemedBox, ThemedScrollView } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import type { IPos } from "@/modules/poses/api/types";
import { useTheme } from "@/providers/theme-provider";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BoxScanSession } from "./box-scan-session";
import { BoxScanCameraPane } from "./components/box-scan-camera-pane/BoxScanCameraPane";
import { BoxScanConfirmLinkPanel } from "./components/box-scan-confirm-link-panel/BoxScanConfirmLinkPanel";
import { BoxScanCreateBoxPanel } from "./components/box-scan-create-box-panel/BoxScanCreateBoxPanel";
import { BoxScanReadyPanel } from "./components/box-scan-ready-panel/BoxScanReadyPanel";
import { BoxScanStatusBanner } from "./components/box-scan-status-banner/BoxScanStatusBanner";
import { BoxScanUnknownPanel } from "./components/box-scan-unknown-panel/BoxScanUnknownPanel";

interface BoxScanContainerViewProps {
  palletTitle: string;
  keyboardHeight: number;
  isCameraReady: boolean;
  permissionMessage: string | null;
  isBoxesLoading: boolean;
  isScanningEnabled: boolean;
  scanSessionId: number;
  session: BoxScanSession;
  artSearch: string;
  artData?: ArtDto;
  isArtLoading: boolean;
  isSearchEmpty: boolean;
  selectedQuant: number | null;
  boxesCount: number;
  sklad: string;
  newQuantDraft: string;
  isAddQuantFormOpen: boolean;
  createBoxQuantDraft: string;
  existingPos?: IPos;
  statusMessage: string | null;
  errorMessage: string | null;
  isMutatingBox: boolean;
  isMutatingPos: boolean;
  canCreatePos: boolean;
  onClose: () => void;
  onScan: (raw: string) => void;
  onArtSearchChange: (value: string) => void;
  onConfirmArtSearch: () => void;
  onConfirmLink: () => void;
  onCreateBoxQuantChange: (value: string) => void;
  onCreateBox: () => void;
  onSelectQuant: (quant: number) => void;
  onNewQuantDraftChange: (value: string) => void;
  onToggleAddQuantForm: () => void;
  onAddQuant: () => void;
  onBoxesCountChange: (value: string) => void;
  onSkladChange: (value: string) => void;
  onCreatePos: () => void;
  onCancelSession: () => void;
}

export function BoxScanContainerView({
  palletTitle,
  keyboardHeight,
  isCameraReady,
  permissionMessage,
  isBoxesLoading,
  isScanningEnabled,
  scanSessionId,
  session,
  artSearch,
  artData,
  isArtLoading,
  isSearchEmpty,
  selectedQuant,
  boxesCount,
  sklad,
  newQuantDraft,
  isAddQuantFormOpen,
  createBoxQuantDraft,
  existingPos,
  statusMessage,
  errorMessage,
  isMutatingBox,
  isMutatingPos,
  canCreatePos,
  onClose,
  onScan,
  onArtSearchChange,
  onConfirmArtSearch,
  onConfirmLink,
  onCreateBoxQuantChange,
  onCreateBox,
  onSelectQuant,
  onNewQuantDraftChange,
  onToggleAddQuantForm,
  onAddQuant,
  onBoxesCountChange,
  onSkladChange,
  onCreatePos,
  onCancelSession,
}: BoxScanContainerViewProps) {
  const insets = useSafeAreaInsets();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const isBusy = isMutatingBox || isMutatingPos;

  return (
    <View className="flex-1 bg-background-0" style={{ paddingTop: insets.top }}>
      <View className="flex-[1]" collapsable={false}>
        <BoxScanCameraPane
          isCameraReady={isCameraReady}
          permissionMessage={permissionMessage}
          scanSessionId={scanSessionId}
          isScanningEnabled={isScanningEnabled}
          onClose={onClose}
          onScan={onScan}
        />
      </View>

      <ThemedBox
        className="flex-[3] border-t border-outline-50 bg-background-0"
        style={{ paddingBottom: keyboardHeight > 0 ? 0 : insets.bottom }}
      >
        <ThemedScrollView
          className="flex-1"
          contentContainerClassName="gap-3 p-4"
          contentContainerStyle={{
            paddingBottom: 16 + keyboardHeight,
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <BoxScanStatusBanner
            palletTitle={palletTitle}
            isBoxesLoading={isBoxesLoading}
            statusMessage={statusMessage}
            errorMessage={errorMessage}
            isIdle={session.status === "idle"}
          />

          {session.status === "unknown" ? (
            <BoxScanUnknownPanel
              barcode={session.barcode}
              artSearch={artSearch}
              artData={artData}
              isArtLoading={isArtLoading}
              isSearchEmpty={isSearchEmpty}
              isBusy={isBusy}
              placeholder={placeholder}
              onArtSearchChange={onArtSearchChange}
              onConfirmArtSearch={onConfirmArtSearch}
              onCancelSession={onCancelSession}
            />
          ) : null}

          {session.status === "confirm-link" ? (
            <BoxScanConfirmLinkPanel
              barcode={session.barcode}
              artikul={session.artikul}
              artData={artData}
              isBusy={isBusy}
              isMutatingBox={isMutatingBox}
              onConfirmLink={onConfirmLink}
              onCancelSession={onCancelSession}
            />
          ) : null}

          {session.status === "create-box" ? (
            <BoxScanCreateBoxPanel
              barcode={session.barcode}
              artikul={session.artikul}
              artData={artData}
              createBoxQuantDraft={createBoxQuantDraft}
              isBusy={isBusy}
              isMutatingBox={isMutatingBox}
              placeholder={placeholder}
              onCreateBoxQuantChange={onCreateBoxQuantChange}
              onCreateBox={onCreateBox}
              onCancelSession={onCancelSession}
            />
          ) : null}

          {session.status === "ready" ? (
            <BoxScanReadyPanel
              barcode={session.barcode}
              box={session.box}
              artData={artData}
              isArtLoading={isArtLoading}
              selectedQuant={selectedQuant}
              boxesCount={boxesCount}
              sklad={sklad}
              newQuantDraft={newQuantDraft}
              isAddQuantFormOpen={isAddQuantFormOpen}
              existingPos={existingPos}
              isBusy={isBusy}
              isMutatingPos={isMutatingPos}
              canCreatePos={canCreatePos}
              placeholder={placeholder}
              theme={theme}
              onSelectQuant={onSelectQuant}
              onNewQuantDraftChange={onNewQuantDraftChange}
              onToggleAddQuantForm={onToggleAddQuantForm}
              onAddQuant={onAddQuant}
              onBoxesCountChange={onBoxesCountChange}
              onSkladChange={onSkladChange}
              onCreatePos={onCreatePos}
              onCancelSession={onCancelSession}
            />
          ) : null}
        </ThemedScrollView>
      </ThemedBox>
    </View>
  );
}
