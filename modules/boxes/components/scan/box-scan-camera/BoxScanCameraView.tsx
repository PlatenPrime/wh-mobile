import { CameraView, type BarcodeScanningResult } from "expo-camera";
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
}

export function BoxScanCameraView({
  isTorchEnabled,
  mountError,
  isScanningEnabled,
  onClose,
  onToggleTorch,
  onBarcodeScanned,
  onMountError,
}: BoxScanCameraViewProps) {
  return (
    <View className="flex-1 bg-black">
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

      <View pointerEvents="box-none" className="absolute inset-0">
        <View className="flex-row items-center justify-between px-3 py-2">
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
          pointerEvents="none"
          className="flex-1 items-center justify-center gap-3"
        >
          <View
            className="h-28 w-4/5 rounded-2xl border-2"
            style={{ borderColor: SemanticColors.glow.border }}
          />
          <ThemedText
            type="bodyStrong"
            className="px-6 text-center"
            lightColor={SemanticColors.white}
            darkColor={SemanticColors.white}
          >
            Наведіть рамку на штрихкод коробки
          </ThemedText>
        </View>
      </View>
    </View>
  );
}
