import { studentService } from "../services/student.service";
import type {
  CreateStudentInput,
  ListStudentsQuery,
  UpdateStudentInput,
} from "../schemas/student.schema";
import type { ExpressHandler } from "../types/http.types";

const listStudents: ExpressHandler = (_req, res) => {
  const query = res.locals.query as ListStudentsQuery;
  const students = studentService.getAllStudents(query);
  res.status(200).json({ data: students });
};

const getStudentById: ExpressHandler = (req, res) => {
  const studentId = Number(req.params.studentId);
  const student = studentService.getStudentById(studentId);
  res.status(200).json({ data: student });
};

const createStudent: ExpressHandler = (req, res) => {
  const input = req.body as CreateStudentInput;
  const student = studentService.createStudent(input);
  res.status(201).json({ data: student });
};

const updateStudent: ExpressHandler = (req, res) => {
  const studentId = Number(req.params.studentId);
  const input = req.body as UpdateStudentInput;
  const student = studentService.updateStudent(studentId, input);
  res.status(200).json({ data: student });
};

const deleteStudent: ExpressHandler = (req, res) => {
  const studentId = Number(req.params.studentId);
  studentService.deleteStudent(studentId);
  res.status(204).send();
};

export const studentController = {
  listStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};