import { createAppError } from "../errors/app-error";
import { courseRepository } from "../repositories/course.repository";
import { enrollmentRepository } from "../repositories/enrollment.repository";
import { studentRepository } from "../repositories/student.repository";
import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import type { Enrollment } from "../types/enrollment.types";

export const enrollmentService = {
  getAllEnrollments(): Enrollment[] {
    return enrollmentRepository.findAll();
  },

  createEnrollment(input: CreateEnrollmentInput): Enrollment {
    const student = studentRepository.findById(input.studentId);
    if (!student) {
      throw createAppError("Student not found", 404);
    }

    const course = courseRepository.findById(input.courseId);
    if (!course) {
      throw createAppError("Course not found", 404);
    }

    const existing = enrollmentRepository.findByStudentAndCourse(
      input.studentId,
      input.courseId
    );
    if (existing) {
      throw createAppError(
        "Student is already enrolled in this course",
        409
      );
    }

    return enrollmentRepository.create(input);
  },
};