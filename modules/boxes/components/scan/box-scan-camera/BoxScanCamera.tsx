import type { BarcodeScanningResult } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef, useState } from "react";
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

  useEffect(() => {
    lastAcceptedRef.current = null;
  }, [scanSessionId]);

  const handleBarcodeScanned = useCallback(
    (result: BarcodeScanningResult) => {
      if (!isScanningEnabled) {
        return;
      }
      if (!shouldAcceptScan(lastAcceptedRef.current, result.data)) {
        return;
      }

      lastAcceptedRef.current = result.data;
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onScan(result.data);
    },
    [isScanningEnabled, onScan],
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
    />
  );
}
