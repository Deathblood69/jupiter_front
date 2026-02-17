import { z } from "zod";

export const EnterpriseFilterSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ '-]+$/, {
      message: "Name contains invalid characters",
    })
    .optional()
    .transform((val) => val ?? ""),
});
