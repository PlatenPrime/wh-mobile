import { CameraView, type BarcodeScanningResult } from "expo-camera";
import type { LayoutChangeEvent } from "react-native";
import { Pressable, View } from "react-native";
import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { SemanticColors } from "@/constants/theme";
import { BOX_BARCODE_SCANNER_SETTINGS } from "@/modules/boxes/constants/box-scan-formats";

interface BoxScanCameraViewProps {
  isTorchEnabled: boolean;
  mountError: string | null;
  isScanningEnabled: boolean;
  onClose: () => void;
  onToggleTorch: () => void;
  onBarcodeScanned: (result: BarcodeScanningResult) => void;
  onMountError: () => void;
  onPreviewLayout: (event: LayoutChangeEvent) => void;
  onFrameLayout: (event: LayoutChangeEvent) => void;
}

export function BoxScanCameraView({
  isTorchEnabled,
  mountError,
  isScanningEnabled,
  onClose,
  onToggleTorch,
  onBarcodeScanned,
  onMountError,
  onPreviewLayout,
  onFrameLayout,
}: BoxScanCameraViewProps) {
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
          barcodeScannerSettings={BOX_BARCODE_SCANNER_SETTINGS}
          onBarcodeScanned={isScanningEnabled ? onBarcodeScanned : undefined}
          onMountError={onMountError}
        />
      )}

      <View
        collapsable={false}
        pointerEvents="box-none"
        className="absolute inset-0"
      >
        <View className="absolute left-0 right-0 top-0 z-10 flex-row items-center justify-between px-3 py-1">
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
            Сканувати коробку
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isTorchEnabled ? "Вимкнути спалах" : "Увімкнути спалах"
            }
            onPress={onToggleTorch}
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
          className="absolute bottom-8 left-[8%] right-[8%] top-14 rounded-2xl border-2"
          style={{ borderColor: SemanticColors.glow.border }}
        />
        <ThemedText
          type="caption"
          className="absolute bottom-2 left-0 right-0 px-6 text-center"
          lightColor={SemanticColors.white}
          darkColor={SemanticColors.white}
        >
          Наведіть рамку на штрихкод
        </ThemedText>
      </View>
    </View>
  );
}
