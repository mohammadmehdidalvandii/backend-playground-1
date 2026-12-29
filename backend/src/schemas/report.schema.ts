import { z } from "zod";

export const enrollmentReportQuerySchema = z.object({
  studentId: z.coerce
    .number({ message: "studentId must be a number" })
    .int("studentId must be an integer")
    .positive("studentId must be a positive integer")
    .optional(),
});

export type EnrollmentReportQuery = z.infer<typeof enrollmentReportQuerySchema>;