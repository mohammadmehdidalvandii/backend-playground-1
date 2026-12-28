import { z } from "zod";

export const createStudentSchema = z.object({
  name: z
    .string({ message: "Name must be a string" })
    .trim()
    .min(2, "Name must be at least 2 characters long")
    .max(100, "Name must be at most 100 characters long"),
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;