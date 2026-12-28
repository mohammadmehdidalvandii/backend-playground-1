import type { CreateStudentInput } from "../schemas/student.schema"
import type { Student } from "../types/student.types";

const students: Student[] = [];
let nextId = 1;

export const studentRepository = {
  findAll(): Student[] {
    return students;
  },

  findById(id: number): Student | undefined {
    return students.find((student) => student.id === id);
  },

  create(input: CreateStudentInput): Student {
    const newStudent: Student = {
      id: nextId++,
      name: input.name,
    };

    students.push(newStudent);
    return newStudent;
  },
};