import { QueryFailedError } from "typeorm";
import { createAppError } from "../errors/app-error";
import { courseRepository } from "../repositories/course.repository";
import { enrollmentRepository } from "../repositories/enrollment.repository";
import { studentRepository } from "../repositories/student.repository";
import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import type { Enrollment } from "../types/enrollment.types";

export const enrollmentService = {
  async getAllEnrollments(): Promise<Enrollment[]> {
    return enrollmentRepository.findAll();
  },

  async createEnrollment(input: CreateEnrollmentInput): Promise<Enrollment> {
    const student = await studentRepository.findById(input.studentId);
    if (!student) {
      throw createAppError("Student not found", 404);
    }

    const course = await courseRepository.findById(input.courseId);
    if (!course) {
      throw createAppError("Course not found", 404);
    }

    try {
      return await enrollmentRepository.create(input);
    } catch (error: unknown) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string } | undefined)?.code === "23505"
      ) {
        throw createAppError(
          "Student is already enrolled in this course",
          409
        );
      }
      throw error;
    }
  },
};