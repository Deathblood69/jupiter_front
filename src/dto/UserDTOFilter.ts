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
  name: z.string().min(3).optional(),
  email: z.email().optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^\+?[0-9\s\-]{6,15}$/, { message: "Téléphone invalide" })
    .optional(),
  officeId: z.string().optional(),
});
