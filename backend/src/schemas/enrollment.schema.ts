import { z } from "zod";

export const createEnrollmentSchema = z.object({
  studentId: z
    .number({ message: "studentId must be a number" })
    .int("studentId must be an integer")
    .positive("studentId must be a positive integer"),
  courseId: z
    .number({ message: "courseId must be a number" })
    .int("courseId must be an integer")
    .positive("courseId must be a positive integer"),
});

export type CreateEnrollmentInput = z.infer<typeof createEnrollmentSchema>;