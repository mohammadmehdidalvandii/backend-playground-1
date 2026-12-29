import { createAppError } from "../errors/app-error";
import { studentRepository } from "../repositories/student.repository";
import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../schemas/student.schema";
import type { Student, StudentQueryFilter } from "../types/student.types";

export const studentService = {
  async getAllStudents(filter?: StudentQueryFilter): Promise<Student[]> {
    return studentRepository.findAll(filter);
  },

  async getStudentById(id: number): Promise<Student> {
    const student = await studentRepository.findById(id);
    if (!student) {
      throw createAppError("Student not found", 404);
    }
    return student;
  },

  async createStudent(input: CreateStudentInput): Promise<Student> {
    return studentRepository.create(input);
  },

  async updateStudent(
    id: number,
    input: UpdateStudentInput
  ): Promise<Student> {
    const updated = await studentRepository.update(id, input);
    if (!updated) {
      throw createAppError("Student not found", 404);
    }
    return updated;
  },

  async deleteStudent(id: number): Promise<void> {
    const deleted = await studentRepository.delete(id);
    if (!deleted) {
      throw createAppError("Student not found", 404);
    }
  },
};