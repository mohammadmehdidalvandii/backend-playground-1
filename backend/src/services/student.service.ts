import { createAppError } from "../errors/app-error";
import { studentRepository } from "../repositories/student.repository";
import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../schemas/student.schema";
import type { Student, StudentQueryFilter } from "../types/student.types";

export const studentService = {
  getAllStudents(filter?: StudentQueryFilter): Student[] {
    return studentRepository.findAll(filter);
  },

  getStudentById(id: number): Student {
    const student = studentRepository.findById(id);
    if (!student) {
      throw createAppError("Student not found", 404);
    }
    return student;
  },

  createStudent(input: CreateStudentInput): Student {
    return studentRepository.create(input);
  },

  updateStudent(id: number, input: UpdateStudentInput): Student {
    const updated = studentRepository.update(id, input);
    if (!updated) {
      throw createAppError("Student not found", 404);
    }
    return updated;
  },

  deleteStudent(id: number): void {
    const deleted = studentRepository.delete(id);
    if (!deleted) {
      throw createAppError("Student not found", 404);
    }
  },
};