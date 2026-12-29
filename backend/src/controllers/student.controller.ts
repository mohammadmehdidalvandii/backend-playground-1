import { createAppError } from "../errors/app-error";
import { createStudentSchema } from "../schemas/student.schema";
import { studentService } from "../services/student.service";
import type { ExpressHandler } from "../types/http.types";

const listStudents: ExpressHandler = (_req, res) => {
  const students = studentService.getAllStudents();
  res.status(200).json({ data: students });
};

const getStudentById: ExpressHandler = (req, res) => {
  const studentId = Number(req.params.studentId);

  if (!Number.isInteger(studentId) || studentId <= 0) {
    throw createAppError("studentId must be a positive integer", 400);
  }

  const student = studentService.getStudentById(studentId);
  res.status(200).json({ data: student });
};

const createStudent: ExpressHandler = (req, res) => {
  const parsed = createStudentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw createAppError(
      "Validation failed",
      422,
      parsed.error.flatten().fieldErrors
    );
  }

  const student = studentService.createStudent(parsed.data);
  res.status(201).json({ data: student });
};

export const studentController = {
  listStudents,
  getStudentById,
  createStudent,
};