import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({ message: "Email must be a string" })
    .trim()
    .toLowerCase()
    .email("Invalid email format"),
  password: z
    .string({ message: "Password must be a string" })
    .min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;