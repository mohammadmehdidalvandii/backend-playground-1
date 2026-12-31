import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import { enrollmentService } from "../services/enrollment.service";
import type { ExpressHandler } from "../types/http.types";

const listEnrollments: ExpressHandler = async (_req, res) => {
  const enrollments = await enrollmentService.getAllEnrollments();
  res.status(200).json({ data: enrollments });
};

const createEnrollment: ExpressHandler = async (req, res) => {
  const input = req.body as CreateEnrollmentInput;
  const enrollment = await enrollmentService.createEnrollment(input);
  res.status(201).json({ data: enrollment });
};

export const enrollmentController = {
  listEnrollments,
  createEnrollment,
};