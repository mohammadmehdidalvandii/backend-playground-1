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
    res.status(400).json({ error: "studentId must be a positive integer" });
    return;
  }

  const student = studentService.getStudentById(studentId);
  if (!student) {
    res.status(404).json({ error: "Student not found" });
    return;
  }

  res.status(200).json({ data: student });
};

const createStudent: ExpressHandler = (req, res) => {
  const parsed = createStudentSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(422).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const student = studentService.createStudent(parsed.data);
  res.status(201).json({ data: student });
};

export const studentController = {
  listStudents,
  getStudentById,
  createStudent,
};