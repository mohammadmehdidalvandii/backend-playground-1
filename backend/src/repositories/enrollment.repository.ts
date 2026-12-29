import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import type { Enrollment } from "../types/enrollment.types";

const enrollments: Enrollment[] = [];
let nextId = 1;

export const enrollmentRepository = {
  findAll(): Enrollment[] {
    return enrollments;
  },

  findByStudentAndCourse(
    studentId: number,
    courseId: number
  ): Enrollment | undefined {
    return enrollments.find(
      (item) => item.studentId === studentId && item.courseId === courseId
    );
  },

  create(input: CreateEnrollmentInput): Enrollment {
    const newEnrollment: Enrollment = {
      id: nextId++,
      studentId: input.studentId,
      courseId: input.courseId,
    };

    enrollments.push(newEnrollment);
    return newEnrollment;
  },
};