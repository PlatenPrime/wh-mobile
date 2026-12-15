const INTEGER_FORMATTER = new Intl.NumberFormat("uk-UA", {
  maximumFractionDigits: 0,
});

const DECIMAL_FORMATTER = new Intl.NumberFormat("uk-UA", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Display numbers for warehouse UI: grouping separator, no trailing zeros.
 * Integers (quant/boxes) stay whole; prices/stock may keep up to 2 decimals.
 */
export function formatDisplayNumber(
  value: number | null | undefined,
  options?: { decimals?: boolean },
): string {
  if (value == null || Number.isNaN(value)) {
    return "—";
  }

  if (options?.decimals) {
    return DECIMAL_FORMATTER.format(value);
  }

  if (Number.isInteger(value)) {
    return INTEGER_FORMATTER.format(value);
  }

  return DECIMAL_FORMATTER.format(value);
}
