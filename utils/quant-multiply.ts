const MULTIPLY_OPERATOR = "*";

export type QuantExpression =
  | { status: "empty" }
  | { status: "plain"; quant: number }
  | { status: "incomplete"; left: number }
  | { status: "invalid" }
  | { status: "multiply"; left: number; right: number; quant: number };

function parsePositiveInt(raw: string): number | null {
  if (!/^\d+$/.test(raw)) {
    return null;
  }

  const value = Number.parseInt(raw, 10);
  if (!Number.isSafeInteger(value) || value <= 0) {
    return null;
  }

  return value;
}

/** Product of per-box quantity and box count. Null when either side is not a positive integer. */
export function multiplyQuant(perBox: number, boxes: number): number | null {
  if (
    !Number.isSafeInteger(perBox) ||
    !Number.isSafeInteger(boxes) ||
    perBox <= 0 ||
    boxes <= 0
  ) {
    return null;
  }

  const product = perBox * boxes;
  if (!Number.isSafeInteger(product) || product <= 0) {
    return null;
  }

  return product;
}

/** Digits and at most one `*`. Leading `*` is dropped. */
export function filterQuantMultiplyInput(inputValue: string): string {
  const cleaned = inputValue.replace(/[^\d*]/g, "");
  const starIndex = cleaned.indexOf(MULTIPLY_OPERATOR);

  if (starIndex === -1) {
    return cleaned;
  }

  const left = cleaned.slice(0, starIndex).replace(/\*/g, "");
  const right = cleaned.slice(starIndex + 1).replace(/\*/g, "");

  if (left.length === 0) {
    return right;
  }

  return `${left}${MULTIPLY_OPERATOR}${right}`;
}

export function appendMultiplyOperator(value: string): string {
  const filtered = filterQuantMultiplyInput(value);
  if (filtered.length === 0 || filtered.includes(MULTIPLY_OPERATOR)) {
    return filtered;
  }

  return `${filtered}${MULTIPLY_OPERATOR}`;
}

export function parseQuantExpression(value: string): QuantExpression {
  const filtered = filterQuantMultiplyInput(value);

  if (filtered === "") {
    return { status: "empty" };
  }

  const starIndex = filtered.indexOf(MULTIPLY_OPERATOR);
  if (starIndex === -1) {
    const quant = parsePositiveInt(filtered);
    return quant === null ? { status: "invalid" } : { status: "plain", quant };
  }

  const left = parsePositiveInt(filtered.slice(0, starIndex));
  const rightRaw = filtered.slice(starIndex + 1);

  if (left === null) {
    return { status: "invalid" };
  }

  if (rightRaw === "") {
    return { status: "incomplete", left };
  }

  const right = parsePositiveInt(rightRaw);
  if (right === null) {
    return { status: "invalid" };
  }

  const quant = multiplyQuant(left, right);
  if (quant === null) {
    return { status: "invalid" };
  }

  return { status: "multiply", left, right, quant };
}

/**
 * On blur: complete multiply becomes the product.
 * Incomplete `20*` stays as typed so the multiply button is not undone by blur.
 */
export function normalizeQuantMultiplyInput(value: string): string {
  const parsed = parseQuantExpression(value);

  switch (parsed.status) {
    case "empty":
      return "";
    case "plain":
      return String(parsed.quant);
    case "incomplete":
      return `${parsed.left}*`;
    case "multiply":
      return String(parsed.quant);
    case "invalid":
      return filterQuantMultiplyInput(value);
  }
}

export function isQuantExpressionSubmittable(value: string): boolean {
  const parsed = parseQuantExpression(value);
  return parsed.status === "plain" || parsed.status === "multiply";
}
