import { z } from "zod";

export interface UserDTOFilter {
  name: string;
  email: string;
  phone: string;
  officeId: string;
}

export const defaultUserDTOFilter: UserDTOFilter = {
  name: "",
  email: "",
  phone: "",
  officeId: "",
};

export const UserDTOFilterSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ '-]+$/, {
      message: "Name contains invalid characters",
    })
    .optional()
    .transform((val) => val ?? ""),
  email: z
    .email({ message: "Invalid email" })
    .optional()

    .transform((val) => val ?? "")
    .or(z.literal("")),
  phone: z
    .string()
    .regex(/^(\+\d{2} \d(?: \d{2}){4}|\d{2}(?: \d{2}){4})$/, {
      message:
        "Invalid phone number. Must be +XX X XX XX XX XX or XX XX XX XX XX",
    })
    .optional()
    .transform((val) => val ?? "")
    .or(z.literal("")),
  officeId: z
    .string()
    .optional()
    .transform((val) => val ?? "")
    .or(z.literal("")),
});
