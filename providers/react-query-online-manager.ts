import NetInfo from "@react-native-community/netinfo";
import { onlineManager } from "@tanstack/react-query";

let isSetup = false;

/**
 * Wire React Query online state to NetInfo so `refetchOnReconnect` works on native.
 * Safe to call once from the root Providers tree.
 */
export function setupReactQueryOnlineManager(): void {
  if (isSetup) {
    return;
  }
  isSetup = true;

  onlineManager.setEventListener((setOnline) => {
    return NetInfo.addEventListener((state) => {
      setOnline(!!state.isConnected);
    });
  });
}
