import {
  ARTIKUL_INCOMPLETE_MESSAGE,
  artikulFieldSchema,
} from "@/utils/artikul-schema";
import { z } from "zod";

export { ARTIKUL_INCOMPLETE_MESSAGE };

/**
 * Field accepts free-form draft while typing/searching; submit is valid only
 * when the value resolves to a complete artikul (8 digits / ЦЦЦЦ-ЦЦЦЦ).
 */
export const createPosFormSchema = z.object({
  artikul: artikulFieldSchema,
  quant: z.number().min(1, "Кількість товару повинна бути більше 0"),
  boxes: z.number().min(1, "Кількість коробок повинна бути більше 0"),
  sklad: z.string().min(1, "Склад є обов'язковим"),
  date: z.string().optional(),
  comment: z.string().optional(),
});

export type CreatePosFormData = z.infer<typeof createPosFormSchema>;

export const createPosFormDefaultValues: CreatePosFormData = {
  artikul: "",
  quant: 0,
  boxes: 0,
  sklad: "pogrebi",
  date: "",
  comment: "",
};
