import { CameraView, type BarcodeScanningResult } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useCallback, useRef, useState } from "react";
import { Modal, PixelRatio, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemeVars } from "@/components/theme-vars/ThemeVars";
import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { BARCODE_SCANNER_SETTINGS } from "@/modules/arts/components/barcode-scanner/barcode-scan-formats";
import { useScanFrameLayout } from "@/modules/arts/hooks/use-scan-frame-layout";
import { isBarcodeInsideScanFrame } from "@/modules/arts/logic/is-barcode-inside-scan-frame";
import { shouldAcceptScan } from "@/modules/arts/logic/should-accept-scan";

interface BarcodeScannerProps {
  visible: boolean;
  onClose: () => void;
  /** Raw barcode payload. Caller normalizes and writes search. */
  onScan: (raw: string) => void;
  /** Screen title above the frame (default: art label). */
  title?: string;
  /** Hint under the frame. */
  hint?: string;
}

interface ScannerSessionProps {
  onClose: () => void;
  onScan: (raw: string) => void;
  title: string;
  hint: string;
}

/**
 * Full-screen barcode preview. Returns one raw string to the caller and does not call the API.
 * The same payload is ignored until the modal closes.
 */
export function BarcodeScanner({
  visible,
  onClose,
  onScan,
  title = "Сканувати артикул",
  hint = "Наведіть рамку на штрихкод товару",
}: BarcodeScannerProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {visible ? (
        <ThemeVars className="flex-1">
          <ScannerSession
            onClose={onClose}
            onScan={onScan}
            title={title}
            hint={hint}
          />
        </ThemeVars>
      ) : null}
    </Modal>
  );
}

function ScannerSession({ onClose, onScan, title, hint }: ScannerSessionProps) {
  const insets = useSafeAreaInsets();
  const [isTorchEnabled, setIsTorchEnabled] = useState(false);
  const [mountError, setMountError] = useState<string | null>(null);
  const lastAcceptedRef = useRef<string | null>(null);
  const hasDeliveredRef = useRef(false);
  const { layoutRef, onPreviewLayout, onFrameLayout } = useScanFrameLayout();

  const handleBarcodeScanned = useCallback(
    (result: BarcodeScanningResult) => {
      if (hasDeliveredRef.current) {
        return;
      }

      const layout = layoutRef.current;
      if (
        !isBarcodeInsideScanFrame(
          result,
          layout?.frame ?? null,
          layout?.preview ?? null,
          PixelRatio.get(),
        )
      ) {
        return;
      }

      if (!shouldAcceptScan(lastAcceptedRef.current, result.data)) {
        return;
      }

      lastAcceptedRef.current = result.data;
      hasDeliveredRef.current = true;
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onScan(result.data);
    },
    [layoutRef, onScan],
  );

  const handleToggleTorch = useCallback(() => {
    setIsTorchEnabled((current) => !current);
  }, []);

  const handleMountError = useCallback(() => {
    setMountError("Не вдалося відкрити камеру");
  }, []);

  return (
    <View
      collapsable={false}
      className="flex-1 bg-black"
      onLayout={onPreviewLayout}
    >
      {mountError ? (
        <View className="flex-1 items-center justify-center px-6">
          <ThemedText
            type="body"
            className="text-center"
            lightColor={SemanticColors.white}
          >
            {mountError}
          </ThemedText>
        </View>
      ) : (
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          enableTorch={isTorchEnabled}
          barcodeScannerSettings={BARCODE_SCANNER_SETTINGS}
          onBarcodeScanned={handleBarcodeScanned}
          onMountError={handleMountError}
        />
      )}

      <View
        collapsable={false}
        pointerEvents="box-none"
        className="absolute inset-0"
      >
        <View
          className="absolute left-0 right-0 top-0 z-10 flex-row items-center justify-between px-3 py-2"
          style={{ paddingTop: insets.top }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Закрити сканер"
            onPress={onClose}
            className="h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: SemanticColors.shadow.backdrop }}
          >
            <ThemedIcon
              family="MaterialIcons"
              name="close"
              size={26}
              lightColor={SemanticColors.white}
              darkColor={SemanticColors.white}
            />
          </Pressable>
          <ThemedText
            type="bodyStrong"
            className="flex-1 text-center"
            lightColor={SemanticColors.white}
            numberOfLines={1}
          >
            {title}
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isTorchEnabled ? "Вимкнути спалах" : "Увімкнути спалах"
            }
            onPress={handleToggleTorch}
            className="h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: SemanticColors.shadow.backdrop }}
          >
            <ThemedIcon
              family="MaterialIcons"
              name={isTorchEnabled ? "flash-on" : "flash-off"}
              size={26}
              lightColor={SemanticColors.white}
              darkColor={SemanticColors.white}
            />
          </Pressable>
        </View>

        <View
          collapsable={false}
          pointerEvents="none"
          onLayout={onFrameLayout}
          className="absolute left-[10%] right-[10%] top-[30%] h-52 rounded-2xl border-2"
          style={{ borderColor: SemanticColors.glow.border }}
        />
        <ThemedText
          type="bodyStrong"
          className="absolute left-0 right-0 top-[30%] mt-56 px-8 text-center"
          lightColor={SemanticColors.white}
          darkColor={SemanticColors.white}
        >
          {hint}
        </ThemedText>
      </View>
    </View>
  );
}
