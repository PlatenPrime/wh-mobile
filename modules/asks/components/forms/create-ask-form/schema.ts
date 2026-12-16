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
export const createAskFormSchema = z.object({
  artikul: artikulFieldSchema,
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
