import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../schemas/student.schema";
import type { Student, StudentQueryFilter } from "../types/student.types";

const students: Student[] = [];
let nextId = 1;

export const studentRepository = {
  findAll(filter?: StudentQueryFilter): Student[] {
    if (!filter?.name) {
      return students;
    }

    const search = filter.name.toLowerCase();
    return students.filter((student) =>
      student.name.toLowerCase().includes(search)
    );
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

  update(id: number, input: UpdateStudentInput): Student | undefined {
    const student = students.find((item) => item.id === id);
    if (!student) {
      return undefined;
    }

    if (input.name !== undefined) {
      student.name = input.name;
    }

    return student;
  },

  delete(id: number): boolean {
    const index = students.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }

    students.splice(index, 1);
    return true;
  },
};