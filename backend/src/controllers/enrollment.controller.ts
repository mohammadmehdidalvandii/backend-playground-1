import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import { enrollmentService } from "../services/enrollment.service";
import type { ExpressHandler } from "../types/http.types";

const listEnrollments: ExpressHandler = (_req, res) => {
  const enrollments = enrollmentService.getAllEnrollments();
  res.status(200).json({ data: enrollments });
};

const createEnrollment: ExpressHandler = (req, res) => {
  const input = req.body as CreateEnrollmentInput;
  const enrollment = enrollmentService.createEnrollment(input);
  res.status(201).json({ data: enrollment });
};

export const enrollmentController = {
  listEnrollments,
  createEnrollment,
};