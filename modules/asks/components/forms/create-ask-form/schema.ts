import { isCompleteArtikul } from "@/utils/artikul-input";
import { z } from "zod";

export const ARTIKUL_INCOMPLETE_MESSAGE =
  "Оберіть артикул зі списку або введіть повний код";

/**
 * Field accepts free-form draft while typing/searching; submit is valid only
 * when the value resolves to a complete artikul (8 digits / ЦЦЦЦ-ЦЦЦЦ).
 */
export const createAskFormSchema = z.object({
  artikul: z
    .string()
    .min(1, "Артикул є обов'язковим")
    .refine((value) => isCompleteArtikul(value), ARTIKUL_INCOMPLETE_MESSAGE),
  quant: z.string().optional(),
  com: z.string().optional(),
  sklad: z.enum(["pogrebi", "merezhi"]).optional(),
});

export type CreateAskFormData = z.infer<typeof createAskFormSchema>;

export const createAskFormDefaultValues: CreateAskFormData = {
  artikul: "",
  quant: "",
  com: "",
  sklad: "pogrebi",
};
