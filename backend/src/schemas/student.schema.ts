import { z } from "zod";

export const createStudentSchema = z.object({
  name: z
    .string({ message: "Name must be a string" })
    .trim()
    .min(2, "Name must be at least 2 characters long")
    .max(100, "Name must be at most 100 characters long"),
});

export const updateStudentSchema = z
  .object({
    name: z
      .string({ message: "Name must be a string" })
      .trim()
      .min(2, "Name must be at least 2 characters long")
      .max(100, "Name must be at most 100 characters long")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

export const studentIdParamSchema = z.object({
  studentId: z.coerce
    .number({ message: "studentId must be a number" })
    .int("studentId must be an integer")
    .positive("studentId must be a positive integer"),
});

export const listStudentsQuerySchema = z.object({
  name: z.string().trim().min(1).optional(),
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type StudentIdParam = z.infer<typeof studentIdParamSchema>;
export type ListStudentsQuery = z.infer<typeof listStudentsQuerySchema>;