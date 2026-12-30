import { EntitySchema } from "typeorm";
import type { Enrollment } from "../types/enrollment.types";

export const EnrollmentEntity = new EntitySchema<Enrollment>({
  name: "Enrollment",
  tableName: "enrollments",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    studentId: {
      name: "student_id",
      type: "int",
    },
    courseId: {
      name: "course_id",
      type: "int",
    },
  },
  uniques: [
    {
      name: "uq_student_course",
      columns: ["studentId", "courseId"],
    },
  ],
  relations: {
    student: {
      type: "many-to-one",
      target: "Student",
      joinColumn: { name: "student_id" },
      onDelete: "RESTRICT",
    },
    course: {
      type: "many-to-one",
      target: "Course",
      joinColumn: { name: "course_id" },
      onDelete: "RESTRICT",
    },
  },
});