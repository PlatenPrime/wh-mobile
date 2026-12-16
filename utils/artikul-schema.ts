import { isCompleteArtikul } from "@/utils/artikul-input";
import { z } from "zod";

export const ARTIKUL_INCOMPLETE_MESSAGE =
  "Оберіть артикул зі списку або введіть повний код";

/**
 * Shared artikul field for create-ask / create-pos.
 * Accepts free-form draft while typing; valid only when complete (8 digits).
 * Does not replace barcode normalization (`normalizeBar`).
 */
export const artikulFieldSchema = z
  .string()
  .min(1, "Артикул є обов'язковим")
  .refine((value) => isCompleteArtikul(value), ARTIKUL_INCOMPLETE_MESSAGE);
