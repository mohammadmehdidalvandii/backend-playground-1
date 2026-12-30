import type { Course } from "./course.types";
import type { Student } from "./student.types";

export type Enrollment = {
  id: number;
  studentId: number;
  courseId: number;
  student?: Student;
  course?: Course;
};