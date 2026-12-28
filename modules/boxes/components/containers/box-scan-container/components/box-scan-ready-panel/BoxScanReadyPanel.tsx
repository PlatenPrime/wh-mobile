import { FilterChip } from "@/components/shared/filter-chip";
import { NumericDraftField } from "@/components/shared/numeric-draft-field";
import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
  ThemedPressable,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import type { BoxDto } from "@/modules/boxes/api/types/dto";
import type { IPos } from "@/modules/poses/api/types";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { filterDigitsInput, normalizeDigitsInput } from "@/utils/quant-input";
import { multiplyQuant } from "@/utils/quant-multiply";
import { BoxScanArtSummary } from "../box-scan-art-summary/BoxScanArtSummary";
import { BoxScanSessionActions } from "../box-scan-session-actions/BoxScanSessionActions";
import { BoxScanSkladPicker } from "../box-scan-sklad-picker/BoxScanSkladPicker";

interface BoxScanReadyPanelProps {
  barcode: string;
  box: BoxDto;
  artData?: ArtDto;
  isArtLoading: boolean;
  selectedQuant: number | null;
  boxesCount: number;
  sklad: string;
  newQuantDraft: string;
  isAddQuantFormOpen: boolean;
  existingPos?: IPos;
  isBusy: boolean;
  isMutatingPos: boolean;
  canCreatePos: boolean;
  placeholder: string;
  theme: "light" | "dark";
  onSelectQuant: (quant: number) => void;
  onNewQuantDraftChange: (value: string) => void;
  onToggleAddQuantForm: () => void;
  onAddQuant: () => void;
  onBoxesCountChange: (value: string) => void;
  onSkladChange: (value: string) => void;
  onCreatePos: () => void;
  onCancelSession: () => void;
}

export function BoxScanReadyPanel({
  barcode,
  box,
  artData,
  isArtLoading,
  selectedQuant,
  boxesCount,
  sklad,
  newQuantDraft,
  isAddQuantFormOpen,
  existingPos,
  isBusy,
  isMutatingPos,
  canCreatePos,
  placeholder,
  theme,
  onSelectQuant,
  onNewQuantDraftChange,
  onToggleAddQuantForm,
  onAddQuant,
  onBoxesCountChange,
  onSkladChange,
  onCreatePos,
  onCancelSession,
}: BoxScanReadyPanelProps) {
  const totalQuant =
    selectedQuant === null ? null : multiplyQuant(selectedQuant, boxesCount);

  return (
    <ThemedVStack className="gap-3">
      <ThemedText type="bodyStrong">Штрихкод: {barcode}</ThemedText>
      {artData ? (
        <BoxScanArtSummary artData={artData} />
      ) : (
        <ThemedText type="bodyStrong">{box.artikul}</ThemedText>
      )}
      {isArtLoading ? (
        <ThemedText type="caption">Завантаження артикула...</ThemedText>
      ) : null}

      <ThemedText type="label">Кількість товару в коробці *</ThemedText>
      <ThemedHStack className="flex-wrap items-center gap-2">
        {box.quants.map((quant) => (
          <FilterChip
            key={quant}
            label={String(quant)}
            isActive={selectedQuant === quant}
            onPress={() => onSelectQuant(quant)}
            textStyle="text-3xl"
          />
        ))}
        <ThemedPressable
          onPress={onToggleAddQuantForm}
          disabled={isBusy}
          accessibilityRole="button"
          accessibilityLabel="Додати варіацію кількості"
          className={`items-center justify-center rounded-2xl border px-3 py-2 ${
            isAddQuantFormOpen
              ? "border-info-400 bg-primary-500/15"
              : "border-outline-100 bg-background-0/80"
          }`}
        >
          <ThemedIcon family="MaterialIcons" name="add" size={28} />
        </ThemedPressable>
      </ThemedHStack>

      {isAddQuantFormOpen ? (
        <>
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
        </>
      ) : null}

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
      <BoxScanSkladPicker
        sklad={sklad}
        theme={theme}
        isBusy={isBusy}
        onSkladChange={onSkladChange}
      />

      {existingPos ? (
        <ThemedText type="caption" className="text-info-700">
          Такий артикул вже є на палеті. Кількість буде обʼєднана.
        </ThemedText>
      ) : null}

      {totalQuant !== null && selectedQuant !== null ? (
        <ThemedVStack className="items-center gap-1 py-1">
          <ThemedText type="caption">
            {formatDisplayNumber(selectedQuant)} ×{" "}
            {formatDisplayNumber(boxesCount)}
          </ThemedText>
          <ThemedText
            size="5xl"
            bold
            className="text-center text-typography-900"
            accessibilityLabel={`Разом ${formatDisplayNumber(totalQuant)}`}
          >
            {formatDisplayNumber(totalQuant)}
          </ThemedText>
        </ThemedVStack>
      ) : null}

      <BoxScanSessionActions
        isBusy={isBusy}
        confirmDisabled={!canCreatePos}
        confirmLabel="Створити позицію"
        confirmVariant="create"
        isConfirmLoading={isMutatingPos}
        confirmKey={`create-pos-${!canCreatePos}`}
        onCancel={onCancelSession}
        onConfirm={onCreatePos}
      />
    </ThemedVStack>
  );
}
