import { FilterChip } from "@/components/shared/filter-chip";
import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import { SharikImage } from "@/components/shared/sharik-image";
import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedInput,
  ThemedInputField,
  ThemedPressable,
  ThemedScrollView,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { sklads } from "@/constants/sklad";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtBar } from "@/modules/arts/components/elements/art-bar/ArtBar";
import { ArtZone } from "@/modules/arts/components/elements/art-zone/ArtZone";
import { BoxScanCamera } from "@/modules/boxes/components/scan/box-scan-camera/BoxScanCamera";
import type { IPos } from "@/modules/poses/api/types";
import { useTheme } from "@/providers/theme-provider";
import { isCompleteArtikul } from "@/utils/artikul-input";
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import { ActivityIndicator, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BoxScanSession } from "./box-scan-session";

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
  searchCandidates?: ArtDto[];
  isSearchEmpty: boolean;
  selectedQuant: number | null;
  boxesCount: number;
  sklad: string;
  newQuantDraft: string;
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
  onSelectCandidate: (art: ArtDto) => void;
  onConfirmArtSearch: () => void;
  onConfirmLink: () => void;
  onCreateBoxQuantChange: (value: string) => void;
  onCreateBox: () => void;
  onSelectQuant: (quant: number) => void;
  onNewQuantDraftChange: (value: string) => void;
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
  searchCandidates,
  isSearchEmpty,
  selectedQuant,
  boxesCount,
  sklad,
  newQuantDraft,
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
  onSelectCandidate,
  onConfirmArtSearch,
  onConfirmLink,
  onCreateBoxQuantChange,
  onCreateBox,
  onSelectQuant,
  onNewQuantDraftChange,
  onAddQuant,
  onBoxesCountChange,
  onSkladChange,
  onCreatePos,
  onCancelSession,
}: BoxScanContainerViewProps) {
  const insets = useSafeAreaInsets();
  const iconColor = useIconColor();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const isBusy = isMutatingBox || isMutatingPos;

  return (
    <View className="flex-1 bg-background-0" style={{ paddingTop: insets.top }}>
      <View className="flex-1" collapsable={false}>
        {isCameraReady ? (
          <BoxScanCamera
            scanSessionId={scanSessionId}
            isScanningEnabled={isScanningEnabled}
            onClose={onClose}
            onScan={onScan}
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-black px-6">
            <ThemedText
              type="body"
              className="text-center"
              lightColor={SemanticColors.white}
            >
              {permissionMessage ?? "Запит доступу до камери..."}
            </ThemedText>
            <ThemedButton onPress={onClose} variant="outline" className="mt-4">
              <ThemedText type="button">Закрити</ThemedText>
            </ThemedButton>
          </View>
        )}
      </View>

      <ThemedBox
        className="flex-1 border-t border-outline-50 bg-background-0"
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
          <ThemedText type="caption">Палета: {palletTitle}</ThemedText>

          {isBoxesLoading ? (
            <ThemedText type="body">Завантаження списку коробок...</ThemedText>
          ) : null}

          {statusMessage ? (
            <ThemedText type="body" className="text-success-700">
              {statusMessage}
            </ThemedText>
          ) : null}

          {errorMessage ? (
            <ThemedText type="body" className="text-error-600">
              {errorMessage}
            </ThemedText>
          ) : null}

          {session.status === "idle" ? (
            <ThemedText type="body">
              Наведіть камеру на штрихкод коробки. Позиція створюється лише
              кнопкою нижче після вибору кількості.
            </ThemedText>
          ) : null}

          {session.status === "unknown" ? (
            <ThemedVStack className="gap-3">
              <ThemedText type="bodyStrong">
                Невідомий штрихкод: {session.barcode}
              </ThemedText>
              <ThemedText type="caption">
                Знайдіть артикул, щоб привʼязати цей код до коробки.
              </ThemedText>
              <ThemedInput className="rounded-2xl border border-outline-50 bg-background-0">
                <ThemedInputField
                  value={artSearch}
                  onChangeText={onArtSearchChange}
                  placeholder="1111-1111 або штрихкод"
                  placeholderTextColor={placeholder}
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!isBusy}
                />
              </ThemedInput>
              {isArtLoading ? (
                <ThemedText type="caption">Пошук артикула...</ThemedText>
              ) : null}
              {isSearchEmpty ? (
                <ThemedText type="caption" className="text-error-600">
                  Нічого не знайдено за цим кодом
                </ThemedText>
              ) : null}
              {searchCandidates?.map((art) => (
                <ThemedPressable
                  key={art._id ?? art.artikul}
                  onPress={() => onSelectCandidate(art)}
                  className="rounded-md bg-background-50 px-3 py-2"
                >
                  <ThemedText type="bodyStrong">{art.artikul}</ThemedText>
                  <ThemedText type="body" numberOfLines={1}>
                    {art.nameukr ?? art.bar ?? ""}
                  </ThemedText>
                </ThemedPressable>
              ))}
              <ThemedHStack className="gap-2">
                <ThemedButton
                  onPress={onCancelSession}
                  variant="outline"
                  className="flex-1"
                  disabled={isBusy}
                >
                  <ThemedText type="button">Скасувати</ThemedText>
                </ThemedButton>
                <ThemedButton
                  onPress={onConfirmArtSearch}
                  variant="confirm"
                  className="flex-1"
                  disabled={isBusy || !isCompleteArtikul(artSearch)}
                >
                  <ThemedText type="button" lightColor={SemanticColors.white}>
                    Обрати артикул
                  </ThemedText>
                </ThemedButton>
              </ThemedHStack>
            </ThemedVStack>
          ) : null}

          {session.status === "confirm-link" ? (
            <ThemedVStack className="gap-3">
              <ThemedText type="bodyStrong">
                Додати штрихкод до коробки артикула
              </ThemedText>
              <ThemedText type="body">
                {session.barcode} → {session.artikul}
              </ThemedText>
              {artData ? <ArtSummary artData={artData} /> : null}
              <ThemedHStack className="gap-2">
                <ThemedButton
                  onPress={onCancelSession}
                  variant="outline"
                  className="flex-1"
                  disabled={isBusy}
                >
                  <ThemedText type="button">Скасувати</ThemedText>
                </ThemedButton>
                <ThemedButton
                  onPress={onConfirmLink}
                  variant="confirm"
                  className="flex-1"
                  disabled={isBusy}
                >
                  {isMutatingBox ? (
                    <ActivityIndicator color={SemanticColors.white} />
                  ) : (
                    <ThemedText type="button" lightColor={SemanticColors.white}>
                      Додати штрихкод
                    </ThemedText>
                  )}
                </ThemedButton>
              </ThemedHStack>
            </ThemedVStack>
          ) : null}

          {session.status === "create-box" ? (
            <ThemedVStack className="gap-3">
              <ThemedText type="bodyStrong">Створити нову коробку</ThemedText>
              <ThemedText type="body">
                Штрихкод {session.barcode} буде привʼязано до {session.artikul}.
              </ThemedText>
              {artData ? <ArtSummary artData={artData} /> : null}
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
              <ThemedHStack className="gap-2">
                <ThemedButton
                  onPress={onCancelSession}
                  variant="outline"
                  className="flex-1"
                  disabled={isBusy}
                >
                  <ThemedText type="button">Скасувати</ThemedText>
                </ThemedButton>
                <ThemedButton
                  onPress={onCreateBox}
                  variant="create"
                  className="flex-1"
                  disabled={isBusy}
                >
                  {isMutatingBox ? (
                    <ActivityIndicator color={SemanticColors.white} />
                  ) : (
                    <ThemedText type="button" lightColor={SemanticColors.white}>
                      Створити коробку
                    </ThemedText>
                  )}
                </ThemedButton>
              </ThemedHStack>
            </ThemedVStack>
          ) : null}

          {session.status === "ready" ? (
            <ThemedVStack className="gap-3">
              <ThemedText type="caption">
                Штрихкод: {session.barcode}
              </ThemedText>
              {artData ? (
                <ArtSummary artData={artData} />
              ) : (
                <ThemedText type="bodyStrong">{session.box.artikul}</ThemedText>
              )}
              {isArtLoading ? (
                <ThemedText type="caption">Завантаження артикула...</ThemedText>
              ) : null}

              <ThemedText type="label">Кількість товару *</ThemedText>
              <ThemedHStack className="flex-wrap gap-2">
                {session.box.quants.map((quant) => (
                  <FilterChip
                    key={quant}
                    label={String(quant)}
                    isActive={selectedQuant === quant}
                    onPress={() => onSelectQuant(quant)}
                  />
                ))}
              </ThemedHStack>

              <ThemedText type="label">Додати варіацію кількості</ThemedText>
              <ThemedHStack className="items-center gap-2">
                <ThemedBox className="flex-1">
                  <NumericDraftField
                    value={newQuantDraft}
                    onChange={onNewQuantDraftChange}
                    filter={filterDigitsInput}
                    normalize={normalizeDigitsInput}
                    placeholder="Нова кількість"
                    placeholderTextColor={placeholder}
                    accessibilityLabel="Нова варіація кількості"
                    editable={!isBusy}
                  />
                </ThemedBox>
                <ThemedButton
                  onPress={onAddQuant}
                  variant="outline"
                  disabled={isBusy}
                >
                  <ThemedText type="button">Додати</ThemedText>
                </ThemedButton>
              </ThemedHStack>

              <ThemedText type="label">Кількість коробок *</ThemedText>
              <NumericDraftField
                value={boxesCount === 0 ? "" : String(boxesCount)}
                onChange={onBoxesCountChange}
                filter={filterDigitsInput}
                normalize={normalizeDigitsInput}
                placeholder="1"
                placeholderTextColor={placeholder}
                accessibilityLabel="Кількість коробок"
                editable={!isBusy}
              />

              <ThemedText type="label">Склад *</ThemedText>
              {Object.entries(sklads).map(([key, label]) => {
                const isSelected = sklad === key;
                return (
                  <ThemedPressable
                    key={key}
                    onPress={() => !isBusy && onSkladChange(key)}
                    className={`flex-row items-center justify-between rounded-2xl border p-3 ${
                      isSelected
                        ? "border-info-500 bg-info-50/25"
                        : "border-outline-50 bg-background-0"
                    }`}
                    disabled={isBusy}
                  >
                    <ThemedText type="body">{label}</ThemedText>
                    <ThemedIcon
                      family="MaterialIcons"
                      name={
                        isSelected
                          ? "radio-button-checked"
                          : "radio-button-unchecked"
                      }
                      size={20}
                      color={
                        isSelected ? SemanticColors.info[theme] : iconColor
                      }
                    />
                  </ThemedPressable>
                );
              })}

              {existingPos ? (
                <ThemedText type="caption" className="text-info-700">
                  Такий артикул вже є на палеті. Кількість буде обʼєднана.
                </ThemedText>
              ) : null}

              <ThemedHStack className="gap-2">
                <ThemedButton
                  onPress={onCancelSession}
                  variant="outline"
                  className="flex-1"
                  disabled={isBusy}
                >
                  <ThemedText type="button">Скасувати</ThemedText>
                </ThemedButton>
                <ThemedButton
                  onPress={onCreatePos}
                  variant="create"
                  className="flex-1"
                  disabled={!canCreatePos}
                >
                  {isMutatingPos ? (
                    <ActivityIndicator color={SemanticColors.white} />
                  ) : (
                    <ThemedText type="button" lightColor={SemanticColors.white}>
                      Створити позицію
                    </ThemedText>
                  )}
                </ThemedButton>
              </ThemedHStack>
            </ThemedVStack>
          ) : null}
        </ThemedScrollView>
      </ThemedBox>
    </View>
  );
}

function ArtSummary({ artData }: { artData: ArtDto }) {
  return (
    <ThemedBox className="rounded-2xl border border-outline-50 bg-background-50 p-3">
      <ThemedHStack className="items-center gap-3">
        <SharikImage
          artikul={artData.artikul}
          size="prev"
          style={{ width: 52, height: 52, borderRadius: 8 }}
        />
        <ThemedBox className="flex-1">
          <ThemedText type="bodyStrong">{artData.artikul}</ThemedText>
          <ThemedText type="body" numberOfLines={2}>
            {artData.nameukr ?? artData.artikul}
          </ThemedText>
        </ThemedBox>
      </ThemedHStack>
      <ArtZone artData={artData} />
      <ArtBar bar={artData.bar} />
    </ThemedBox>
  );
}
