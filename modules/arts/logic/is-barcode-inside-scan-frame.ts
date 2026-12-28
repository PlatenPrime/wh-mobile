export interface ScanRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ScanPreviewSize {
  width: number;
  height: number;
}

export interface BarcodeScanGeometry {
  bounds?: {
    origin?: { x?: number; y?: number } | null;
    size?: { width?: number; height?: number } | null;
  } | null;
  cornerPoints?: { x?: number; y?: number }[] | null;
}

interface ScanPoint {
  x: number;
  y: number;
}

const LAYOUT_EPSILON = 8;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isPositiveSize(size: ScanPreviewSize): boolean {
  return size.width > 0 && size.height > 0;
}

function rectFromPoints(points: ScanPoint[]): ScanRect | null {
  if (points.length === 0) {
    return null;
  }

  let minX = points[0].x;
  let minY = points[0].y;
  let maxX = points[0].x;
  let maxY = points[0].y;

  for (const point of points) {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }

  const rect = {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };

  return isPositiveSize(rect) ? rect : null;
}

function rectFromBounds(
  bounds: BarcodeScanGeometry["bounds"],
): ScanRect | null {
  const originX = bounds?.origin?.x;
  const originY = bounds?.origin?.y;
  const width = bounds?.size?.width;
  const height = bounds?.size?.height;

  if (
    !isFiniteNumber(originX) ||
    !isFiniteNumber(originY) ||
    !isFiniteNumber(width) ||
    !isFiniteNumber(height)
  ) {
    return null;
  }

  const rect = { x: originX, y: originY, width, height };
  return isPositiveSize(rect) ? rect : null;
}

function pointsFromCorners(
  cornerPoints: BarcodeScanGeometry["cornerPoints"],
): ScanPoint[] {
  if (!cornerPoints || cornerPoints.length === 0) {
    return [];
  }

  const points: ScanPoint[] = [];
  for (const point of cornerPoints) {
    if (!isFiniteNumber(point?.x) || !isFiniteNumber(point?.y)) {
      continue;
    }
    points.push({ x: point.x, y: point.y });
  }
  return points;
}

function cornersFromRect(rect: ScanRect): ScanPoint[] {
  return [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x + rect.width, y: rect.y + rect.height },
    { x: rect.x, y: rect.y + rect.height },
  ];
}

function looksNormalized(points: ScanPoint[]): boolean {
  return points.every(
    (point) => point.x >= 0 && point.x <= 1 && point.y >= 0 && point.y <= 1,
  );
}

function scalePoint(
  point: ScanPoint,
  scaleX: number,
  scaleY: number,
): ScanPoint {
  return {
    x: point.x * scaleX,
    y: point.y * scaleY,
  };
}

function overflowOutsidePreview(
  points: ScanPoint[],
  preview: ScanPreviewSize,
): number {
  let overflow = 0;

  for (const point of points) {
    overflow += Math.max(0, -point.x);
    overflow += Math.max(0, -point.y);
    overflow += Math.max(0, point.x - preview.width);
    overflow += Math.max(0, point.y - preview.height);
  }

  return overflow;
}

function previewRect(preview: ScanPreviewSize): ScanRect {
  return {
    x: 0,
    y: 0,
    width: preview.width,
    height: preview.height,
  };
}

/**
 * Maps scanner geometry into the preview dp space.
 * View coordinates win when they already land on the preview; otherwise the
 * mapper tries normalized 0..1 values and pixel-to-dp conversion.
 */
function resolveBarcodePoints(
  geometry: BarcodeScanGeometry,
  preview: ScanPreviewSize,
  pixelRatio: number,
): ScanPoint[] | null {
  const cornerPoints = pointsFromCorners(geometry.cornerPoints);
  const boundsRect = rectFromBounds(geometry.bounds);
  const rawPoints =
    cornerPoints.length >= 2
      ? cornerPoints
      : boundsRect
        ? cornersFromRect(boundsRect)
        : [];

  if (rawPoints.length < 2 || !rectFromPoints(rawPoints)) {
    return null;
  }

  if (preview.width > 1 && preview.height > 1 && looksNormalized(rawPoints)) {
    return rawPoints.map((point) =>
      scalePoint(point, preview.width, preview.height),
    );
  }

  const viewOverflow = overflowOutsidePreview(rawPoints, preview);
  if (viewOverflow <= LAYOUT_EPSILON * rawPoints.length) {
    return rawPoints;
  }

  const candidates: ScanPoint[][] = [];
  if (pixelRatio > 1) {
    candidates.push(
      rawPoints.map((point) =>
        scalePoint(point, 1 / pixelRatio, 1 / pixelRatio),
      ),
    );
  }

  let bestPoints = rawPoints;
  let bestOverflow = viewOverflow;

  for (const candidate of candidates) {
    const candidateOverflow = overflowOutsidePreview(candidate, preview);
    if (candidateOverflow < bestOverflow) {
      bestPoints = candidate;
      bestOverflow = candidateOverflow;
    }
  }

  return bestPoints;
}

function isPointInsideRect(
  point: ScanPoint,
  rect: ScanRect,
  epsilon: number,
): boolean {
  return (
    point.x >= rect.x - epsilon &&
    point.y >= rect.y - epsilon &&
    point.x <= rect.x + rect.width + epsilon &&
    point.y <= rect.y + rect.height + epsilon
  );
}

/**
 * Accept a scan only when every barcode corner sits inside both the visible
 * preview and the overlay frame. Missing geometry or layout rejects the scan.
 */
export function isBarcodeInsideScanFrame(
  geometry: BarcodeScanGeometry,
  frame: ScanRect | null,
  preview: ScanPreviewSize | null,
  pixelRatio = 1,
): boolean {
  if (
    !frame ||
    !preview ||
    !isPositiveSize(frame) ||
    !isPositiveSize(preview)
  ) {
    return false;
  }

  const barcodePoints = resolveBarcodePoints(geometry, preview, pixelRatio);
  if (!barcodePoints) {
    return false;
  }

  const visiblePreview = previewRect(preview);

  return barcodePoints.every(
    (point) =>
      isPointInsideRect(point, visiblePreview, LAYOUT_EPSILON) &&
      isPointInsideRect(point, frame, LAYOUT_EPSILON),
  );
}
