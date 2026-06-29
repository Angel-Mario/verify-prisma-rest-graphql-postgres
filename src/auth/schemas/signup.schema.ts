import { z } from "zod";

export const signupSchema = z.object({
  email: z.email(),
  firstname: z.string().optional(),
  lastname: z.string().optional(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/u, "Password must contain an uppercase letter")
    .regex(/[a-z]/u, "Password must contain a lowercase letter")
    .regex(/[0-9]/u, "Password must contain a number")
    .regex(/[^A-Za-z0-9]/u, "Password must contain a special character"),
});
