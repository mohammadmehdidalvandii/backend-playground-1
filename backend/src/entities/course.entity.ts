import { EntitySchema } from "typeorm";
import type { Course } from "../types/course.types";

export const CourseEntity = new EntitySchema<Course>({
  name: "Course",
  tableName: "courses",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    title: {
      type: "varchar",
      length: 150,
    },
    description: {
      type: "text",
      nullable: true,
    },
  },
});