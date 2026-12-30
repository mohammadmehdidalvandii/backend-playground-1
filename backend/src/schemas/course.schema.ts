import { z } from "zod";

export const createCourseSchema = z.object({
  title: z
    .string({ message: "Title must be a string" })
    .trim()
    .min(2, "Title must be at least 2 characters long")
    .max(150, "Title must be at most 150 characters long"),
  description: z
    .string({ message: "Description must be a string" })
    .trim()
    .max(500, "Description must be at most 500 characters long")
    .optional(),
});

export const courseIdParamSchema = z.object({
  courseId: z.coerce
    .number({ message: "courseId must be a number" })
    .int("courseId must be an integer")
    .positive("courseId must be a positive integer"),
});

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type CourseIdParam = z.infer<typeof courseIdParamSchema>;