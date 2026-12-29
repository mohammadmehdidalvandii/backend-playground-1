import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { EnrollmentEntity } from "./enrollment.entity";

@Entity({ name: "students" })
export class StudentEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  @OneToMany(() => EnrollmentEntity, (enrollment) => enrollment.student)
  enrollments!: EnrollmentEntity[];
}