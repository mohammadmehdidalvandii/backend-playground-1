import "reflect-metadata";
import { DataSource } from "typeorm";
import { CourseEntity } from "../entities/course.entity";
import { EnrollmentEntity } from "../entities/enrollment.entity";
import { StudentEntity } from "../entities/student.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false,
  logging: false,
  entities: [StudentEntity, CourseEntity, EnrollmentEntity],
  migrations: ["src/migrations/*.ts"],
});