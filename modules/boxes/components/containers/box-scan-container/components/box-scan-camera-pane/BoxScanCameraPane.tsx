import { ThemedButton, ThemedText } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { BoxScanCamera } from "@/modules/boxes/components/scan/box-scan-camera/BoxScanCamera";
import { View } from "react-native";

interface BoxScanCameraPaneProps {
  isCameraReady: boolean;
  permissionMessage: string | null;
  scanSessionId: number;
  isScanningEnabled: boolean;
  onClose: () => void;
  onScan: (raw: string) => void;
}

export function BoxScanCameraPane({
  isCameraReady,
  permissionMessage,
  scanSessionId,
  isScanningEnabled,
  onClose,
  onScan,
}: BoxScanCameraPaneProps) {
  if (isCameraReady) {
    return (
      <BoxScanCamera
        scanSessionId={scanSessionId}
        isScanningEnabled={isScanningEnabled}
        onClose={onClose}
        onScan={onScan}
      />
    );
  }

  return (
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
  );
}
