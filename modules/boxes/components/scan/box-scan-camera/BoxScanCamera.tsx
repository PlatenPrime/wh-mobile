import type { BarcodeScanningResult } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef, useState } from "react";
import { PixelRatio } from "react-native";
import { useScanFrameLayout } from "@/modules/arts/hooks/use-scan-frame-layout";
import { isBarcodeInsideScanFrame } from "@/modules/arts/logic/is-barcode-inside-scan-frame";
import { shouldAcceptScan } from "@/modules/arts/logic/should-accept-scan";
import { BoxScanCameraView } from "./BoxScanCameraView";

interface BoxScanCameraProps {
  scanSessionId: number;
  isScanningEnabled: boolean;
  onClose: () => void;
  onScan: (raw: string) => void;
}

export function BoxScanCamera({
  scanSessionId,
  isScanningEnabled,
  onClose,
  onScan,
}: BoxScanCameraProps) {
  const [isTorchEnabled, setIsTorchEnabled] = useState(false);
  const [mountError, setMountError] = useState<string | null>(null);
  const lastAcceptedRef = useRef<string | null>(null);
  const { layoutRef, onPreviewLayout, onFrameLayout } = useScanFrameLayout();

  useEffect(() => {
    lastAcceptedRef.current = null;
  }, [scanSessionId]);

  const handleBarcodeScanned = useCallback(
    (result: BarcodeScanningResult) => {
      if (!isScanningEnabled) {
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
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onScan(result.data);
    },
    [isScanningEnabled, layoutRef, onScan],
  );

  const handleToggleTorch = useCallback(() => {
    setIsTorchEnabled((current) => !current);
  }, []);

  const handleMountError = useCallback(() => {
    setMountError("Не вдалося відкрити камеру");
  }, []);

  return (
    <BoxScanCameraView
      isTorchEnabled={isTorchEnabled}
      mountError={mountError}
      isScanningEnabled={isScanningEnabled}
      onClose={onClose}
      onToggleTorch={handleToggleTorch}
      onBarcodeScanned={handleBarcodeScanned}
      onMountError={handleMountError}
      onPreviewLayout={onPreviewLayout}
      onFrameLayout={onFrameLayout}
    />
  );
}
