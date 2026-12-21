import { isCompleteArtikul } from "@/utils/artikul-input";
import { z } from "zod";

export const ARTIKUL_INCOMPLETE_MESSAGE = "Введіть повний артикул";

/**
 * Submit is valid only when the value is a complete artikul
 * (8 digits / ЦЦЦЦ-ЦЦЦЦ). Catalog presence is not required.
 */
export const createPosFormSchema = z.object({
  artikul: z
    .string()
    .min(1, "Артикул є обов'язковим")
    .refine((value) => isCompleteArtikul(value), ARTIKUL_INCOMPLETE_MESSAGE),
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
