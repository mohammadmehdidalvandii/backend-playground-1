import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { CourseEntity } from "./course.entity";
import { StudentEntity } from "./student.entity";

@Entity({ name: "enrollments" })
@Unique("uq_student_course", ["studentId", "courseId"])
export class EnrollmentEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "student_id", type: "int" })
  studentId!: number;

  @Column({ name: "course_id", type: "int" })
  courseId!: number;

  @ManyToOne(() => StudentEntity, (student) => student.enrollments, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "student_id" })
  student!: StudentEntity;

  @ManyToOne(() => CourseEntity, (course) => course.enrollments, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "course_id" })
  course!: CourseEntity;
}