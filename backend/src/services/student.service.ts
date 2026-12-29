import { createAppError } from "../errors/app-error";
import { studentRepository } from "../repositories/student.repository";
import type { CreateStudentInput } from "../schemas/student.schema";
import type { Student } from "../types/student.types";

export const studentService = {
  getAllStudents(): Student[] {
    return studentRepository.findAll();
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
};