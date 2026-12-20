import { useEffect } from "react";
import { Platform } from "react-native";
import {
  AndroidSoftInputModes,
  KeyboardController,
  useKeyboardState,
} from "react-native-keyboard-controller";

/**
 * Scan split-screen must keep camera and form sizes when the keyboard opens.
 * Android defaults to adjustResize, which shrinks the window; overlay keeps
 * the keyboard above the app. Other screens keep the default mode.
 */
export function useBoxScanKeyboardOverlay(): number {
  const keyboardHeight = useKeyboardState((state) => state.height);

  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }

    KeyboardController.setInputMode(
      AndroidSoftInputModes.SOFT_INPUT_ADJUST_NOTHING,
    );

    return () => {
      KeyboardController.setDefaultMode();
    };
  }, []);

  return keyboardHeight;
}
