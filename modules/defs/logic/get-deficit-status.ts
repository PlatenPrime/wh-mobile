export type DeficitStatus = "limited" | "critical";

export type DeficitStatusInput = {
  sharikQuant: number;
  quant: number;
  defLimit: number;
  status?: DeficitStatus | null;
};

/** Status from the item when present; otherwise thresholds on sharikQuant. */
export function getDeficitStatus(item: DeficitStatusInput): DeficitStatus {
  if (item.status) {
    return item.status;
  }
  if (item.sharikQuant <= item.quant) {
    return "critical";
  }
  if (item.sharikQuant <= item.defLimit) {
    return "limited";
  }
  return "limited";
}
