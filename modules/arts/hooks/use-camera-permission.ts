import { useCameraPermissions } from "expo-camera";
import { useCallback } from "react";

export type CameraPermissionStatus = "loading" | "granted" | "denied";

type UseCameraPermissionResult = {
  status: CameraPermissionStatus;
  /**
   * Requests camera access only when called (e.g. on scanner open).
   * Does not run on mount — cold start must not prompt.
   */
  ensurePermission: () => Promise<boolean>;
  requestPermission: () => Promise<boolean>;
};

/**
 * Camera permission for the barcode scanner.
 * Status is observed; permission is requested only via ensurePermission / requestPermission.
 */
export function useCameraPermission(): UseCameraPermissionResult {
  const [permission, requestPermissionAsync] = useCameraPermissions();

  const status: CameraPermissionStatus = !permission
    ? "loading"
    : permission.granted
      ? "granted"
      : "denied";

  const requestPermission = useCallback(async (): Promise<boolean> => {
    const result = await requestPermissionAsync();
    return result.granted;
  }, [requestPermissionAsync]);

  const ensurePermission = useCallback(async (): Promise<boolean> => {
    if (permission?.granted) {
      return true;
    }
    return requestPermission();
  }, [permission?.granted, requestPermission]);

  return {
    status,
    ensurePermission,
    requestPermission,
  };
}
