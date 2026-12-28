import { useCallback, useRef } from "react";
import type { LayoutChangeEvent } from "react-native";
import type {
  ScanPreviewSize,
  ScanRect,
} from "@/modules/arts/logic/is-barcode-inside-scan-frame";

export interface ScanFrameLayout {
  preview: ScanPreviewSize;
  frame: ScanRect;
}

interface LayoutBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

function readLayoutBox(event: LayoutChangeEvent): LayoutBox {
  const { x, y, width, height } = event.nativeEvent.layout;
  return { x, y, width, height };
}

/**
 * Builds preview/frame geometry from onLayout.
 * The frame must be an absolute child of a preview-sized overlay, so its
 * layout x/y are already in the camera preview coordinate space.
 */
export function useScanFrameLayout() {
  const layoutRef = useRef<ScanFrameLayout | null>(null);
  const previewLayoutRef = useRef<ScanPreviewSize | null>(null);
  const frameLayoutRef = useRef<LayoutBox | null>(null);

  const commitLayout = useCallback(() => {
    const preview = previewLayoutRef.current;
    const frame = frameLayoutRef.current;

    if (
      !preview ||
      !frame ||
      preview.width <= 0 ||
      preview.height <= 0 ||
      frame.width <= 0 ||
      frame.height <= 0
    ) {
      layoutRef.current = null;
      return;
    }

    layoutRef.current = {
      preview,
      frame: {
        x: frame.x,
        y: frame.y,
        width: frame.width,
        height: frame.height,
      },
    };
  }, []);

  const onPreviewLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { width, height } = readLayoutBox(event);
      previewLayoutRef.current = { width, height };
      commitLayout();
    },
    [commitLayout],
  );

  const onFrameLayout = useCallback(
    (event: LayoutChangeEvent) => {
      frameLayoutRef.current = readLayoutBox(event);
      commitLayout();
    },
    [commitLayout],
  );

  return {
    layoutRef,
    onPreviewLayout,
    onFrameLayout,
  };
}
