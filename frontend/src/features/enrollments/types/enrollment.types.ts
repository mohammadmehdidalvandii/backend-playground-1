import type { Course } from "../../courses/types/course.types";
import type { Student } from "../../students/types/student.types";

export interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
  student?: Student;
  course?: Course;
  enrolledAt?: string;
}

export interface EnrollmentsResponse {
  data: Enrollment[];
}

export interface EnrollmentPayload {
  studentId: number;
  courseId: number;
}