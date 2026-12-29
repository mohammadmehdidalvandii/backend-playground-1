import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { EnrollmentEntity } from "./enrollment.entity";

@Entity({ name: "courses" })
export class CourseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 150 })
  title!: string;

  @OneToMany(() => EnrollmentEntity, (enrollment) => enrollment.course)
  enrollments!: EnrollmentEntity[];
}