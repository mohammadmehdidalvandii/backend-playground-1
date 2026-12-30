import { EntitySchema } from "typeorm";
import type { Student } from "../types/student.types";

export const StudentEntity = new EntitySchema<Student>({
  name: "Student",
  tableName: "students",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    name: {
      type: "varchar",
      length: 100,
    },
  },
});